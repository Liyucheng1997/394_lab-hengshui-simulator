/* 衡水模拟器 · 程序化音频模块
 * 全部声音由 WebAudio 实时合成，不加载任何音频文件。
 * 接口：HS.Audio.init / sfx / ambient / music / setVolume / setStress
 */
window.HS = window.HS || {};
HS.Audio = (function () {
  'use strict';

  let ctx = null;
  let master, comp, musicBus, sfxBus, ambBus;
  let musicVerb, sfxVerb, ambVerb, sfxSend, ambSend;
  let noiseBuf, pinkBuf, brownBuf;
  const vol = { master: 0.8, music: 0.45, sfx: 0.8, ambient: 0.5 };
  let stress = 0;
  let timer = null;
  let gens = [];
  let curMusic = null, curMusicName = 'none', wantMusic = 'none';
  let curAmb = null, curAmbName = 'none', wantAmb = 'none';
  let activeSrc = 0;
  const lastSfx = {};
  const LOOK = 0.15;

  /* ---------- 小工具 ---------- */
  const R = Math.random;
  const rr = (a, b) => a + R() * (b - a);
  const pick = (a) => a[(R() * a.length) | 0];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function G(v) { const g = ctx.createGain(); g.gain.value = v; return g; }
  function F(type, f, Q) {
    const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f;
    if (Q != null) b.Q.value = Q; return b;
  }
  function P(p) {
    if (ctx.createStereoPanner) { const s = ctx.createStereoPanner(); s.pan.value = p; return s; }
    return G(1);
  }
  // 源节点结束时自动断开它和附属节点，防止长时间运行泄漏
  function track(src, nodes) {
    activeSrc++;
    src.onended = () => {
      activeSrc--;
      try { src.disconnect(); } catch (e) { /* 已断开 */ }
      if (nodes) for (const n of nodes) { try { n.disconnect(); } catch (e) { /* 已断开 */ } }
    };
  }
  function env(param, t, a, peak, d, hold) {
    hold = hold || 0; peak = Math.max(peak, 0.0002);
    param.setValueAtTime(0.0001, t);
    param.exponentialRampToValueAtTime(peak, t + a);
    if (hold) param.setValueAtTime(peak, t + a + hold);
    param.exponentialRampToValueAtTime(0.0001, t + a + hold + d);
  }
  function softClip(k) {
    const n = 1024, c = new Float32Array(n), d = Math.tanh(k);
    for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; c[i] = Math.tanh(k * x) / d; }
    return c;
  }

  function makeNoise(kind, sec) {
    const rate = ctx.sampleRate, len = Math.floor(rate * sec), fade = Math.floor(rate * 0.05);
    const tmp = new Float32Array(len + fade);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
    for (let i = 0; i < tmp.length; i++) {
      const w = R() * 2 - 1;
      if (kind === 'white') tmp[i] = w * 0.7;
      else if (kind === 'pink') {
        b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.969 * b2 + w * 0.153852; b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
        tmp[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
      } else { last = (last + 0.02 * w) / 1.02; tmp[i] = last * 3.5; }
    }
    const buf = ctx.createBuffer(1, len, rate), d = buf.getChannelData(0);
    // 首尾交叉淡化，循环播放无爆音
    for (let i = 0; i < len; i++) {
      d[i] = i < fade ? tmp[i] * (i / fade) + tmp[len + i] * (1 - i / fade) : tmp[i];
    }
    return buf;
  }

  function makeReverb(sec, decay, wet, dest) {
    const rate = ctx.sampleRate, len = Math.floor(rate * sec), ir = ctx.createBuffer(2, len, rate);
    const pre = Math.floor(rate * 0.012);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c); let lp = 0;
      for (let i = 0; i < len; i++) {
        const k = i / len;
        const w = (R() * 2 - 1) * Math.pow(1 - k, decay);
        lp += (w - lp) * (1 - 0.86 * k); // 尾音越往后越暗
        d[i] = i < pre ? 0 : lp;
      }
    }
    const input = G(1), conv = ctx.createConvolver(), out = G(wet);
    conv.buffer = ir; input.connect(conv); conv.connect(out); out.connect(dest);
    return { input };
  }

  function nsrc(buf, t, dur, loop) {
    const s = ctx.createBufferSource(); s.buffer = buf || noiseBuf;
    const bd = s.buffer.duration;
    if (loop) { s.loop = true; s.start(t, R() * (bd - 0.1)); }
    else {
      const off = Math.max(0, R() * (bd - Math.min(dur || 0.5, bd - 0.2) - 0.1));
      s.start(t, off); s.stop(t + (dur || 0.5));
    }
    return s;
  }

  /* ---------- 乐器 / 声音素材 ---------- */
  function noiseHit(dest, t, dur, gain, f, Q, type, buf) {
    const s = nsrc(buf || noiseBuf, t, dur + 0.03), b = F(type || 'bandpass', f, Q == null ? 1 : Q), g = G(0.0001);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), t + Math.min(0.004, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(b); b.connect(g); g.connect(dest); track(s, [b, g]);
  }

  // 钢琴：拉伸泛音 + 双弦失谐 + 衰减的低通（击弦亮、尾音暗）+ 击弦噪声
  function piano(dest, m, t, vel, len) {
    vel = vel == null ? 0.5 : vel;
    const f = mtof(m);
    len = len || clamp(4.6 - (m - 40) * 0.07, 0.9, 5);
    const lp = F('lowpass', 1000, 0.5), out = G(0.0001);
    lp.frequency.setValueAtTime(Math.min(13000, f * (3 + 9 * vel) + 600), t);
    lp.frequency.exponentialRampToValueAtTime(Math.max(180, f * 1.3), t + len * 0.9);
    const pk = 0.2 * vel;
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(pk, t + 0.006);
    out.gain.exponentialRampToValueAtTime(pk * 0.32, t + 0.22);
    out.gain.exponentialRampToValueAtTime(0.0001, t + len);
    lp.connect(out); out.connect(dest);
    const parts = [[1, 1, 0], [1, 0.55, 5 + R() * 3], [2, 0.38, 0], [3, 0.16, 0], [4, 0.09, 0], [5, 0.045, 0], [6, 0.02, 0]];
    const end = t + len + 0.05;
    parts.forEach(([n, a, dt], i) => {
      const fn = f * n * Math.sqrt(1 + 0.0004 * n * n);
      if (fn > 15000) return;
      const o = ctx.createOscillator(), g = G(a);
      o.frequency.value = fn; o.detune.value = dt + rr(-2, 2);
      if (n > 1) {
        g.gain.setValueAtTime(a, t);
        g.gain.exponentialRampToValueAtTime(a * 0.05, t + Math.max(0.3, len / (n * 0.9)));
      }
      o.connect(g); g.connect(lp); o.start(t); o.stop(end);
      track(o, i === 0 ? [g, lp, out] : [g]);
    });
    noiseHit(lp, t, 0.015, 0.05 * vel, Math.min(8000, f * 4), 1.2);
  }

  // 钟/音盒：parts = [[频率比, 幅度, 衰减比例]]，第一个分音必须衰减最长
  function bell(dest, f, t, vel, len, parts) {
    const out = G(1); out.connect(dest);
    parts.forEach(([r, a, dk], i) => {
      const o = ctx.createOscillator(), g = G(0.0001), L = len * (dk || 1);
      o.frequency.value = f * r;
      env(g.gain, t, 0.003, a * vel, L);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + L + 0.05);
      track(o, i === 0 ? [g, out] : [g]);
    });
  }
  function musicBox(dest, m, t, vel) {
    bell(dest, mtof(m), t, 0.09 * vel, 1.9, [[1, 1, 1], [3, 0.2, 0.5], [5.4, 0.07, 0.25], [7.1, 0.05, 0.08]]);
  }

  function pad(dest, ms, t, dur, v, cutoff) {
    cutoff = cutoff || 1000;
    const lp = F('lowpass', cutoff * 0.6, 0.6), g = G(0.0001);
    const a = Math.min(1.5, dur * 0.4), rel = Math.min(2.2, dur * 0.6);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.setValueAtTime(v, t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + rel);
    lp.frequency.setValueAtTime(cutoff * 0.6, t); lp.frequency.linearRampToValueAtTime(cutoff, t + a);
    lp.connect(g); g.connect(dest);
    ms.forEach((m, i) => {
      [-7, 7].forEach((dt, j) => {
        const o = ctx.createOscillator(), og = G(0.5 / ms.length);
        o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = dt + rr(-2, 2);
        o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + rel + 0.05);
        track(o, i === 0 && j === 0 ? [og, lp, g] : [og]);
      });
    });
  }

  function thump(dest, t, k, f0) {
    const o = ctx.createOscillator(), g = G(0.0001), lp = F('lowpass', 160, 0.7);
    f0 = f0 || 70;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 0.5, t + 0.14);
    env(g.gain, t, 0.008, 0.6 * k, 0.2);
    o.connect(lp); lp.connect(g); g.connect(dest); o.start(t); o.stop(t + 0.3);
    track(o, [lp, g]);
  }
  function heartbeatV(dest, t, k) { thump(dest, t, k); thump(dest, t + 0.24, k * 0.65, 62); }

  function pageV(dest, t, k) {
    const dur = 0.38, s = nsrc(noiseBuf, t, dur + 0.05);
    const bp = F('bandpass', 1800, 0.9), hp = F('highpass', 600, 0.7), g = G(0.0001);
    bp.frequency.setValueAtTime(1800, t); bp.frequency.exponentialRampToValueAtTime(4500, t + dur);
    const n = 32, c = new Float32Array(n);
    for (let i = 0; i < n; i++) { const x = i / (n - 1); c[i] = Math.max(0.0001, Math.sin(Math.PI * Math.pow(x, 0.7)) * (0.55 + 0.45 * R()) * 0.25 * k); }
    c[n - 1] = 0.0001;
    g.gain.setValueAtTime(0.0001, t); g.gain.setValueCurveAtTime(c, t + 0.001, dur);
    s.connect(bp); bp.connect(hp); hp.connect(g); g.connect(dest); track(s, [bp, hp, g]);
    noiseHit(dest, t + dur * 0.78, 0.06, 0.12 * k, 380, 0.8, 'lowpass');
  }
  function penV(dest, t, k) {
    let tt = t; const n = 3 + ((R() * 3) | 0);
    for (let i = 0; i < n; i++) {
      const d = rr(0.07, 0.16), s = nsrc(noiseBuf, tt, d + 0.03);
      const bp = F('bandpass', rr(4200, 6000), 1.4), hp = F('highpass', 2500, 0.7), g = G(0.0001);
      const m = 16, c = new Float32Array(m);
      for (let j = 0; j < m; j++) c[j] = Math.max(0.0001, Math.sin(Math.PI * j / (m - 1)) * (0.5 + 0.5 * R()) * 0.13 * k);
      c[m - 1] = 0.0001;
      g.gain.setValueAtTime(0.0001, tt); g.gain.setValueCurveAtTime(c, tt + 0.001, d);
      s.connect(bp); bp.connect(hp); hp.connect(g); g.connect(dest); track(s, [bp, hp, g]);
      tt += d + rr(0.03, 0.08);
    }
  }
  function coughV(dest, t, k) {
    [0, 0.2].forEach((dt, i) => {
      const kk = k * (i ? 0.55 : 1), s = nsrc(noiseBuf, t + dt, 0.2);
      const f1 = F('bandpass', 520, 2), f2 = F('bandpass', 1500, 3), g = G(0.0001), lp = F('lowpass', 2200, 0.7);
      env(g.gain, t + dt, 0.008, 0.25 * kk, 0.14);
      s.connect(f1); s.connect(f2); f1.connect(g); f2.connect(g); g.connect(lp); lp.connect(dest);
      track(s, [f1, f2, g, lp]);
    });
  }
  function creakV(dest, t, k) {
    const o = ctx.createOscillator(), bp = F('bandpass', 650, 7), g = G(0.0001);
    o.type = 'sawtooth'; o.frequency.setValueAtTime(rr(70, 100), t);
    o.frequency.linearRampToValueAtTime(rr(110, 150), t + 0.28);
    env(g.gain, t, 0.04, 0.05 * k, 0.26);
    o.connect(bp); bp.connect(g); g.connect(dest); o.start(t); o.stop(t + 0.35); track(o, [bp, g]);
  }
  function clinkV(dest, t, k, pan) {
    const f = rr(2400, 5200), p = P(pan || 0); p.connect(dest);
    bell(p, f, t, k, rr(0.15, 0.4), [[1, 1, 1], [1.48, 0.6, 0.7], [2.3, 0.4, 0.4]]);
    setTimeout(() => { try { p.disconnect(); } catch (e) { /* noop */ } }, 1500);
  }
  function knockV(dest, t, k) {
    noiseHit(dest, t, 0.08, 0.35 * k, 220, 3);
    const o = ctx.createOscillator(), g = G(0.0001);
    o.frequency.setValueAtTime(165, t); o.frequency.exponentialRampToValueAtTime(110, t + 0.07);
    env(g.gain, t, 0.003, 0.35 * k, 0.08);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + 0.12); track(o, [g]);
    noiseHit(dest, t, 0.012, 0.06 * k, 1800, 0.7, 'highpass');
  }
  function tickV(dest, t, k, f) {
    const o = ctx.createOscillator(), g = G(0.0001);
    o.frequency.value = f || 3200; env(g.gain, t, 0.001, 0.06 * k, 0.012);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + 0.03); track(o, [g]);
    noiseHit(dest, t, 0.008, 0.02 * k, 5000, 0.7, 'highpass');
  }
  function stepThud(dest, t, k) { noiseHit(dest, t, 0.065, k, 650, 0.7, 'lowpass', pinkBuf); }
  function bird(dest, t, k) {
    const n = 2 + ((R() * 3) | 0), base = rr(3000, 4500), p = P(rr(-0.8, 0.8)); p.connect(dest);
    for (let i = 0; i < n; i++) {
      const tt = t + i * rr(0.09, 0.14), o = ctx.createOscillator(), g = G(0.0001);
      o.frequency.setValueAtTime(base * rr(0.95, 1.05), tt);
      o.frequency.exponentialRampToValueAtTime(base * rr(1.15, 1.35), tt + 0.06);
      env(g.gain, tt, 0.008, 0.012 * k, 0.06);
      o.connect(g); g.connect(p); o.start(tt); o.stop(tt + 0.1); track(o, [g]);
    }
    setTimeout(() => { try { p.disconnect(); } catch (e) { /* noop */ } }, 1500);
  }
  const VOW = { i: [300, 2300], er: [560, 1400], a: [760, 1220], si: [390, 1700] };
  // 远处整齐的口号：几种音高的锯齿 + 共振峰带通 + 低通，制造"人声噪声块"，并非真实语音
  function chantBlob(dest, t, v, k) {
    const [f1, f2] = VOW[v], dur = 0.27;
    const b1 = F('bandpass', f1, 4), b2 = F('bandpass', f2, 6), b2g = G(0.5), g = G(0.0001), lp = F('lowpass', 1700, 0.7);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(k, t + 0.035);
    g.gain.setValueAtTime(k, t + 0.14); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    b1.connect(g); b2.connect(b2g); b2g.connect(g); g.connect(lp); lp.connect(dest);
    [150, 185, 215, 250].forEach((p, i) => {
      const o = ctx.createOscillator(), og = G(0.16), f = p * rr(0.97, 1.03);
      o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * 0.9, t + dur);
      o.connect(og); og.connect(b1); og.connect(b2); o.start(t); o.stop(t + dur + 0.03);
      track(o, i === 0 ? [og, b1, b2, b2g, g, lp] : [og]);
    });
    const s = nsrc(noiseBuf, t, dur), ng = G(0.25); s.connect(ng); ng.connect(b1); ng.connect(b2); track(s, [ng]);
    if (v === 'si') noiseHit(dest, t - 0.04, 0.07, k * 0.25, 4500, 0.7, 'highpass');
  }

  /* ---------- 音效 ---------- */
  function bellWake(t) {
    const dur = 2.4, base = 1180 * rr(0.99, 1.01), end = t + dur + 1;
    const out = G(0.0001), snd = G(0.4);
    out.connect(sfxBus); out.connect(snd); snd.connect(sfxSend);
    out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.22, t + 0.015);
    out.gain.setValueAtTime(0.22, t + dur); out.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.9);
    // 电铃小锤：反向锯齿调幅，每次敲击瞬间起音再线性衰减，约 23 次/秒
    const am = G(0.5), lfo = ctx.createOscillator(), lg = G(-0.45);
    lfo.type = 'sawtooth'; lfo.frequency.value = 23; lfo.connect(lg); lg.connect(am.gain);
    lg.gain.setValueAtTime(-0.45, t + dur); lg.gain.linearRampToValueAtTime(0, t + dur + 0.05);
    am.gain.setValueAtTime(0.5, t + dur); am.gain.linearRampToValueAtTime(0.6, t + dur + 0.05);
    const shp = ctx.createWaveShaper(), hp = F('highpass', 500, 0.7), pk = F('peaking', 2800, 1);
    shp.curve = softClip(2.2); pk.gain.value = 5;
    shp.connect(hp); hp.connect(pk); pk.connect(am); am.connect(out);
    [[1, 0.5], [2.16, 0.32], [2.98, 0.25], [4.07, 0.16], [5.33, 0.1], [6.6, 0.06]].forEach(([r, a], i) => {
      const o = ctx.createOscillator(), g = G(a);
      o.frequency.value = base * r; o.detune.value = rr(-6, 6);
      o.connect(g); g.connect(shp); o.start(t); o.stop(end);
      track(o, i === 0 ? [g, shp, hp, pk, am, out, snd] : [g]);
    });
    const s = nsrc(noiseBuf, t, dur), nb = F('bandpass', 4200, 1.5), ng = G(0.12);
    s.connect(nb); nb.connect(ng); ng.connect(am); track(s, [nb, ng]);
    lfo.start(t); lfo.stop(end); track(lfo, [lg]);
  }
  function bellClass(t) {
    const notes = [76, 72, 74, 67, 67, 74, 76, 72], times = [0, 0.42, 0.84, 1.26, 2.0, 2.42, 2.84, 3.26];
    const out = G(1), snd = G(0.5); out.connect(sfxBus); out.connect(snd); snd.connect(sfxSend);
    notes.forEach((n, i) => bell(out, mtof(n), t + times[i], 0.15, i === 7 ? 2.4 : 1.6,
      [[1, 1, 1], [2, 0.35, 0.6], [3, 0.12, 0.4], [4.2, 0.06, 0.25]]));
    setTimeout(() => { try { out.disconnect(); snd.disconnect(); } catch (e) { /* noop */ } }, 7000);
  }
  function withSend(amount, fn, life) {
    const out = G(1), snd = G(amount); out.connect(sfxBus); out.connect(snd); snd.connect(sfxSend);
    fn(out);
    setTimeout(() => { try { out.disconnect(); snd.disconnect(); } catch (e) { /* noop */ } }, (life || 4) * 1000);
  }

  const SFX = {
    bell_wake: bellWake,
    bell_class: bellClass,
    click(t) {
      const o = ctx.createOscillator(), g = G(0.0001);
      o.frequency.setValueAtTime(1400, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.03);
      env(g.gain, t, 0.002, 0.1, 0.035); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 0.06); track(o, [g]);
      noiseHit(sfxBus, t, 0.008, 0.025, 3000, 0.7, 'highpass');
    },
    hover(t) {
      const o = ctx.createOscillator(), g = G(0.0001);
      o.frequency.value = 2600; env(g.gain, t, 0.002, 0.02, 0.02);
      o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 0.04); track(o, [g]);
    },
    page(t) { pageV(sfxBus, t, 1); },
    pen(t) { penV(sfxBus, t, 1); },
    stamp(t) {
      withSend(0.25, (out) => {
        const o = ctx.createOscillator(), g = G(0.0001), lp = F('lowpass', 300, 0.8);
        o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.18);
        env(g.gain, t, 0.004, 0.55, 0.3); o.connect(lp); lp.connect(g); g.connect(out);
        o.start(t); o.stop(t + 0.4); track(o, [lp, g]);
        noiseHit(out, t, 0.06, 0.3, 800, 0.7, 'lowpass');
        noiseHit(out, t, 0.02, 0.08, 2000, 1);
      });
    },
    error(t) {
      [[330, 0], [247, 0.13]].forEach(([f, dt]) => {
        const o = ctx.createOscillator(), g = G(0.0001), lp = F('lowpass', 1500, 0.7);
        o.type = 'triangle'; o.frequency.value = f; env(g.gain, t + dt, 0.006, 0.18, 0.14);
        o.connect(lp); lp.connect(g); g.connect(sfxBus); o.start(t + dt); o.stop(t + dt + 0.2); track(o, [lp, g]);
      });
    },
    achievement(t) {
      withSend(0.5, (out) => {
        [72, 76, 79, 84].forEach((m, i) => piano(out, m, t + i * 0.07, 0.55, 1.8));
        bell(out, mtof(88), t + 0.3, 0.05, 1.4, [[1, 1, 1], [2.76, 0.3, 0.5]]);
        bell(out, mtof(91), t + 0.38, 0.04, 1.4, [[1, 1, 1], [2.76, 0.3, 0.5]]);
        pad(out, [60, 64, 67, 72], t, 0.8, 0.035, 2200);
      }, 5);
    },
    tick(t) { tickV(sfxBus, t, 0.8); },
    reveal(t) {
      withSend(0.45, (out) => {
        const s = nsrc(noiseBuf, t, 0.4), bp = F('bandpass', 400, 1.2), g = G(0.0001);
        bp.frequency.setValueAtTime(400, t); bp.frequency.exponentialRampToValueAtTime(3000, t + 0.35);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.33);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        s.connect(bp); bp.connect(g); g.connect(out); track(s, [bp, g]);
        [48, 55, 64, 67, 72].forEach((m) => piano(out, m, t + 0.35 + rr(0, 0.01), 0.45, 3));
        bell(out, mtof(84), t + 0.36, 0.05, 2, [[1, 1, 1], [2.76, 0.25, 0.5]]);
      }, 6);
    },
    good(t) {
      withSend(0.4, (out) => {
        piano(out, 72, t, 0.5, 1.8);
        piano(out, 76, t + 0.12, 0.45, 1.8); piano(out, 79, t + 0.12, 0.45, 1.8);
        bell(out, mtof(84), t + 0.24, 0.05, 1.2, [[1, 1, 1], [2.76, 0.25, 0.5]]);
      });
    },
    bad(t) {
      withSend(0.4, (out) => {
        [40, 46, 47].forEach((m) => piano(out, m, t + rr(0, 0.015), 0.45, 3));
        thump(out, t, 0.7, 60);
      }, 5);
    },
    whistle(t) {
      [[0, 0.16], [0.26, 0.6]].forEach(([dt, d]) => {
        const tt = t + dt, o = ctx.createOscillator(), fm = ctx.createOscillator(), fg = G(140), am = G(0.7);
        const amo = ctx.createOscillator(), amg = G(0.3), g = G(0.0001), f = 3000 * rr(0.98, 1.02);
        o.frequency.value = f; fm.frequency.value = 28; amo.frequency.value = 28;
        fm.connect(fg); fg.connect(o.frequency); amo.connect(amg); amg.connect(am.gain);
        g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(0.11, tt + 0.03);
        g.gain.setValueAtTime(0.11, tt + d); g.gain.exponentialRampToValueAtTime(0.0001, tt + d + 0.08);
        o.connect(am); am.connect(g); g.connect(sfxBus);
        [o, fm, amo].forEach((x) => { x.start(tt); x.stop(tt + d + 0.12); });
        track(o, [am, g]); track(fm, [fg]); track(amo, [amg]);
        const s = nsrc(noiseBuf, tt, d + 0.1), bp = F('bandpass', f, 4), ng = G(0.0001);
        ng.gain.setValueAtTime(0.0001, tt); ng.gain.exponentialRampToValueAtTime(0.06, tt + 0.03);
        ng.gain.setValueAtTime(0.06, tt + d); ng.gain.exponentialRampToValueAtTime(0.0001, tt + d + 0.08);
        s.connect(bp); bp.connect(ng); ng.connect(sfxBus); track(s, [bp, ng]);
      });
    },
    heartbeat(t) { heartbeatV(sfxBus, t, 0.9); },
    cash(t) {
      const o = ctx.createOscillator(), lp = F('lowpass', 5000, 0.7), g = G(0.0001);
      o.type = 'square'; o.frequency.value = 1975;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.004);
      g.gain.setValueAtTime(0.06, t + 0.13); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      o.connect(lp); lp.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 0.17); track(o, [lp, g]);
    },
    door(t) {
      withSend(0.6, (out) => { [0, 0.17, 0.34].forEach((dt, i) => knockV(out, t + dt + rr(0, 0.02), i === 2 ? 0.85 : 1)); });
    },
    thunder(t) {
      withSend(0.3, (out) => {
        const d = 3.6, s = nsrc(brownBuf, t, d + 0.1), lp = F('lowpass', 400, 0.7), g = G(0.0001);
        lp.frequency.setValueAtTime(420, t); lp.frequency.exponentialRampToValueAtTime(110, t + d);
        const n = 64, c = new Float32Array(n); let sm = 0.5;
        for (let i = 0; i < n; i++) {
          const x = i / (n - 1);
          sm += (R() - sm) * 0.35;
          c[i] = Math.max(0.0001, (x < 0.04 ? x / 0.04 : Math.pow(1 - x, 1.6)) * (0.35 + 0.65 * sm) * 0.55);
        }
        c[n - 1] = 0.0001;
        g.gain.setValueAtTime(0.0001, t); g.gain.setValueCurveAtTime(c, t + 0.001, d);
        s.connect(lp); lp.connect(g); g.connect(out); track(s, [lp, g]);
        noiseHit(out, t, 0.25, 0.08, 900, 0.7, 'lowpass');
      }, 6);
    },
  };

  /* ---------- 调度器（lookahead） ---------- */
  function tick() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    gens = gens.filter((g) => g.alive);
    for (const g of gens) {
      // 标签页被挂起后回来：不补放积压的音符，直接从现在开始
      if (g.next < t0) g.next = t0 + 0.03;
      let guard = 0;
      while (g.alive && g.next < t0 + LOOK && guard++ < 16) {
        let d = 0.25;
        try { d = g.step(g.next); } catch (e) { console.warn('[HS.Audio]', e); g.alive = false; }
        g.next += Math.max(0.01, d);
      }
    }
  }

  /* ---------- 生成式音乐 ---------- */
  function modeBase(name, level) {
    const g = G(0.0001), send = G(0.4);
    g.connect(musicBus); g.connect(send); send.connect(musicVerb.input);
    const m = { name, g, send, level, alive: true, next: ctx.currentTime + 0.15, i: 0, srcs: [] };
    return m;
  }
  function loopSrc(m, src) { m.srcs.push(src); }

  const CALM_PROGS = [
    [{ b: 41, n: [53, 57, 60, 64] }, { b: 40, n: [52, 55, 59, 62] }, { b: 38, n: [50, 53, 57, 60] }, { b: 36, n: [48, 52, 55, 59] }],
    [{ b: 45, n: [52, 55, 57, 60] }, { b: 41, n: [53, 57, 60, 64] }, { b: 36, n: [50, 52, 55, 60] }, { b: 43, n: [50, 55, 59, 64] }],
    [{ b: 36, n: [52, 55, 59, 62] }, { b: 45, n: [52, 55, 60, 64] }, { b: 38, n: [53, 57, 60, 64] }, { b: 43, n: [50, 53, 57, 60] }],
    [{ b: 45, n: [52, 55, 57, 60] }, { b: 40, n: [50, 52, 55, 59] }, { b: 41, n: [53, 57, 60, 64] }, { b: 43, n: [50, 55, 59, 64] }],
  ];
  const CALM_PATS = [
    [0, 1, 2, 3, 2, 1, null, 1], [0, 2, 1, 3, null, 2, 1, null], [0, null, 2, 3, 1, null, 2, null],
    [0, 1, null, 2, 3, null, 2, 1], [null, 1, 2, null, 3, 2, null, 1],
  ];
  const PENTA_C = [67, 69, 72, 74, 76, 79, 81, 84, 86];
  const PENTA_AM = [69, 72, 74, 76, 79, 81];
  const PENTA_G = [79, 81, 83, 86, 88, 91, 93];

  function modeCalm() {
    const m = modeBase('calm', 0.8), lp = F('lowpass', 5200, 0.4); lp.connect(m.g);
    const dur = 60 / 74 / 2;
    let prog = pick(CALM_PROGS), pat = pick(CALM_PATS), melOn = false, mi = 4;
    // lo-fi 底噪
    const cr = nsrc(noiseBuf, ctx.currentTime, null, true), hp = F('highpass', 2500, 0.5), cg = G(0.004);
    cr.connect(hp); hp.connect(cg); cg.connect(m.g); track(cr, [hp, cg]); loopSrc(m, cr);
    // 压力高时出现的低频不安感（两条相近正弦的拍频）
    const dg = G(0.0001); dg.connect(m.g);
    [49, 51.3, 98].forEach((f, i) => {
      const o = ctx.createOscillator(), og = G(i === 2 ? 0.3 : 1);
      o.frequency.value = f; o.connect(og); og.connect(dg); o.start(); track(o, [og]); loopSrc(m, o);
    });
    m.applyStress = () => {
      const k = clamp((stress - 60) / 40, 0, 1);
      dg.gain.setTargetAtTime(0.0001 + k * 0.05, ctx.currentTime, 1.5);
    };
    m.applyStress();
    m.extra = [lp, dg];
    m.step = (t) => {
      const i = m.i++, s = i % 8, bar = (i / 8) | 0;
      if (s === 0 && bar > 0 && bar % 8 === 0 && R() < 0.5) prog = pick(CALM_PROGS);
      if (s === 0 && bar % 4 === 0) pat = pick(CALM_PATS);
      if (s === 0 && bar % 2 === 0) melOn = R() < 0.55;
      const ch = prog[bar % 4], dens = 1 - clamp((stress - 55) / 45, 0, 1) * 0.5;
      const h = () => t + rr(0, 0.018);
      if (s === 0) piano(lp, ch.b, h(), rr(0.3, 0.38), 3.5);
      if (s === 4 && R() < 0.35 * dens) piano(lp, ch.b + 12, h(), 0.2, 2.2);
      const idx = pat[s];
      if (idx != null && R() < 0.93 * dens) {
        let n = ch.n[idx]; if (R() < 0.12) n += 12;
        piano(lp, n, h(), rr(0.2, 0.3));
      }
      if (melOn && R() < (s % 2 === 0 ? 0.38 : 0.14) * dens) {
        mi = clamp(mi + pick([-2, -1, -1, 0, 1, 1, 2]), 0, PENTA_C.length - 1);
        piano(lp, PENTA_C[mi], h(), rr(0.26, 0.36), 2.8);
      }
      if (R() < 0.25) noiseHit(m.g, t + rr(0, dur), 0.004, rr(0.004, 0.014), 3000, 0.7);
      return dur;
    };
    return m;
  }

  function modeTitle() {
    const m = modeBase('title', 0.9), dur = 60 / 58 / 2;
    const prog = [{ b: 45, n: [57, 60, 64] }, { b: 41, n: [57, 60, 65] }, { b: 36, n: [55, 60, 64] }, { b: 43, n: [55, 59, 62] }];
    const pat = [0, null, 1, null, 2, null, 1, null];
    let mi = 3;
    m.step = (t) => {
      const i = m.i++, s = i % 8, bar = (i / 8) | 0, ch = prog[bar % 4];
      if (s === 0) {
        pad(m.g, ch.n, t, dur * 8, 0.03, 1100);
        piano(m.g, ch.b, t, 0.3, 4.5);
        piano(m.g, ch.b + 12, t + 0.02, 0.16, 4);
      }
      if (pat[s] != null && R() < 0.85) piano(m.g, ch.n[pat[s]] + 12, t + rr(0, 0.02), rr(0.18, 0.25));
      if (bar % 4 !== 0 && (s === 2 || s === 5 || s === 6) && R() < 0.3) {
        mi = clamp(mi + pick([-1, -1, 1, 1, 0, 2, -2]), 0, PENTA_AM.length - 1);
        piano(m.g, PENTA_AM[mi], t + rr(0, 0.02), rr(0.24, 0.32), 3.2);
      }
      return dur;
    };
    return m;
  }

  function modeTense() {
    const m = modeBase('tense', 0.8), dur = 60 / 70;
    const lp = F('lowpass', 200, 2), dg = G(0.06), lfo = ctx.createOscillator(), lg = G(70);
    lp.connect(dg); dg.connect(m.g);
    lfo.frequency.value = 0.06; lfo.connect(lg); lg.connect(lp.frequency); lfo.start(); track(lfo, [lg]); loopSrc(m, lfo);
    [[36.71, 'sawtooth', 0.5], [36.71 * 1.005, 'sawtooth', 0.5], [73.42, 'sine', 0.4]].forEach(([f, ty, a]) => {
      const o = ctx.createOscillator(), og = G(a); o.type = ty; o.frequency.value = f;
      o.connect(og); og.connect(lp); o.start(); track(o, [og]); loopSrc(m, o);
    });
    m.extra = [lp, dg];
    m.step = (t) => {
      const i = m.i++;
      heartbeatV(m.g, t, 0.35);
      tickV(m.g, t + dur * 0.5, i % 2 ? 0.18 : 0.26, i % 2 ? 2600 : 3200);
      if (i % 8 === 0 && R() < 0.55) piano(m.g, pick([74, 75, 81, 82, 70]), t, 0.14, 5);
      if (i % 16 === 0) pad(m.g, [50, 51], t, dur * 6, 0.018, 500);
      return dur;
    };
    return m;
  }

  function modeNight() {
    const m = modeBase('night', 0.85), dur = 60 / 56 / 2;
    const prog = [{ b: 40, n: [52, 55, 59] }, { b: 36, n: [52, 55, 60] }, { b: 43, n: [50, 55, 59] }, { b: 38, n: [50, 54, 57] }];
    let mi = 3, rest = 0;
    m.step = (t) => {
      const i = m.i++, s = i % 8, bar = (i / 8) | 0, ch = prog[bar % 4];
      if (s === 0) { piano(m.g, ch.b + 12, t, 0.16, 4.5); pad(m.g, ch.n, t, dur * 8, 0.018, 800); }
      if (rest > 0) { rest--; return dur; }
      if (R() < (s % 2 === 0 ? 0.42 : 0.12)) {
        mi = clamp(mi + pick([-2, -1, 1, 1, -1, 2, 0]), 0, PENTA_G.length - 1);
        musicBox(m.g, PENTA_G[mi], t + rr(0, 0.015), rr(0.5, 0.85));
        if (R() < 0.1) rest = 4 + ((R() * 4) | 0); // 偶尔留白
      }
      return dur;
    };
    return m;
  }

  function modeEnding() {
    const m = modeBase('ending', 0.9), dur = 60 / 66 / 2;
    const prog = [
      { b: 41, n: [57, 60, 65, 69] }, { b: 43, n: [55, 59, 62, 67] }, { b: 40, n: [55, 59, 64, 67] }, { b: 45, n: [57, 60, 64, 69] },
      { b: 38, n: [57, 62, 65, 69] }, { b: 43, n: [55, 59, 62, 67] }, { b: 36, n: [55, 60, 64, 67] }, { b: 36, n: [52, 55, 60, 64] },
    ];
    const pat = [0, 1, 2, 3, 2, 1, 2, 3], mel = [72, 74, 76, 79, 81, 84];
    let mi = 2;
    m.step = (t) => {
      const i = m.i++, s = i % 8, bar = (i / 8) | 0, ch = prog[bar % 8];
      if (s === 0) { piano(m.g, ch.b, t, 0.34, 4); pad(m.g, ch.n, t, dur * 8, 0.032, 1300); }
      if (s === 4) piano(m.g, ch.b + 7, t, 0.2, 2.5);
      piano(m.g, ch.n[pat[s]], t + rr(0, 0.015), rr(0.18, 0.26));
      if ((s === 0 || s === 3 || s === 6) && R() < 0.42) {
        mi = clamp(mi + pick([-1, 1, 1, -1, 0, 2]), 0, mel.length - 1);
        piano(m.g, mel[mi], t + rr(0, 0.02), rr(0.28, 0.36), 3);
      }
      return dur;
    };
    return m;
  }

  const MODES = { calm: modeCalm, title: modeTitle, tense: modeTense, night: modeNight, ending: modeEnding };

  function fadeIn(g, level, sec) {
    const t = ctx.currentTime;
    g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + sec);
  }
  function fadeOutAndStop(obj, sec) {
    obj.alive = false;
    if (obj.gens) obj.gens.forEach((g) => { g.alive = false; });
    const t = ctx.currentTime, g = obj.g;
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + sec);
    setTimeout(() => {
      (obj.srcs || []).forEach((s) => { try { s.stop(); } catch (e) { /* 已停止 */ } });
      [g, obj.send].concat(obj.extra || []).forEach((n) => { if (n) try { n.disconnect(); } catch (e) { /* noop */ } });
    }, (sec + 0.3) * 1000);
  }

  function applyMusic(mode) {
    if (mode === curMusicName) return;
    if (curMusic) fadeOutAndStop(curMusic, 2.5);
    curMusic = null; curMusicName = mode;
    const f = MODES[mode];
    if (!f) return;
    curMusic = f();
    gens.push(curMusic);
    fadeIn(curMusic.g, curMusic.level, 2.5);
  }

  /* ---------- 环境声 ---------- */
  function ambBase(name) { const g = G(0.0001); g.connect(ambBus); return { name, g, srcs: [], gens: [], extra: [], alive: true }; }
  function loopLayer(a, buf, chain, gain) {
    const s = nsrc(buf, ctx.currentTime, null, true), lg = G(gain);
    let prev = s; for (const n of chain) { prev.connect(n); prev = n; }
    prev.connect(lg); lg.connect(a.g); a.srcs.push(s); track(s, chain.concat([lg]));
    return lg;
  }
  function oscLayer(a, type, f, gain, chain) {
    const o = ctx.createOscillator(), lg = G(gain); o.type = type; o.frequency.value = f;
    let prev = o; for (const n of chain || []) { prev.connect(n); prev = n; }
    prev.connect(lg); lg.connect(a.g); o.start(); a.srcs.push(o); track(o, (chain || []).concat([lg]));
    return o;
  }
  function ambGen(a, fn, first) {
    const gen = { alive: true, next: ctx.currentTime + (first == null ? 0.2 : first), step: fn };
    gens.push(gen); a.gens.push(gen); return gen;
  }

  const AMB = {
    night(a) {
      loopLayer(a, pinkBuf, [F('lowpass', 400, 0.7)], 0.03);
      const crickets = [
        { f: 4400, p: -0.6, k: 0.018 }, { f: 4750, p: 0.4, k: 0.012 },
        { f: 4100, p: 0.8, k: 0.008 }, { f: 5000, p: -0.2, k: 0.006 },
      ];
      ambGen(a, (t) => {
        const c = pick(crickets), n = 2 + ((R() * 3) | 0), o = ctx.createOscillator(), g = G(0.0001), p = P(c.p);
        o.frequency.value = c.f * rr(0.995, 1.005);
        for (let j = 0; j < n; j++) {
          const tt = t + j * 0.045;
          g.gain.setValueAtTime(0.0001, tt); g.gain.linearRampToValueAtTime(c.k, tt + 0.006);
          g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.03);
        }
        o.connect(g); g.connect(p); p.connect(a.g); o.start(t); o.stop(t + n * 0.045 + 0.05); track(o, [g, p]);
        return rr(0.18, 0.55);
      });
    },
    rain(a) {
      loopLayer(a, noiseBuf, [F('highpass', 400, 0.7), F('lowpass', 6000, 0.7)], 0.12);
      loopLayer(a, pinkBuf, [F('lowpass', 300, 0.7)], 0.1);
      const mid = loopLayer(a, pinkBuf, [F('bandpass', 2500, 0.5)], 0.05);
      ambGen(a, (t) => {
        const p = P(rr(-0.9, 0.9)); p.connect(a.g);
        noiseHit(p, t, 0.02, rr(0.01, 0.05), rr(2000, 6000), 5);
        setTimeout(() => { try { p.disconnect(); } catch (e) { /* noop */ } }, 500);
        if (R() < 0.02) mid.gain.setTargetAtTime(rr(0.02, 0.09), t, 1.2);
        return rr(0.02, 0.12);
      });
    },
    class(a) {
      oscLayer(a, 'sine', 100, 0.01);
      oscLayer(a, 'sine', 200, 0.004);
      oscLayer(a, 'sawtooth', 100, 0.0015, [F('bandpass', 1200, 8)]);
      loopLayer(a, pinkBuf, [F('lowpass', 350, 0.7)], 0.05);
      ambGen(a, (t) => {
        const r = R(), p = P(rr(-0.7, 0.7)); p.connect(a.g);
        if (r < 0.6) pageV(p, t, rr(0.25, 0.5));
        else if (r < 0.85) penV(p, t, rr(0.3, 0.6));
        else if (r < 0.93) coughV(p, t, rr(0.2, 0.4));
        else creakV(p, t, rr(0.4, 0.8));
        setTimeout(() => { try { p.disconnect(); } catch (e) { /* noop */ } }, 2500);
        return rr(1.5, 5);
      }, 1);
    },
    field(a) {
      loopLayer(a, pinkBuf, [F('bandpass', 500, 0.6)], 0.03);
      const cd = G(1), clp = F('lowpass', 1500, 0.7), cs = G(0.5);
      cd.connect(clp); clp.connect(a.g); clp.connect(cs); cs.connect(ambSend);
      a.extra.push(cd, clp, cs);
      let k = 0, chanting = false;
      const words = ['i', 'er', 'a', 'si'];
      ambGen(a, (t) => {
        const i = k++, c = i % 24;
        stepThud(a.g, t, 0.09); stepThud(a.g, t + rr(0.012, 0.03), 0.05);
        if (c === 0) chanting = R() < 0.7;
        if (chanting && c % 2 === 0 && c <= 6) chantBlob(cd, t, words[c / 2], 0.06);
        if (R() < 0.04) bird(a.g, t + rr(0, 0.3), 1);
        return 0.333;
      });
    },
    canteen(a) {
      const layers = [400, 800, 1500, 2500].map((f) => loopLayer(a, pinkBuf, [F('bandpass', f, 1.2)], 0.05));
      ambGen(a, (t) => {
        pick(layers).gain.setTargetAtTime(rr(0.01, 0.08), t, 0.05);
        return rr(0.03, 0.09);
      });
      ambGen(a, (t) => {
        if (R() < 0.7) clinkV(a.g, t, rr(0.01, 0.04), rr(-0.8, 0.8));
        else noiseHit(a.g, t, 0.05, rr(0.02, 0.05), 1200, 3);
        if (R() < 0.04) {
          const o = ctx.createOscillator(), g = G(0.0001); o.type = 'square'; o.frequency.value = 1975;
          env(g.gain, t + 0.1, 0.004, 0.008, 0.12); o.connect(g); g.connect(a.g);
          o.start(t + 0.1); o.stop(t + 0.3); track(o, [g]);
        }
        return rr(0.2, 1.5);
      }, 0.4);
    },
    wind(a) {
      const bp = F('bandpass', 500, 0.9), lg = loopLayer(a, pinkBuf, [bp], 0.08);
      const wb = F('bandpass', 900, 12), wg = loopLayer(a, noiseBuf, [wb], 0.006);
      ambGen(a, (t) => {
        bp.frequency.setTargetAtTime(rr(250, 900), t, 0.8);
        const gust = rr(0.03, 0.16);
        lg.gain.setTargetAtTime(gust, t, 0.9);
        wb.frequency.setTargetAtTime(rr(600, 1200), t, 1);
        wg.gain.setTargetAtTime(gust * 0.08, t, 0.9);
        return rr(0.8, 2.5);
      });
    },
    home(a) {
      loopLayer(a, pinkBuf, [F('lowpass', 250, 0.7)], 0.04);
      const tv = loopLayer(a, pinkBuf, [F('bandpass', 600, 0.8), F('lowpass', 1100, 0.7)], 0.0001);
      let talking = true, left = rr(1, 3), tock = false;
      ambGen(a, (t) => {
        const d = rr(0.12, 0.25);
        left -= d;
        if (left <= 0) { talking = !talking; left = talking ? rr(1.2, 3.5) : rr(0.5, 2); }
        if (talking) {
          tv.gain.setTargetAtTime(rr(0.015, 0.04), t, 0.02);
          tv.gain.setTargetAtTime(0.003, t + rr(0.06, 0.15), 0.03);
        } else tv.gain.setTargetAtTime(0.0005, t, 0.1);
        return d;
      });
      ambGen(a, (t) => { tickV(a.g, t, 0.2, (tock = !tock) ? 2600 : 3200); return 1; });
    },
  };

  function applyAmbient(key) {
    if (key === curAmbName) return;
    if (curAmb) fadeOutAndStop(curAmb, 1.5);
    curAmb = null; curAmbName = key;
    const b = AMB[key];
    if (!b) return;
    const a = ambBase(key);
    b(a);
    fadeIn(a.g, 1, 1.5);
    curAmb = a;
  }

  /* ---------- 公开接口 ---------- */
  function setBus(g, v) { if (g) g.gain.setTargetAtTime(v, ctx.currentTime, 0.05); }

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try { ctx = new AC(); } catch (e) { ctx = null; return; }
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 10; comp.ratio.value = 3;
    comp.attack.value = 0.01; comp.release.value = 0.25;
    master = G(vol.master); master.connect(comp); comp.connect(ctx.destination);
    musicBus = G(vol.music); sfxBus = G(vol.sfx); ambBus = G(vol.ambient);
    musicBus.connect(master); sfxBus.connect(master); ambBus.connect(master);
    noiseBuf = makeNoise('white', 4); pinkBuf = makeNoise('pink', 4); brownBuf = makeNoise('brown', 4);
    musicVerb = makeReverb(3.2, 2.2, 0.9, musicBus);
    sfxVerb = makeReverb(1.6, 3, 0.8, sfxBus);
    ambVerb = makeReverb(2.2, 2.5, 0.7, ambBus);
    sfxSend = G(1); sfxSend.connect(sfxVerb.input);
    ambSend = G(1); ambSend.connect(ambVerb.input);
    timer = setInterval(tick, 25);
    if (ctx.state === 'suspended') ctx.resume();
    if (wantMusic !== 'none') applyMusic(wantMusic);
    if (wantAmb !== 'none') applyAmbient(wantAmb);
  }

  function guard(fn) {
    return function () {
      if (!ctx) return;
      try { return fn.apply(null, arguments); } catch (e) { console.warn('[HS.Audio]', e); }
    };
  }

  return {
    init,
    sfx: guard((name) => {
      const f = SFX[name]; if (!f) return;
      const nowMs = performance.now();
      if ((name === 'hover' || name === 'tick') && lastSfx[name] && nowMs - lastSfx[name] < 35) return;
      lastSfx[name] = nowMs;
      f(ctx.currentTime + 0.01);
    }),
    ambient(key) {
      wantAmb = key || 'none';
      if (!ctx) return;
      try { applyAmbient(wantAmb); } catch (e) { console.warn('[HS.Audio]', e); }
    },
    music(mode) {
      wantMusic = mode || 'none';
      if (!ctx) return;
      try { applyMusic(wantMusic); } catch (e) { console.warn('[HS.Audio]', e); }
    },
    setVolume(o) {
      o = o || {};
      ['master', 'music', 'sfx', 'ambient'].forEach((k) => { if (typeof o[k] === 'number') vol[k] = clamp(o[k], 0, 1); });
      if (!ctx) return;
      setBus(master, vol.master); setBus(musicBus, vol.music); setBus(sfxBus, vol.sfx); setBus(ambBus, vol.ambient);
    },
    setStress(v) {
      stress = clamp(+v || 0, 0, 100);
      if (ctx && curMusic && curMusic.applyStress) curMusic.applyStress();
    },
    // 调试用：活动源节点数、调度器数量等
    _debug() {
      return ctx ? { state: ctx.state, activeSources: activeSrc, gens: gens.length, music: curMusicName, ambient: curAmbName } : null;
    },
  };
})();
