/* 衡水模拟器 · 像素场景渲染器
 * 契约：HS.Scene.init(canvas) / set(p) / frame(dt) / flash(color)
 * 内部分辨率 384×216，全部程序化 fillRect 绘制；光照=分层叠色（multiply + 遮罩）；
 * 中文文字走 HTML 叠加层（.sc-*），避免像素画布上糊字。
 */
window.HS = window.HS || {};
HS.Scene = (function () {
  'use strict';

  const W = 384, H = 216, TAU = Math.PI * 2;
  const FONT = '"Noto Serif SC","Songti SC","SimSun",serif';

  /* ====================================================== utils */
  function rng(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hsh(n) {
    n = (n ^ 61) ^ (n >>> 16); n = n + (n << 3); n ^= n >>> 4;
    n = Math.imul(n, 0x27d4eb2d); n ^= n >>> 15; return n >>> 0;
  }
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  const _hc = new Map();
  function h2a(h) {
    let a = _hc.get(h);
    if (!a) {
      const n = parseInt(h.slice(1), 16);
      a = [n >> 16 & 255, n >> 8 & 255, n & 255];
      if (_hc.size > 6000) _hc.clear();
      _hc.set(h, a);
    }
    return a;
  }
  function a2h(r, g, b) {
    r = clamp(r | 0, 0, 255); g = clamp(g | 0, 0, 255); b = clamp(b | 0, 0, 255);
    return '#' + (16777216 + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function mix(x, y, t) {
    if (t <= 0) return x; if (t >= 1) return y;
    const a = h2a(x), b = h2a(y);
    return a2h(a[0] + (b[0] - a[0]) * t + .5, a[1] + (b[1] - a[1]) * t + .5, a[2] + (b[2] - a[2]) * t + .5);
  }
  function mul(x, y) {
    const a = h2a(x), b = h2a(y);
    return a2h(a[0] * b[0] / 255 + .5, a[1] * b[1] / 255 + .5, a[2] * b[2] / 255 + .5);
  }
  function lum(x) { const a = h2a(x); return (0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]) / 255; }
  const _sh = new Map();
  function shade(col, f) {
    const k = col + f; let v = _sh.get(k);
    if (!v) { v = f < 1 ? mix(col, '#000000', 1 - f) : mix(col, '#ffffff', f - 1); _sh.set(k, v); }
    return v;
  }
  function rgba(col, a) { const c = h2a(col); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').imageSmoothingEnabled = false; return c; }

  /* ====================================================== draw primitives */
  function R(c, x, y, w, h, col) {
    const x0 = Math.round(x), y0 = Math.round(y), x1 = Math.round(x + w), y1 = Math.round(y + h);
    if (x1 <= x0 || y1 <= y0) return;
    if (col) c.fillStyle = col;
    c.fillRect(x0, y0, x1 - x0, y1 - y0);
  }
  function px(c, x, y) { c.fillRect(Math.round(x), Math.round(y), 1, 1); }
  function line(c, x0, y0, x1, y1, col) {
    if (col) c.fillStyle = col;
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1, dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
    let err = dx + dy, n = 0;
    while (n++ < 3000) {
      if (x0 >= 0 && x0 < W && y0 >= 0 && y0 < H) c.fillRect(x0, y0, 1, 1);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }
  function ell(c, cx, cy, rx, ry, col) {
    if (col) c.fillStyle = col;
    for (let y = Math.ceil(cy - ry); y <= Math.floor(cy + ry); y++) {
      const t = (y - cy) / ry, dx = rx * Math.sqrt(Math.max(0, 1 - t * t));
      const x0 = Math.round(cx - dx), x1 = Math.round(cx + dx);
      if (x1 > x0) c.fillRect(x0, y, x1 - x0, 1);
    }
  }
  function dith(c, x, y, w, h, col, ph) {
    c.fillStyle = col;
    for (let j = 0; j < h; j++) for (let i = ((j + (ph || 0)) & 1); i < w; i += 2) c.fillRect(x + i, y + j, 1, 1);
  }
  function glow(c, x, y, r, col, a) {
    if (a <= 0.002) return;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
    const op = c.globalCompositeOperation;
    c.globalCompositeOperation = 'lighter';
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
    c.globalCompositeOperation = op;
  }
  function clock(c, x, y, r, minute, face, rim) {
    ell(c, x, y, r + 1, r + 1, rim || '#2a2a30');
    ell(c, x, y, r, r, face || '#f2f0e8');
    const hA = ((minute / 60) % 12) / 12 * TAU - Math.PI / 2, mA = (minute % 60) / 60 * TAU - Math.PI / 2;
    line(c, x, y, x + Math.cos(hA) * r * 0.55, y + Math.sin(hA) * r * 0.55, '#1a1a1e');
    line(c, x, y, x + Math.cos(mA) * r * 0.85, y + Math.sin(mA) * r * 0.85, '#1a1a1e');
  }

  /* ---------- one-point perspective helpers (X 横向米, h 高度米, z 深度米) ---------- */
  function fRect(c, cam, X0, X1, h0, h1, z, col) {
    const k = cam.f / z;
    const x0 = Math.round(cam.cx + X0 * k), x1 = Math.round(cam.cx + X1 * k);
    const y0 = Math.round(cam.hz + (cam.eye - h1) * k), y1 = Math.round(cam.hz + (cam.eye - h0) * k);
    if (x1 <= x0 || y1 <= y0) return;
    if (col === null) c.clearRect(x0, y0, x1 - x0, y1 - y0);
    else { c.fillStyle = col; c.fillRect(x0, y0, x1 - x0, y1 - y0); }
  }
  function xPlane(c, cam, X, z0, z1, h0, h1, col) {
    const ka = cam.f / z0, kb = cam.f / z1;
    const xa = cam.cx + X * ka, xb = cam.cx + X * kb;
    const lo = Math.max(0, Math.round(Math.min(xa, xb))), hi = Math.min(W, Math.round(Math.max(xa, xb)));
    if (col !== null) c.fillStyle = col;
    for (let x = lo; x < hi; x++) {
      let k = (x + 0.5 - cam.cx) / X;
      if (k > ka) k = ka; if (k < kb) k = kb;
      const ya = Math.round(cam.hz + (cam.eye - h1) * k), yb = Math.round(cam.hz + (cam.eye - h0) * k);
      if (yb > ya) { if (col === null) c.clearRect(x, ya, 1, yb - ya); else c.fillRect(x, ya, 1, yb - ya); }
    }
  }
  function hPlane(c, cam, h, X0, X1, z0, z1, col) {
    const d = cam.eye - h; if (Math.abs(d) < 1e-6) return;
    const ka = cam.f / z0, kb = cam.f / z1;
    const ya = cam.hz + d * ka, yb = cam.hz + d * kb;
    const lo = Math.max(0, Math.round(Math.min(ya, yb))), hi = Math.min(H, Math.round(Math.max(ya, yb)));
    if (col !== null) c.fillStyle = col;
    for (let y = lo; y < hi; y++) {
      let k = (y + 0.5 - cam.hz) / d;
      if (k > ka) k = ka; if (k < kb) k = kb;
      const xl = Math.max(0, Math.round(cam.cx + X0 * k)), xr = Math.min(W, Math.round(cam.cx + X1 * k));
      if (xr > xl) { if (col === null) c.clearRect(xl, y, xr - xl, 1); else c.fillRect(xl, y, xr - xl, 1); }
    }
  }
  const pX = (cam, X, z) => cam.cx + X * cam.f / z;
  const pY = (cam, h, z) => cam.hz + (cam.eye - h) * cam.f / z;
  function floorLines(c, cam, X0, X1, stepX, zs, z0, z1, col) {
    for (let X = X0; X <= X1 + 1e-6; X += stepX) line(c, pX(cam, X, z1), pY(cam, 0, z1), pX(cam, X, z0), pY(cam, 0, z0), col);
    for (const z of zs) { const y = pY(cam, 0, z); if (y >= 0 && y < H) R(c, Math.max(0, pX(cam, X0, z)), y, Math.min(W, pX(cam, X1, z)) - Math.max(0, pX(cam, X0, z)), 1, col); }
  }

  /* ====================================================== palettes & people */
  const BOOKS = ['#c8382e', '#2f5fa8', '#ece6d6', '#3f7d5a', '#d9a441', '#6e4f86', '#d4683a', '#5a8ab8', '#f3efe4', '#9c3434', '#2c3340', '#e6e0cf', '#7a9a6a', '#f3efe4', '#e9e3d2'];
  let palId = 0;
  function pal(o) { o.id = 'p' + (palId++); return o; }
  const HAIR = '#17171e', SK = '#e5b48f', SK2 = '#cf9b75';
  const PAL = {
    blu: [pal({ H: HAIR, S: SK, B: '#2f5fa8', W: '#e8ebef', P: '#22406e', K: '#26262c' }),
      pal({ H: '#231a17', S: SK2, B: '#2f5fa8', W: '#e8ebef', P: '#22406e', K: '#26262c' }),
      pal({ H: HAIR, S: '#e9bf9c', B: '#2b58a0', W: '#e8ebef', P: '#1f3a66', K: '#3a3a40' })],
    sum: [pal({ H: HAIR, S: SK, B: '#e9ecef', W: '#2f5fa8', P: '#22406e', K: '#26262c' }),
      pal({ H: '#231a17', S: SK2, B: '#e3e7ec', W: '#2f5fa8', P: '#22406e', K: '#26262c' }),
      pal({ H: HAIR, S: '#e9bf9c', B: '#eef0f2', W: '#2f5fa8', P: '#1f3a66', K: '#3a3a40' })],
    win: [pal({ H: HAIR, S: SK, B: '#26436f', W: '#cfd5dd', P: '#1b2d4e', K: '#26262c' }),
      pal({ H: '#231a17', S: SK2, B: '#2a4a7a', W: '#cfd5dd', P: '#1b2d4e', K: '#26262c' }),
      pal({ H: HAIR, S: '#e9bf9c', B: '#223c64', W: '#d6dbe2', P: '#1b2d4e', K: '#3a3a40' })],
    tM: pal({ H: '#26262c', S: '#dcab86', B: '#575c64', W: '#e6e4dc', P: '#2a2e38', K: '#1b1b1f', G: '#16161a' }),
    tF: pal({ H: '#2a1d1a', S: '#e8b994', B: '#8c4a52', W: '#efe6dc', P: '#2e2a33', K: '#1b1b1f', G: '#16161a' }),
    dad: pal({ H: '#2a2a2a', S: '#c98f68', B: '#4e5c46', W: '#6b6f5e', P: '#34383e', K: '#222222' }),
    mom: pal({ H: '#221a18', S: '#dfa883', B: '#b5574a', W: '#d9c3a8', P: '#3a3540', K: '#222222' }),
    cook: pal({ H: '#f0f0ea', S: '#e2b08a', B: '#f0f0ea', W: '#dcdcd4', P: '#3a3f48', K: '#222222' }),
    doc: pal({ H: '#1f1f25', S: '#e6b693', B: '#f2f2ee', W: '#9fc6d6', P: '#3a3f48', K: '#222222' }),
    aunt: pal({ H: '#2a1f1c', S: '#d9a47f', B: '#c0563a', W: '#f0e6d8', P: '#33363f', K: '#222222' }),
  };
  function stuPal(i) {
    const s = P.season, b = s === 'summer' ? PAL.sum : s === 'winter' ? PAL.win : PAL.blu;
    return b[((i % 3) + 3) % 3];
  }

  const SPR = {
    front: ['.HHH.', 'HHHHH', 'HSSSH', '.SSS.', 'BWWWB', 'BBWBB', 'BBBBB', '.P.P.', '.P.P.', '.K.K.'],
    fw0: ['.HHH.', 'HHHHH', 'HSSSH', '.SSS.', 'BWWWB', 'BBWBB', 'BBBBB', '.P.P.', '.P.K.', '.K...'],
    fw1: ['.HHH.', 'HHHHH', 'HSSSH', '.SSS.', 'BWWWB', 'BBWBB', 'BBBBB', '.P.P.', '.K.P.', '...K.'],
    back: ['.HHH.', 'HHHHH', 'HHHHH', '.HSH.', 'BBBBB', 'BWWWB', 'BBBBB', '.P.P.', '.P.P.', '.K.K.'],
    bw0: ['.HHH.', 'HHHHH', 'HHHHH', '.HSH.', 'BBBBB', 'BWWWB', 'BBBBB', '.P.P.', '.P.K.', '.K...'],
    bw1: ['.HHH.', 'HHHHH', 'HHHHH', '.HSH.', 'BBBBB', 'BWWWB', 'BBBBB', '.P.P.', '.K.P.', '...K.'],
    walk0: ['.HHH.', 'HHHH.', 'HHSS.', '.SS..', '.BBB.', '.BWB.', '.BBB.', '.P.P.', 'P...P', 'K...K'],
    walk1: ['.HHH.', 'HHHH.', 'HHSS.', '.SS..', '.BBB.', '.BWB.', '.BBB.', '..P..', '..P..', '..KK.'],
    run0: ['.HHH.', 'HHHH.', 'HHSS.', '.SS..', 'BBBB.', '.BWBS', '.BBB.', '.P.P.', 'P...P', 'K...K'],
    run1: ['.HHH.', 'HHHH.', 'HHSS.', '.SS..', '.BBBB', 'SBWB.', '.BBB.', '..P..', '.P.P.', '.K..K'],
  };
  const _spr = new Map();
  function sprite(name, pl, flip, pony) {
    const key = name + pl.id + (flip ? 'f' : '') + (pony ? 'p' : '');
    let s = _spr.get(key); if (s) return s;
    let m = SPR[name].map(r => r.split(''));
    if (pony) {
      if (name.startsWith('walk') || name.startsWith('run')) { m[3][0] = 'H'; m[4][0] = 'H'; }
      else if (name === 'back' || name.startsWith('bw')) { m[3][2] = 'H'; m[4][2] = 'H'; }
      else { m[3][0] = 'H'; m[3][4] = 'H'; }
    }
    const w = m[0].length, h = m.length;
    s = mk(w, h); const c = s.getContext('2d');
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const ch = m[y][x]; if (ch === '.') continue;
      c.fillStyle = pl[ch] || '#ff00ff'; c.fillRect(flip ? w - 1 - x : x, y, 1, 1);
    }
    _spr.set(key, s); return s;
  }
  function spr(c, name, pl, x, yb, flip, pony) { const s = sprite(name, pl, flip, pony); c.drawImage(s, Math.round(x - 2), Math.round(yb - s.height)); }

  /* 程序化小人：x 中心，yb 脚底(或坐姿时躯干底)，h 像素总高 */
  function person(c, x, yb, h, o) {
    const pl = o.pal, u = h / 16, dir = o.dir || 'front';
    const sw = o.step == null ? 0 : Math.sin(o.step * TAU);
    const tw = 4.4 * u, th = 5.6 * u, legH = 6.6 * u, lw = 1.6 * u;
    let yT;
    if (o.sit) yT = yb - th;
    else {
      yT = yb - legH - th;
      if (dir === 'left' || dir === 'right') {
        const a = sw * 1.3 * u, f = dir === 'right' ? 1 : -1;
        R(c, x - lw / 2 - a, yb - legH, lw, legH, shade(pl.P, 0.78));
        R(c, x - lw / 2 - a + (f > 0 ? 0 : -0.5 * u), yb - 0.7 * u, lw + 0.5 * u, 0.7 * u, pl.K);
        R(c, x - lw / 2 + a, yb - legH, lw, legH, pl.P);
        R(c, x - lw / 2 + a + (f > 0 ? 0 : -0.5 * u), yb - 0.7 * u, lw + 0.5 * u, 0.7 * u, pl.K);
      } else {
        const b = 0.7 * u;
        const l1 = sw > 0.3 ? b : 0, l2 = sw < -0.3 ? b : 0;
        R(c, x - 2.0 * u, yb - legH, lw, legH - l1, pl.P); R(c, x - 2.0 * u, yb - 0.7 * u - l1, lw, 0.7 * u, pl.K);
        R(c, x + 0.4 * u, yb - legH, lw, legH - l2, pl.P); R(c, x + 0.4 * u, yb - 0.7 * u - l2, lw, 0.7 * u, pl.K);
      }
    }
    // torso
    R(c, x - tw / 2, yT, tw, th, pl.B);
    if (dir === 'front') { R(c, x - 0.5 * u, yT + 0.5 * u, u, th - 0.8 * u, pl.W); }
    else if (dir === 'back') { R(c, x - tw / 2, yT + 0.9 * u, tw, 0.6 * u, pl.W); }
    else { R(c, x - tw / 2, yT + 0.9 * u, tw, 0.5 * u, pl.W); }
    // arms
    const aw = 1.1 * u;
    if (o.arm === 'write') {
      R(c, x - tw / 2 - aw, yT + 0.3 * u, aw, th * 0.85, shade(pl.B, 0.85));
      R(c, x + tw / 2, yT - 3.6 * u, aw, 4.2 * u, shade(pl.B, 0.85)); R(c, x + tw / 2, yT - 4.3 * u, aw, 0.8 * u, pl.S);
    } else if (o.arm === 'up') {
      R(c, x - tw / 2 - aw, yT - 3.6 * u, aw, 4.2 * u, pl.B); R(c, x - tw / 2 - aw, yT - 4.3 * u, aw, 0.8 * u, pl.S);
      R(c, x + tw / 2, yT - 3.6 * u, aw, 4.2 * u, pl.B); R(c, x + tw / 2, yT - 4.3 * u, aw, 0.8 * u, pl.S);
    } else if (dir === 'front' || dir === 'back') {
      const a2 = o.arm === 'cup' ? -2.2 * u : 0;
      R(c, x - tw / 2 - aw, yT + 0.3 * u, aw, th * 0.85, shade(pl.B, 0.85)); R(c, x - tw / 2 - aw, yT + 0.3 * u + th * 0.85, aw, 0.7 * u, pl.S);
      R(c, x + tw / 2, yT + 0.3 * u + a2, aw, th * 0.85, shade(pl.B, 0.85)); R(c, x + tw / 2, yT + 0.3 * u + th * 0.85 + a2, aw, 0.7 * u, pl.S);
    } else {
      const a = sw * 1.2 * u;
      R(c, x - aw / 2 + a, yT + 0.4 * u, aw, th * 0.8, shade(pl.B, 0.8)); R(c, x - aw / 2 + a, yT + 0.4 * u + th * 0.8, aw, 0.7 * u, pl.S);
    }
    // head
    const hw = 3.4 * u, hh = 3.8 * u, xh = x - hw / 2, yh = yT - hh + 0.3 * u + (o.down ? 0.7 * u : 0);
    R(c, x - 0.6 * u, yT - 0.5 * u, 1.2 * u, 0.7 * u, pl.S);
    if (dir === 'back') {
      R(c, xh, yh, hw, hh, pl.H); R(c, xh + 0.4 * u, yh - 0.35 * u, hw - 0.8 * u, 0.4 * u, pl.H);
      if (o.pony) { R(c, x - 0.5 * u, yh + hh - 0.5 * u, u, 2.4 * u, pl.H); R(c, x - 0.5 * u, yh + hh - 0.5 * u, u, 0.4 * u, '#c8382e'); }
      if (o.long) R(c, xh, yh + hh - 0.5 * u, hw, 2 * u, pl.H);
    } else if (dir === 'front') {
      R(c, xh, yh, hw, hh, pl.S);
      R(c, xh, yh - 0.35 * u, hw, (o.down ? 2.4 : 1.3) * u + 0.35 * u, pl.H);
      R(c, xh - 0.1 * u, yh, 0.6 * u, hh * 0.75, pl.H); R(c, xh + hw - 0.5 * u, yh, 0.6 * u, hh * 0.75, pl.H);
      if (o.long) { R(c, xh - 0.4 * u, yh + u, 0.8 * u, hh + 1.2 * u, pl.H); R(c, xh + hw - 0.4 * u, yh + u, 0.8 * u, hh + 1.2 * u, pl.H); }
      if (!o.down && h > 22) {
        c.fillStyle = '#1a1a1e';
        R(c, x - 1.1 * u, yh + 2.0 * u, Math.max(1, 0.5 * u), Math.max(1, 0.5 * u));
        R(c, x + 0.6 * u, yh + 2.0 * u, Math.max(1, 0.5 * u), Math.max(1, 0.5 * u));
        if (o.glasses) { R(c, x - 1.5 * u, yh + 1.8 * u, 3.2 * u, Math.max(1, 0.3 * u), pl.G || '#1a1a1e'); }
      }
      if (o.pony) R(c, xh - 0.6 * u, yh + 0.8 * u, 0.6 * u, 2.6 * u, pl.H);
    } else {
      const f = dir === 'right';
      R(c, xh, yh, hw, hh, pl.S);
      R(c, xh, yh - 0.35 * u, hw, 1.4 * u, pl.H);
      R(c, f ? xh : xh + hw * 0.45, yh, hw * 0.55, hh * 0.8, pl.H);
      if (h > 22) { c.fillStyle = '#1a1a1e'; R(c, f ? xh + hw * 0.75 : xh + hw * 0.12, yh + 2 * u, Math.max(1, .5 * u), Math.max(1, .5 * u)); }
      if (o.pony) R(c, f ? xh - 0.8 * u : xh + hw, yh + 0.9 * u, 0.8 * u, 2.6 * u, pl.H);
    }
  }

  /* ====================================================== state */
  const P = { loc: 'black', minute: 360, season: 'autumn', weather: 'clear', countdown: 1000, grade: 1, activity: 'free', stress: 20, crowd: 1 };
  let cv = null, ctx = null, host = null, layerEl = null;
  let cur = 'black', pending = null, fadeA = 1, T = 0, flashA = 0, flashC = '#ffffff';
  let worldCv, worldCx, maskCv, maskCx, backCv, backCx, skyCv, skyCx, skyImg, skyKey = '', vigCv;
  let lastLayerW = -1, lastBright = -1, lastOpacity = -1;
  const env = { m: 0, sky0: '#000000', sky1: '#000000', tint: '#ffffff', dark: 0, day: 1, snowC: '#ffffff', rainC: '#a8b8cc', lit: true };

  /* ---------- sky/time-of-day ---------- */
  const SUN = { spring: [352, 1112], summer: [298, 1168], autumn: [372, 1078], winter: [432, 1018] };
  const _keys = {};
  function keysFor(s) {
    if (_keys[s]) return _keys[s];
    const [r, d] = SUN[s] || SUN.autumn;
    return (_keys[s] = [
      [0, '#05080f', '#0c1328', '#27305e'],
      [r - 75, '#060a14', '#0f1730', '#2a3260'],
      [r - 38, '#131939', '#352c58', '#454079'],
      [r - 12, '#28305f', '#94526a', '#7d6592'],
      [r + 14, '#4a66a0', '#e0946a', '#d8a696'],
      [r + 55, '#77a3d0', '#e8cea6', '#f4e4d6'],
      [r + 115, '#80b1dd', '#d2e4ef', '#ffffff'],
      [d - 95, '#80b1dd', '#d2e4ef', '#ffffff'],
      [d - 35, '#6e8fc2', '#efc88e', '#fbe4c4'],
      [d, '#4b508c', '#ec8858', '#e8a284'],
      [d + 22, '#272b5b', '#86486a', '#7a6390'],
      [d + 58, '#0e1434', '#1d2346', '#323a6c'],
      [1440, '#05080f', '#0c1328', '#27305e'],
    ]);
  }
  const WX = { cloudy: ['#8c95a3', 0.55, '#c6cbd4'], rain: ['#646d7c', 0.75, '#9ea6b6'], snow: ['#b9bfca', 0.6, '#d8dce6'], smog: ['#a59877', 0.72, '#cbbb92'] };
  function computeEnv() {
    const m = ((P.minute % 1440) + 1440) % 1440; env.m = m;
    const ks = keysFor(P.season);
    let i = 0; while (i < ks.length - 2 && m > ks[i + 1][0]) i++;
    const a = ks[i], b = ks[i + 1], t = clamp((m - a[0]) / Math.max(1, b[0] - a[0]), 0, 1);
    let s0 = mix(a[1], b[1], t), s1 = mix(a[2], b[2], t), tint = mix(a[3], b[3], t);
    const day0 = 1 - clamp((1 - lum(tint)) / 0.78, 0, 1);
    const w = WX[P.weather];
    if (w) {
      const tgt = mul(w[0], mix('#1c2240', '#ffffff', day0));
      s0 = mix(s0, tgt, w[1]); s1 = mix(s1, tgt, w[1] * 0.9);
      tint = mul(tint, w[2]);
    }
    env.sky0 = s0; env.sky1 = s1; env.tint = tint;
    env.dark = clamp((1 - lum(tint)) / 0.78, 0, 1); env.day = 1 - env.dark;
    env.snowC = mul('#f2f5fa', mix('#7884b0', '#ffffff', env.day));
    env.rainC = mul('#b0c0d4', mix('#58648e', '#ffffff', env.day));
  }
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function renderSky(hz) {
    const key = env.sky0 + env.sky1 + hz; if (key === skyKey) return; skyKey = key;
    const a = h2a(env.sky0), b = h2a(env.sky1), N = 7, d = skyImg.data;
    const bands = [];
    for (let i = 0; i < N; i++) { const t = i / (N - 1); bands.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); }
    for (let y = 0; y < H; y++) {
      const tt = clamp(y / hz, 0, 1) * (N - 1), i0 = Math.min(N - 1, Math.floor(tt)), fr = tt - i0, i1 = Math.min(N - 1, i0 + 1);
      const c0 = bands[i0], c1 = bands[i1];
      for (let x = 0; x < W; x++) {
        const c = fr * 16 > BAYER[(y & 3) * 4 + (x & 3)] ? c1 : c0, o = (y * W + x) * 4;
        d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255;
      }
    }
    skyCx.putImageData(skyImg, 0, 0);
  }
  const STARS = []; { const r = rng(99); for (let i = 0; i < 90; i++) STARS.push([r() * W, r() * 120, r() * TAU, r() < 0.12 ? 2 : 1, 0.6 + r() * 2]); }
  function drawStars(c, maxY) {
    const a0 = (env.dark - 0.4) / 0.6; if (a0 <= 0 || P.weather === 'rain' || P.weather === 'smog' || P.weather === 'snow') return;
    const wf = P.weather === 'cloudy' ? 0.35 : 1;
    c.fillStyle = '#eef2ff';
    for (const s of STARS) {
      if (s[1] > maxY) continue;
      c.globalAlpha = clamp(a0 * wf * (0.55 + 0.45 * Math.sin(T * s[4] + s[2])), 0, 1);
      c.fillRect(s[0] | 0, s[1] | 0, 1, 1);
      if (s[3] === 2) { c.globalAlpha *= 0.45; c.fillRect((s[0] - 1) | 0, s[1] | 0, 3, 1); c.fillRect(s[0] | 0, (s[1] - 1) | 0, 1, 3); }
    }
    c.globalAlpha = 1;
  }
  function drawMoon(c, x, y) {
    if (env.dark < 0.5 || P.weather === 'rain' || P.weather === 'smog' || P.weather === 'snow') return;
    const a = (env.dark - 0.5) * 2 * (P.weather === 'cloudy' ? 0.4 : 1);
    c.globalAlpha = a;
    ell(c, x, y, 5, 5, '#ece6cc'); c.fillStyle = '#d6ceb0'; R(c, x - 2, y - 1, 2, 2); R(c, x + 1, y + 2, 1, 1);
    c.globalAlpha = 1;
    glow(c, x, y, 22, '#8a96c8', 0.18 * a);
  }
  // birds at dawn
  const BIRDS = [{ a: 0 }, { a: 0 }, { a: 0 }];
  function birds(c, dt) {
    if (env.dark > 0.2 && env.dark < 0.8 && Math.random() < dt * 0.08) {
      for (const b of BIRDS) if (!b.a) { b.a = 1; b.x = -6; b.y = 14 + Math.random() * 40; b.v = 14 + Math.random() * 10; b.p = Math.random() * 6; break; }
    }
    c.fillStyle = mix('#1c1f2c', env.sky0, 0.25);
    for (const b of BIRDS) {
      if (!b.a) continue; b.x += b.v * dt; if (b.x > W + 6) { b.a = 0; continue; }
      const up = Math.sin(T * 9 + b.p) > 0, y = b.y + Math.sin(T * 1.3 + b.p) * 2;
      px(c, b.x, y); if (up) { px(c, b.x - 1, y - 1); px(c, b.x + 1, y - 1); } else { px(c, b.x - 1, y); px(c, b.x + 1, y); px(c, b.x - 2, y + 1); px(c, b.x + 2, y + 1); }
    }
  }

  /* ====================================================== particles */
  const PN = 700, PS = [];
  for (let i = 0; i < PN; i++) PS.push({ a: 0, k: 0, x: 0, y: 0, vx: 0, vy: 0, l: 0, m: 1, yb: H, ph: 0, ly: 0 });
  let pIdx = 0;
  const SNOW = 1, RAIN = 2, SPL = 3, LEAF = 4, STEAM = 5, FLY = 6, DUST = 7, ZZZ = 8, DRIP = 9, BREATH = 10, MOTH = 11;
  function emit(k, x, y, vx, vy, life, yb, ly) {
    for (let n = 0; n < PN; n++) {
      pIdx = (pIdx + 1) % PN; const p = PS[pIdx];
      if (!p.a) { p.a = 1; p.k = k; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.l = life; p.m = life; p.yb = yb == null ? H + 4 : yb; p.ph = Math.random() * TAU; p.ly = ly || 0; return p; }
    }
    return null;
  }
  function clearParticles() { for (const p of PS) p.a = 0; }
  let wAcc = 0, lAcc = 0;
  function weatherSpawn(dt, sc) {
    let area = sc.outdoor || sc.weatherFront ? [0, -4, W, sc.ground || H] : sc.win;
    if (!area) return;
    const ly = sc.outdoor || sc.weatherFront ? 1 : 0;
    const w = P.weather, A = area[2] / W;
    if (w === 'snow') {
      wAcc += dt * (sc.outdoor ? 70 : 34 + 40 * A);
      while (wAcc > 1) { wAcc--; emit(SNOW, area[0] + Math.random() * area[2], area[1] - 2, -3 + Math.random() * 4, 9 + Math.random() * 13, 30, area[1] + area[3] + (sc.outdoor ? -Math.random() * 60 : 0), ly); }
    } else if (w === 'rain') {
      wAcc += dt * (sc.outdoor ? 190 : 50 + 90 * A);
      while (wAcc > 1) { wAcc--; emit(RAIN, area[0] + Math.random() * (area[2] + 30), area[1] - 4, -38, 230 + Math.random() * 60, 3, area[1] + area[3] - (sc.outdoor ? Math.random() * 80 : 0), ly); }
    }
    if (sc.outdoor) {
      if (P.season === 'autumn' && (w === 'clear' || w === 'cloudy')) {
        lAcc += dt * 0.9; while (lAcc > 1) { lAcc--; emit(LEAF, Math.random() * W, -2, 8 + Math.random() * 8, 10 + Math.random() * 8, 25, H - Math.random() * 90, 1); }
      } else if (P.season === 'summer' && env.dark > 0.55 && w !== 'rain') {
        lAcc += dt * 0.6; while (lAcc > 1) { lAcc--; emit(FLY, Math.random() * W, 120 + Math.random() * 80, 0, 0, 4 + Math.random() * 3, H + 20, 1); }
      }
    }
  }
  function pUpdate(dt, sc) {
    for (const p of PS) {
      if (!p.a) continue;
      p.l -= dt; if (p.l <= 0) { p.a = 0; continue; }
      if (p.k === SNOW) { p.x += (p.vx + Math.sin(T * 1.3 + p.ph) * 6) * dt; p.y += p.vy * dt; }
      else if (p.k === LEAF) { p.x += (p.vx + Math.sin(T * 2 + p.ph) * 12) * dt; p.y += p.vy * dt; }
      else if (p.k === STEAM || p.k === BREATH) { p.x += (p.vx + Math.sin(T * 1.6 + p.ph) * 3) * dt; p.y += p.vy * dt; }
      else if (p.k === FLY) { p.x += Math.sin(T * 0.7 + p.ph) * 9 * dt; p.y += Math.cos(T * 0.9 + p.ph * 1.3) * 5 * dt; }
      else if (p.k === MOTH) { /* vx,vy = orbit centre */ }
      else { p.x += p.vx * dt; p.y += p.vy * dt; }
      if (p.y > p.yb) {
        if (p.k === RAIN && sc.outdoor && Math.random() < 0.6) emit(SPL, p.x, p.yb, 0, 0, 0.2, H + 50, 1);
        p.a = 0;
      }
    }
  }
  function pDraw(c, layer) {
    for (const p of PS) {
      if (!p.a || p.ly !== layer) continue;
      const fa = p.l / p.m;
      switch (p.k) {
        case SNOW: { c.globalAlpha = 0.92; c.fillStyle = env.snowC; const s = p.ph > 5 ? 2 : 1; c.fillRect(p.x | 0, p.y | 0, s, s); break; }
        case RAIN: { c.globalAlpha = 0.5; c.fillStyle = env.rainC; c.fillRect(p.x | 0, p.y | 0, 1, 3); c.fillRect((p.x - 1) | 0, (p.y + 3) | 0, 1, 2); break; }
        case SPL: { c.globalAlpha = 0.65 * fa; c.fillStyle = env.rainC; const d = (1 - fa) * 3; c.fillRect((p.x - d) | 0, (p.y - 1 - d * 0.5) | 0, 1, 1); c.fillRect((p.x + d) | 0, (p.y - 1 - d * 0.5) | 0, 1, 1); break; }
        case LEAF: { c.globalAlpha = 1; c.fillStyle = mul(['#d9a441', '#c8632e', '#a8452a', '#b8913a'][(p.ph * 0.63) | 0], env.tint); if (Math.sin(T * 6 + p.ph) > 0) c.fillRect(p.x | 0, p.y | 0, 2, 1); else c.fillRect(p.x | 0, p.y | 0, 1, 2); break; }
        case STEAM: { c.globalAlpha = 0.2 * fa; c.fillStyle = '#f4f4f0'; const s = (2 + (1 - fa) * 4) | 0; c.fillRect((p.x - s / 2) | 0, p.y | 0, s, s); break; }
        case BREATH: { c.globalAlpha = 0.32 * fa; c.fillStyle = '#eef2f6'; const s = (1 + (1 - fa) * 4) | 0; c.fillRect((p.x - s / 2) | 0, (p.y - s / 2) | 0, s, s); break; }
        case FLY: { c.globalAlpha = clamp(0.5 + 0.5 * Math.sin(T * 3 + p.ph * 3), 0, 1) * Math.min(1, fa * 3); c.fillStyle = '#e6ff9a'; c.fillRect(p.x | 0, p.y | 0, 1, 1); c.globalAlpha *= 0.3; c.fillRect((p.x - 1) | 0, (p.y - 1) | 0, 3, 3); break; }
        case DUST: { c.globalAlpha = 0.4 * Math.min(1, fa * 3, (1 - fa) * 4); c.fillStyle = '#fff1cf'; c.fillRect(p.x | 0, p.y | 0, 1, 1); break; }
        case ZZZ: { c.globalAlpha = 0.75 * fa; c.fillStyle = '#cdd6ff'; const x = p.x | 0, y = p.y | 0; c.fillRect(x, y, 3, 1); c.fillRect(x + 1, y + 1, 1, 1); c.fillRect(x, y + 2, 3, 1); break; }
        case DRIP: { c.globalAlpha = 0.9; c.fillStyle = '#d6ecfa'; c.fillRect(p.x | 0, p.y | 0, 1, 1); break; }
        case MOTH: { c.globalAlpha = 0.85; c.fillStyle = '#f8f0d0'; c.fillRect((p.vx + Math.cos(T * 5 + p.ph) * 6 + Math.sin(T * 11 + p.ph) * 2) | 0, (p.vy + Math.sin(T * 4.3 + p.ph) * 4) | 0, 1, 1); break; }
      }
    }
    c.globalAlpha = 1;
  }
  function spawnSmog(c, fromY, toY) {
    if (P.weather !== 'smog') return;
    const col = mul('#b8a878', mix('#4a4a66', '#ffffff', env.day));
    for (let y = fromY; y < toY; y += 4) { c.globalAlpha = 0.5 * (1 - (y - fromY) / (toY - fromY)) + 0.12; c.fillStyle = col; c.fillRect(0, y, W, 4); }
    c.globalAlpha = 1;
  }

  /* ====================================================== layering */
  function litLayer(lcx, lcv, fn, tint) {
    lcx.globalCompositeOperation = 'source-over'; lcx.globalAlpha = 1;
    lcx.clearRect(0, 0, W, H);
    fn(lcx);
    if (tint && tint !== '#ffffff') {
      maskCx.globalCompositeOperation = 'source-over';
      maskCx.clearRect(0, 0, W, H); maskCx.drawImage(lcv, 0, 0);
      lcx.globalCompositeOperation = 'multiply'; lcx.fillStyle = tint; lcx.fillRect(0, 0, W, H);
      lcx.globalCompositeOperation = 'destination-in'; lcx.drawImage(maskCv, 0, 0);
      lcx.globalCompositeOperation = 'source-over';
    }
  }
  function indoorTint(sc, lit) {
    if (lit) return sc.warm ? mix('#f2cf9e', '#fff1dc', env.day) : mix('#dde4ef', '#fbf6ec', env.day);
    return mix(mul(env.tint, '#7884ac'), mul(env.tint, '#f2ede4'), env.day);
  }
  const isSleep = a => a === 'sleep' || a === 'night_study' || a === 'nap';

  /* ====================================================== SCENES */
  const SC = {};

  /* ---------------------------------------------- GATE 校门（标题） */
  SC.gate = {
    outdoor: true, hz: 150, ground: 178, moon: [318, 28],
    init() {
      const r = rng(31); this.wins = [];
      const blds = [[14, 100, 110, 44, 6], [132, 84, 124, 60, 8], [262, 104, 108, 40, 5]];
      for (const b of blds) for (let y = b[1] + 5; y < b[1] + b[3] - 6; y += 7) for (let x = b[0] + 4; x < b[0] + b[2] - 5; x += 7) this.wins.push([x, y, r() * 34, r() < 0.15]);
      this.trees = []; for (let i = 0; i < 34; i++) this.trees.push([i * 12 + r() * 8 - 4, 128 + r() * 6, 5 + r() * 4]);
    },
    base(c) {
      const sn = P.weather === 'snow';
      const bc = '#5e6a7a', bd = '#4a5564', wn = '#39424f';
      R(c, 14, 100, 110, 44, bc); R(c, 14, 98, 110, 2, bd);
      R(c, 132, 84, 124, 60, '#66717f'); R(c, 132, 82, 124, 2, bd);
      R(c, 176, 66, 36, 18, '#66717f'); R(c, 172, 63, 44, 3, bd); R(c, 192, 52, 1, 11, '#3a3f48');
      R(c, 262, 104, 108, 40, bc); R(c, 262, 102, 108, 2, bd);
      c.fillStyle = wn; for (const w of this.wins) R(c, w[0], w[1], 4, 3);
      ell(c, 194, 74, 5, 5, '#3a3f48'); ell(c, 194, 74, 4, 4, '#cfcabe');
      if (sn) { c.fillStyle = '#e6eaf0'; R(c, 14, 97, 110, 1); R(c, 132, 81, 124, 1); R(c, 172, 62, 44, 1); R(c, 262, 101, 108, 1); }
      const tc = P.season === 'winter' ? '#4a4440' : P.season === 'autumn' ? '#5b5236' : '#33503f';
      for (const t of this.trees) {
        if (P.season === 'winter') { line(c, t[0], t[1] + 10, t[0], t[1] - t[2], tc); line(c, t[0], t[1] - 2, t[0] - 4, t[1] - t[2] + 1, tc); line(c, t[0], t[1] - 3, t[0] + 4, t[1] - t[2] + 2, tc); }
        else { ell(c, t[0], t[1], t[2] + 1, t[2], tc); ell(c, t[0] - 1, t[1] - 2, t[2] - 2, t[2] - 2, shade(tc, 1.12)); }
      }
      // 围墙 + 铁栅
      R(c, 0, 142, 112, 24, '#8b8578'); R(c, 0, 140, 112, 2, '#a49e90'); R(c, 272, 142, 112, 24, '#8b8578'); R(c, 272, 140, 112, 2, '#a49e90');
      c.fillStyle = '#2e3238'; for (let x = 0; x < W; x += 4) { if (x > 108 && x < 274) continue; R(c, x, 128, 1, 12); } R(c, 0, 129, 112, 1); R(c, 272, 129, 112, 1);
      for (let x = 6; x < 110; x += 22) R(c, x, 146, 14, 14, '#7d776a');
      for (let x = 280; x < W; x += 22) R(c, x, 146, 14, 14, '#7d776a');
      // 门柱
      for (const q of [112, 252]) { R(c, q, 70, 22, 96, '#c7c0b0'); R(c, q + 18, 70, 4, 96, '#a59e8f'); R(c, q - 2, 158, 26, 8, '#8f897c'); R(c, q + 3, 90, 2, 60, '#b9b2a2'); }
      // 横梁 + 牌匾
      R(c, 98, 54, 188, 3, '#b7b0a0'); R(c, 100, 57, 184, 16, '#d4cdbd'); R(c, 100, 72, 184, 3, '#a39c8c');
      R(c, 151, 59, 82, 14, '#c9a24a'); R(c, 152, 60, 80, 12, '#2a2420');
      // 伸缩门
      for (let x = 134; x < 250; x += 4) { line(c, x, 151, x + 4, 163, '#8c949e'); line(c, x + 4, 151, x, 163, '#6f7781'); }
      R(c, 134, 149, 116, 2, '#b9c1c9'); R(c, 134, 163, 116, 3, '#5b636d');
      R(c, 236, 140, 12, 10, '#3d434b'); R(c, 237, 141, 10, 2, '#555c66');
      // 门卫室
      R(c, 22, 124, 56, 42, '#cfc8b8'); R(c, 18, 118, 64, 6, '#7a3a30'); R(c, 18, 117, 64, 1, '#93473b');
      R(c, 30, 132, 26, 14, '#2c3440'); R(c, 42, 132, 1, 14, '#9aa0a8'); R(c, 62, 138, 10, 28, '#6e5a48'); R(c, 70, 151, 1, 2, '#c9a24a');
      if (sn) R(c, 18, 116, 64, 1, '#eef1f5');
      // 人行道/马路
      R(c, 0, 166, W, 10, sn ? '#d6dbe2' : '#7d7a72'); c.fillStyle = sn ? '#c6ccd4' : '#6d6a63'; for (let x = 0; x < W; x += 12) R(c, x, 166, 1, 10);
      R(c, 0, 176, W, 3, '#9a968c'); R(c, 0, 179, W, 37, P.weather === 'rain' ? '#2c2e35' : '#34363d');
      c.fillStyle = '#8e7c3c'; for (let x = 4; x < W; x += 26) R(c, x, 199, 13, 1);
      if (P.weather === 'rain') { c.fillStyle = '#4a4e58'; for (let i = 0; i < 18; i++) R(c, (i * 47) % W, 184 + (i * 13) % 28, 10 + (i % 3) * 4, 1); }
      if (sn) { c.fillStyle = '#c8ced8'; for (let i = 0; i < 40; i++) R(c, (i * 37) % W, 180 + (i * 7) % 34, 3, 1); }
      // 路灯
      for (const lx of [88, 294]) { R(c, lx, 98, 2, 68, '#30353d'); R(c, lx, 97, 10, 2, '#30353d'); R(c, lx + 5, 99, 8, 3, '#20242a'); R(c, lx - 1, 164, 4, 2, '#30353d'); }
    },
    draw(c) {
      // 主角 + 行李箱
      const pl = stuPal(0);
      R(c, 202, 178, 9, 15, '#3d5f80'); R(c, 202, 178, 9, 1, '#5a7c9c'); R(c, 205, 172, 1, 6, '#8f969e'); R(c, 208, 172, 1, 6, '#8f969e'); R(c, 205, 171, 4, 1, '#8f969e');
      R(c, 203, 193, 2, 1, '#1a1a1a'); R(c, 208, 193, 2, 1, '#1a1a1a');
      person(c, 190, 196, 36, { dir: 'back', pal: pl });
      R(c, 181, 169, 18, 10, '#3b5b8c'); R(c, 182, 168, 16, 2, '#476aa0'); R(c, 183, 173, 14, 1, '#2c4670'); // 书包
    },
    emit(c) {
      const d = env.dark;
      if (d > 0.25) {
        const lim = T * 1.4 + 6;
        for (const w of this.wins) { if (w[2] > lim && T < 40) continue; if (((w[2] * 7) | 0) % 3 === 0 && T >= 40 && Math.sin(T * 0.05 + w[2]) > 0.6) continue; c.fillStyle = w[3] ? '#cfe3ff' : '#f2c46d'; c.globalAlpha = (0.55 + 0.45 * Math.min(1, (lim - w[2]) / 3)) * Math.min(1, (d - 0.25) * 3); c.fillRect(w[0], w[1], 4, 3); }
        c.globalAlpha = 1;
        c.fillStyle = '#f3c978'; c.globalAlpha = Math.min(1, (d - 0.25) * 3); c.fillRect(31, 133, 11, 12); c.fillRect(43, 133, 12, 12); c.globalAlpha = 1;
        glow(c, 43, 139, 20, '#f2c46d', 0.2 * d);
        ell(c, 194, 74, 4, 4, '#f6f0d8'); glow(c, 194, 74, 10, '#f6f0d8', 0.25 * d); clock(c, 194, 74, 3, env.m, '#f6f0d8', '#f6f0d8');
      }
      if (d > 0.3) {
        const fl = 0.92 + 0.08 * Math.sin(T * 30) * (Math.sin(T * 0.7) > 0.95 ? 1 : 0);
        for (const lx of [88, 294]) {
          c.fillStyle = '#ffe6a8'; c.fillRect(lx + 6, 101, 6, 1);
          glow(c, lx + 9, 102, 26, '#ffd79a', 0.35 * d * fl);
          c.globalCompositeOperation = 'lighter'; c.fillStyle = rgba('#ffcf88', 0.06 * d * fl);
          for (let y = 103; y < 182; y += 1) { const w = (y - 103) * 0.45 + 2; c.fillRect(lx + 9 - w, y, w * 2, 1); }
          c.globalCompositeOperation = 'source-over';
          c.globalCompositeOperation = 'lighter'; ell(c, lx + 9, 182, 26, 4, rgba('#ffcf88', 0.08 * d * fl)); c.globalCompositeOperation = 'source-over';
        }
      }
      if (Math.sin(T * 3) > 0) { c.fillStyle = '#ff3b30'; c.fillRect(239, 144, 1, 1); glow(c, 239, 144, 4, '#ff3b30', 0.5); }
      c.fillStyle = '#5be37a'; c.fillRect(243, 144, 1, 1);
    },
    update(dt) {
      if (P.season !== 'winter' && env.dark > 0.3 && Math.random() < dt * 1.2) { for (const lx of [88, 294]) emit(MOTH, lx + 9, 105, lx + 9, 106, 3 + Math.random() * 4, H, 1); }
      if ((P.season === 'winter' || P.season === 'autumn' || env.m < 420) && Math.random() < dt * 0.6) emit(BREATH, 190, 168, 2, -5, 1.6, 0, 1);
    },
    ov: [{ x: 152, y: 60, w: 80, h: 12, t: '衡 水 中 学', s: 7.2, col: '#e8c36a', ls: '0.15em', sh: '0 0 .4em rgba(232,195,106,.35)', bold: 1 }],
    ovBright() { return 0.7 + 0.3 * env.day; },
  };

  /* ---------------------------------------------- FIELD 操场 */
  const TRK = { cx: 192, cy: 160, rx: 176, ry: 44, irx: 146, iry: 30, icy: 157 };
  SC.field = {
    outdoor: true, hz: 104, ground: 216, moon: [300, 22],
    init() {
      const r = rng(17); this.wins = [];
      for (let fl = 0; fl < 5; fl++) for (let x = 66; x < 326; x += 9) this.wins.push([x, 60 + fl * 8, r() < 0.72, r() < 0.18]);
      for (let fl = 0; fl < 4; fl++) for (let x = 4; x < 54; x += 8) this.wins.push([x, 70 + fl * 8, r() < 0.5, r() < 0.2]);
      for (let fl = 0; fl < 4; fl++) for (let x = 338; x < 380; x += 8) this.wins.push([x, 66 + fl * 8, r() < 0.5, r() < 0.2]);
      this.R = []; for (let i = 0; i < 260; i++) this.R.push({ x: 0, y: 1e9, n: '', f: false, pl: null, p: false, flag: false });
      this.ppl = []; for (let i = 0; i < 26 * 9; i++) this.ppl.push([r() < 0.45, (r() * 3) | 0]);
      this.th = 0; this.wand = [[1.0, 0.03, 0], [2.6, 0.025, 1], [4.4, -0.02, 2], [5.5, 0.035, 0]];
    },
    base(c) {
      const sn = P.weather === 'snow', wet = P.weather === 'rain', s = P.season;
      const grass = sn ? '#dfe4ea' : { spring: '#6f9a52', summer: '#5d8f46', autumn: '#8f9a52', winter: '#8d8a62' }[s];
      // 建筑
      R(c, 0, 66, 56, 40, '#a9a396'); R(c, 0, 64, 56, 2, '#8d877a');
      R(c, 334, 60, 50, 46, '#a9a396'); R(c, 334, 58, 50, 2, '#8d877a');
      R(c, 60, 44, 270, 62, '#bab4a7'); R(c, 60, 42, 270, 3, '#8d877a'); R(c, 60, 98, 270, 8, '#a8a295');
      R(c, 186, 34, 18, 9, '#bab4a7'); R(c, 184, 32, 22, 2, '#8d877a');
      c.fillStyle = '#56657a'; for (const w of this.wins) R(c, w[0], w[1], 5, 5);
      c.fillStyle = '#9a9488'; for (let x = 66; x < 326; x += 9) R(c, x, 98, 5, 1);
      R(c, 118, 46, 148, 11, '#8e2a24'); R(c, 119, 47, 146, 9, '#c8382e');
      if (sn) { c.fillStyle = '#eef1f5'; R(c, 60, 41, 270, 2); R(c, 0, 63, 56, 2); R(c, 334, 57, 50, 2); R(c, 184, 31, 22, 1); }
      // 树
      const r = rng(5), tc = s === 'winter' ? '#5b524a' : s === 'autumn' ? '#9a7a34' : '#3e5b3f';
      for (let i = 0; i < 40; i++) {
        const x = i * 10 + r() * 6, y = 100 + r() * 4;
        if (s === 'winter') { line(c, x, y + 8, x, y - 6, tc); line(c, x, y - 1, x - 3, y - 6, tc); line(c, x, y - 2, x + 3, y - 6, tc); }
        else { ell(c, x, y, 6, 5, tc); ell(c, x - 1, y - 2, 4, 3, shade(tc, 1.15)); }
      }
      // 地面
      R(c, 0, 106, W, H - 106, shade(grass, 0.82));
      c.fillStyle = '#4e6b5a'; R(c, 0, 106, W, 1); for (let x = 0; x < W; x += 6) R(c, x, 103, 1, 4);
      // 跑道
      const trk = sn ? '#d9c9c6' : wet ? '#8a3a30' : '#a5463a';
      ell(c, TRK.cx, TRK.cy, TRK.rx + 3, TRK.ry + 2, '#c9c2b2');
      ell(c, TRK.cx, TRK.cy, TRK.rx, TRK.ry, trk);
      c.fillStyle = sn ? '#efe8e6' : '#e6d8cc';
      for (const f of [0.0, 0.25, 0.5, 0.75, 1.0]) {
        const rx = lerp(TRK.rx - 1, TRK.irx + 1, f), ry = lerp(TRK.ry - 1, TRK.iry + 1, f), cy = lerp(TRK.cy, TRK.icy, f);
        for (let a = 0; a < TAU; a += 0.0045) px(c, TRK.cx + Math.cos(a) * rx, cy + Math.sin(a) * ry);
      }
      ell(c, TRK.cx, TRK.icy, TRK.irx, TRK.iry, grass);
      c.fillStyle = shade(grass, 1.07);
      for (let y = TRK.icy - TRK.iry; y < TRK.icy + TRK.iry; y += 6) { const t = (y + 3 - TRK.icy) / TRK.iry, dx = TRK.irx * Math.sqrt(Math.max(0, 1 - t * t)); R(c, TRK.cx - dx, y, dx * 2, 3); }
      c.fillStyle = sn ? '#ffffff' : '#e8efe0';
      for (let a = 0; a < TAU; a += 0.006) px(c, TRK.cx + Math.cos(a) * 18, TRK.icy + Math.sin(a) * 6);
      R(c, TRK.cx, TRK.icy - TRK.iry + 4, 1, TRK.iry * 2 - 8);
      R(c, 70, TRK.icy - 8, 1, 16); R(c, 68, TRK.icy - 9, 4, 1); R(c, 313, TRK.icy - 8, 1, 16); R(c, 312, TRK.icy - 9, 4, 1);
      if (wet) { c.fillStyle = '#b8c4d0'; for (let i = 0; i < 14; i++) R(c, 30 + (i * 53) % 320, 120 + (i * 17) % 80, 6 + i % 5, 1); }
      // 旗杆、灯塔
      R(c, 28, 22, 2, 86, '#d8d8d8'); R(c, 29, 22, 1, 86, '#9a9a9a'); R(c, 24, 106, 10, 3, '#9a948a'); R(c, 27, 20, 4, 2, '#d8c060');
      for (const lx of [8, 374]) { R(c, lx, 34, 2, 76, '#4a4f58'); R(c, lx - 4, 28, 10, 7, '#3a3f48'); c.fillStyle = '#c8ccd0'; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) R(c, lx - 3 + i * 2, 29 + j * 3, 1, 2); }
    },
    draw(c, dt) {
      // 国旗
      for (let i = 0; i < 16; i++) {
        const yo = Math.round(Math.sin(T * 3.2 - i * 0.55) * (i / 16) * 2);
        c.fillStyle = i % 5 === 4 ? '#b52b23' : '#d63a2c'; c.fillRect(30 + i, 23 + yo, 1, 10);
      }
      c.fillStyle = '#f5d33a'; c.fillRect(32, 25 + Math.round(Math.sin(T * 3.2 - 2 * 0.55) * 0.25), 2, 2); c.fillRect(35, 24, 1, 1); c.fillRect(36, 26, 1, 1); c.fillRect(36, 28, 1, 1); c.fillRect(35, 29, 1, 1);
      const L = this.R; let n = 0;
      if (P.activity === 'run') {
        const nb = clamp(Math.round(8 * (P.crowd == null ? 1 : P.crowd)), 1, 9);
        this.th -= dt * 0.11;
        for (let b = 0; b < nb; b++) {
          const th0 = this.th + b * TAU / nb, frm = Math.floor(T * 6.5 + b * 0.37) & 1;
          let thr = th0 - 0.07;
          for (let rr = -1; rr < 6; rr++) {
            const sp = Math.hypot(161 * Math.sin(thr), 37 * 2.2 * Math.cos(thr));
            thr += (rr === -1 ? 7 : 4.6) / sp;
           for (let cc = 0; cc < 4; cc++) {
            if (rr === -1 && cc !== 1) continue;
            const th = rr === -1 ? th0 - 0.02 : thr, f = (cc - 1.5) / 1.5 * 0.72;
            const rx = 161 + f * 13, ry = 37 + f * 6;
            const o = L[n++]; const si = Math.sin(th), co = Math.cos(th);
            o.x = TRK.cx + rx * co; o.y = TRK.cy - 1.5 + ry * si + (frm ? -1 : 0);
            const id = this.ppl[(b * 26 + (rr + 1) * 4 + cc) % this.ppl.length];
            o.p = id[0]; o.pl = stuPal(id[1]); o.flag = rr === -1;
            if (Math.abs(si) > 0.42) { o.n = frm ? 'run1' : 'run0'; o.f = si < 0; }
            else if (co > 0) { o.n = frm ? 'bw1' : 'bw0'; o.f = false; }
            else { o.n = frm ? 'fw1' : 'fw0'; o.f = false; }
           }
          }
        }
      } else {
        for (const w of this.wand) {
          w[0] += w[1] * dt * 3;
          const si = Math.sin(w[0]), co = Math.cos(w[0]), o = L[n++];
          o.x = TRK.cx + 158 * co; o.y = TRK.cy + 36 * si; o.p = w[2] === 1; o.pl = stuPal(w[2]); o.flag = false;
          const fr = Math.floor(T * 3 + w[2]) & 1, mv = w[1] > 0 ? -1 : 1;
          if (Math.abs(si) > 0.42) { o.n = fr ? 'walk1' : 'walk0'; o.f = si * mv < 0; }
          else { o.n = co * mv < 0 ? (fr ? 'fw1' : 'fw0') : (fr ? 'bw1' : 'bw0'); o.f = false; }
        }
      }
      for (let i = n; i < L.length; i++) L[i].y = 1e9;
      L.sort((a, b) => a.y - b.y);
      for (let i = 0; i < n; i++) {
        const o = L[i];
        spr(c, o.n, o.pl, o.x, o.y, o.f, o.p);
        if (o.flag) { R(c, o.x + 2, o.y - 17, 1, 9, '#c9c2b2'); const wv = Math.sin(T * 8) > 0 ? 0 : 1; R(c, o.x + 3, o.y - 17 + wv, 5, 3, '#d63a2c'); R(c, o.x + 3, o.y - 14 + wv, 4, 1, '#b52b23'); }
      }
    },
    emit(c) {
      const d = env.dark;
      if (d > 0.28) {
        const a = Math.min(1, (d - 0.28) * 3);
        for (const w of this.wins) { if (!w[2]) continue; c.fillStyle = w[3] ? '#d6e6ff' : '#f2c46d'; c.globalAlpha = a * 0.9; c.fillRect(w[0], w[1], 5, 5); }
        c.globalAlpha = 1;
        glow(c, 195, 76, 120, '#f2c46d', 0.05 * a);
      }
      if (d > 0.35) {
        const a = Math.min(1, (d - 0.35) * 2.5);
        for (const lx of [8, 374]) {
          c.fillStyle = '#fffbe8'; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) c.fillRect(lx - 3 + i * 2, 29 + j * 3, 1, 2);
          glow(c, lx + 1, 32, 34, '#fff1c8', 0.4 * a);
          glow(c, lx < 100 ? lx + 70 : lx - 70, 175, 90, '#fff1c8', 0.07 * a);
        }
      }
    },
    ov: [{ x: 119, y: 47, w: 146, h: 9, t: '不苦不累　高三无味　·　不拼不搏　等于白活', s: 5.2, col: '#ffe9b0', ls: '0.05em' }],
    ovBright() { return 0.32 + 0.68 * env.day; },
  };

  /* ---------------------------------------------- CLASSROOM & EXAM 共用房间 */
  const CC = { cx: 192, hz: 70, eye: 1.6, f: 288 };
  const ZF = 9;
  function roomShell(c, opt) {
    const sn = P.weather === 'snow';
    hPlane(c, CC, 3.2, -4, 4, 5.5, ZF, '#c4beb0');
    xPlane(c, CC, -4, 5.5, ZF, 0, 3.2, '#d6cfbc'); xPlane(c, CC, -4, 5.5, ZF, 0, 1.0, '#6f8c78'); xPlane(c, CC, -4, 5.5, ZF, 0.98, 1.02, '#58705f');
    xPlane(c, CC, 4, 5.5, ZF, 0, 3.2, '#cbc3af'); xPlane(c, CC, 4, 5.5, ZF, 0, 1.0, '#66816e'); xPlane(c, CC, 4, 5.5, ZF, 0.98, 1.02, '#52695a');
    fRect(c, CC, -4, 4, 0, 3.2, ZF, '#ddd5c2'); fRect(c, CC, -4, 4, 0, 1.0, ZF, '#6f8c78'); fRect(c, CC, -4, 4, 0.98, 1.02, ZF, '#58705f');
    hPlane(c, CC, 0, -4, 4, 2, ZF, '#9a917f');
    floorLines(c, CC, -4, 4, 0.8, [8.2, 7.4, 6.6, 5.8, 5, 4.2, 3.4], 2.5, ZF, '#8b8271');
    // 墙角线
    xPlane(c, CC, -4, 5.5, ZF, 3.15, 3.2, '#b7b0a2'); xPlane(c, CC, 4, 5.5, ZF, 3.15, 3.2, '#b0a99b');
    // 左墙窗户（挖空）
    for (const wz of [[8.0, 8.8], [6.4, 7.6]]) {
      xPlane(c, CC, -4, wz[0], wz[1], 0.95, 2.6, null);
      xPlane(c, CC, -4, wz[0], wz[0] + 0.06, 0.95, 2.6, '#e9e6dc'); xPlane(c, CC, -4, wz[1] - 0.06, wz[1], 0.95, 2.6, '#e9e6dc');
      xPlane(c, CC, -4, (wz[0] + wz[1]) / 2 - 0.03, (wz[0] + wz[1]) / 2 + 0.03, 0.95, 2.6, '#e9e6dc');
      xPlane(c, CC, -4, wz[0], wz[1], 0.93, 0.99, '#f0ede4'); xPlane(c, CC, -4, wz[0], wz[1], 2.56, 2.62, '#e9e6dc'); xPlane(c, CC, -4, wz[0], wz[1], 2.1, 2.14, '#e9e6dc');
      if (sn) xPlane(c, CC, -4, wz[0], wz[1], 0.99, 1.02, '#ffffff');
      // 窗帘
      xPlane(c, CC, -4, wz[0] - 0.28, wz[0] + 0.02, 0.85, 2.72, '#8ea6b9'); xPlane(c, CC, -4, wz[0] - 0.2, wz[0] - 0.16, 0.85, 2.72, '#7790a4');
      xPlane(c, CC, -4, wz[1] - 0.02, wz[1] + 0.28, 0.85, 2.72, '#8ea6b9'); xPlane(c, CC, -4, wz[1] + 0.12, wz[1] + 0.16, 0.85, 2.72, '#7790a4');
    }
    // 右墙：前门 + 高窗
    xPlane(c, CC, 4, 7.6, 8.6, 0, 2.15, '#6e5236'); xPlane(c, CC, 4, 7.66, 8.54, 0, 2.08, '#8a6a4a');
    xPlane(c, CC, 4, 7.8, 8.4, 1.3, 1.8, '#2d333d'); xPlane(c, CC, 4, 7.72, 7.76, 0.95, 1.05, '#c9a24a');
    xPlane(c, CC, 4, 5.6, 6.9, 2.05, 2.65, '#e9e6dc'); xPlane(c, CC, 4, 5.66, 6.84, 2.1, 2.6, '#3e4a56'); xPlane(c, CC, 4, 6.22, 6.28, 2.1, 2.6, '#e9e6dc');
    // 黑板
    fRect(c, CC, -3.0, 3.0, 0.95, 2.33, 8.99, '#6b5a45');
    fRect(c, CC, -2.9, 2.9, 1.02, 2.25, 8.98, '#2d3b34');
    fRect(c, CC, -3.0, 3.0, 0.93, 1.0, 8.9, '#7d6d58');
    { const r = rng(3); c.fillStyle = '#35453d'; for (let i = 0; i < 110; i++) R(c, 100 + r() * 184, 50 + r() * 38, 1 + (r() * 3 | 0), 1); }
    // 倒计时框
    c.fillStyle = '#cfd0c4'; const bx0 = 243, bx1 = 283, by0 = 51, by1 = 87;
    R(c, bx0, by0, bx1 - bx0, 1); R(c, bx0, by1, bx1 - bx0, 1); R(c, bx0, by0, 1, by1 - by0); R(c, bx1, by0, 1, by1 - by0 + 1);
    R(c, bx0 + 1, by0 + 1, bx1 - bx0 - 1, 2, '#b8483c');
    // 时钟 / 电视 / 喇叭
    if (!opt.exam) {
      fRect(c, CC, 2.92, 3.78, 2.27, 2.88, 8.95, '#1c1c20'); fRect(c, CC, 2.98, 3.72, 2.33, 2.82, 8.94, '#262c33');
      fRect(c, CC, 3.3, 3.4, 2.88, 3.05, 8.96, '#3a3a40');
    }
    fRect(c, CC, -3.85, -3.65, 2.75, 2.95, 8.95, '#d8d2c0'); R(c, 69, 29, 4, 3, '#3a3a40');
  }
  function backdropCampus(c) {
    const s = P.season, sn = P.weather === 'snow';
    R(c, 0, 40, 80, 46, '#a7a295'); R(c, 0, 38, 80, 2, '#8c877a');
    c.fillStyle = '#5c6a7c'; for (let y = 44; y < 84; y += 7) for (let x = 3; x < 78; x += 7) R(c, x, y, 4, 4);
    if (sn) R(c, 0, 37, 80, 2, '#eef1f5');
    const tc = s === 'winter' ? '#5b524a' : s === 'autumn' ? '#a27c38' : '#4c6b48';
    if (s === 'winter') { for (let i = 0; i < 9; i++) { const x = i * 9 + 3; line(c, x, 112, x, 74, tc); line(c, x, 86, x - 4, 76, tc); line(c, x, 90, x + 4, 80, tc); } }
    else { const r = rng(8); for (let i = 0; i < 14; i++) ell(c, r() * 80, 84 + r() * 18, 8, 7, i % 3 ? tc : shade(tc, 1.12)); }
    R(c, 0, 104, 80, 30, shade(tc, 0.7));
  }
  function emitCampusWins(c) {
    if (env.dark < 0.3) return;
    c.fillStyle = '#f2c46d'; c.globalAlpha = Math.min(1, (env.dark - 0.3) * 3);
    for (let y = 44, j = 0; y < 84; y += 7, j++) for (let x = 3, i = 0; x < 78; x += 7, i++) if ((i * 7 + j * 3) % 5 !== 0) c.fillRect(x, y, 4, 4);
    c.globalAlpha = 1;
  }
  function tubes(c, on) {
    for (const z of [8.4, 7.3, 6.3]) for (const X of [-1.9, 0.5]) {
      if (on) { hPlane(c, CC, 3.19, X, X + 1.4, z, z + 0.1, '#f7fbff'); }
      else hPlane(c, CC, 3.19, X, X + 1.4, z, z + 0.1, '#dcdcd4');
    }
    if (on) { for (const z of [8.4, 7.3]) for (const X of [-1.2, 1.2]) glow(c, pX(CC, X, z), pY(CC, 3.2, z) + 2, 28, '#e8f0ff', 0.12); }
  }
  const C_ROWS = [7.3, 6.25, 5.3, 4.4, 3.55, 2.75];
  const C_SEATS = [-2.52, -1.88, -1.07, -0.43, 0.43, 1.07, 1.88, 2.52];
  const C_PAIRS = [-2.2, -0.75, 0.75, 2.2];
  const chalk = { s: [], row: 0, act: null };
  function chalkWrite(dt, sx) {
    let s = chalk.act;
    if (!s) {
      if (chalk.row > 6) { chalk.s.length = 0; chalk.row = 0; }
      const x0 = clamp(sx - 26, 104, 200);
      s = { x: x0, y: 54 + chalk.row * 5, len: Math.min(238 - x0, 14 + Math.random() * 34), p: 0, seed: (Math.random() * 1e6) | 0 };
      chalk.row++; chalk.s.push(s); chalk.act = s;
    }
    s.p += dt * 13; if (s.p >= s.len) { s.p = s.len; chalk.act = null; }
  }
  function chalkDraw(c) {
    c.fillStyle = '#dcdcd0';
    for (const s of chalk.s) for (let i = 0; i < s.p; i++) {
      const hv = hsh(s.seed + i * 13);
      if ((i + (s.seed & 7)) % 7 === 6) continue;
      const j = hv % 6; c.fillRect(s.x + i, s.y + (j === 0 ? -1 : j === 1 ? 1 : 0), 1, 1);
      if (j === 2) c.fillRect(s.x + i, s.y - 1, 1, 1);
    }
  }
  function drawSeated(c, s, act) {
    const pl = stuPal(s.pal), X = s.X, z = s.z;
    let hb = s.up ? 1.06 : 0.97;
    if (act === 'read') hb += Math.sin(T * 6.5 + s.ph) * 0.014;
    if (act === 'nap') hb = 0.84;
    const dk = shade(pl.B, 0.8);
    fRect(c, CC, X - 0.245, X - 0.19, 0.6, 0.93, z + 0.06, dk); fRect(c, CC, X + 0.19, X + 0.245, 0.6, 0.93, z + 0.06, dk);
    fRect(c, CC, X - 0.2, X + 0.2, 0.42, 0.955, z, pl.B); fRect(c, CC, X - 0.165, X + 0.165, 0.955, 0.995, z, pl.B);
    fRect(c, CC, X - 0.2, X - 0.18, 0.42, 0.95, z, dk); fRect(c, CC, X + 0.18, X + 0.2, 0.42, 0.95, z, dk);
    fRect(c, CC, X - 0.006, X + 0.006, 0.45, 0.9, z, shade(pl.B, 0.9));
    fRect(c, CC, X - 0.2, X + 0.2, 0.885, 0.915, z, pl.W); fRect(c, CC, X - 0.06, X + 0.06, 0.975, 1.0, z, pl.W);
    // 椅背
    fRect(c, CC, X - 0.17, X + 0.17, 0.62, 0.74, z - 0.1, '#8a5e38'); fRect(c, CC, X - 0.17, X + 0.17, 0.72, 0.74, z - 0.1, '#a57449');
    fRect(c, CC, X - 0.17, X - 0.14, 0.0, 0.74, z - 0.1, '#6e4a2c'); fRect(c, CC, X + 0.14, X + 0.17, 0.0, 0.74, z - 0.1, '#6e4a2c');
    fRect(c, CC, X - 0.045, X + 0.045, hb - 0.05, hb + 0.02, z, pl.S);
    fRect(c, CC, X - 0.095, X + 0.095, hb + 0.02, hb + 0.2, z, pl.H); fRect(c, CC, X - 0.08, X + 0.08, hb, hb + 0.225, z, pl.H); fRect(c, CC, X - 0.055, X + 0.055, hb + 0.2, hb + 0.24, z, pl.H);
    fRect(c, CC, X - 0.04, X + 0.03, hb + 0.18, hb + 0.205, z, shade(pl.H, 1.35));
    if (s.up) { fRect(c, CC, X - 0.108, X - 0.094, hb + 0.07, hb + 0.13, z, pl.S); fRect(c, CC, X + 0.094, X + 0.108, hb + 0.07, hb + 0.13, z, pl.S); }
    if (s.pony) { fRect(c, CC, X - 0.03, X + 0.03, hb - 0.12, hb + 0.06, z, pl.H); fRect(c, CC, X - 0.032, X + 0.032, hb + 0.03, hb + 0.055, z, '#c8382e'); }
    if (s.str > 0) {
      fRect(c, CC, X - 0.27, X - 0.2, 0.95, 1.44, z, pl.B); fRect(c, CC, X - 0.27, X - 0.2, 1.44, 1.52, z, pl.S);
      fRect(c, CC, X + 0.2, X + 0.27, 0.95, 1.44, z, pl.B); fRect(c, CC, X + 0.2, X + 0.27, 1.44, 1.52, z, pl.S);
    }
  }
  function drawStack(c, s) {
    const x0 = pX(CC, s.X - 0.25, s.z + 0.55), yb = Math.round(pY(CC, 0.76, s.z + 0.55));
    for (const sp of s.sp) { c.fillStyle = sp[3]; c.fillRect(Math.round(x0) + sp[0], yb - sp[2], sp[1], sp[2]); c.fillStyle = sp[4]; c.fillRect(Math.round(x0) + sp[0], yb - sp[2], sp[1], 1); }
    if (s.flip > 0) { c.fillStyle = '#fbfaf4'; c.fillRect(Math.round(x0) + 3 + (s.flip * 20 | 0) % 6, yb - 2, 2, 1); }
  }
  const tch = { X: -1, tX: 0, mode: 'face', t: 2, ph: 0 };

  SC.classroom = {
    indoor: true, hz: 120, win: [10, 22, 54, 80], moon: [34, 40],
    init() {
      const r = rng(23); this.st = [];
      for (const z of C_ROWS) for (const X of C_SEATS) {
        const k = CC.f / (z + 0.55), wpx = Math.round(0.5 * k), H0 = (0.2 + r() * 0.42) * k, sp = [];
        let x = 0;
        sp.push([0, 1, Math.round(H0 * 1.04), '#3a3f48', '#5a606a']);
        x = 1;
        while (x < wpx - 1) { const w = Math.min(wpx - 1 - x, 1 + ((r() * (k > 60 ? 3 : 2)) | 0)); const hh = Math.max(2, Math.round(H0 * (0.5 + r() * 0.5))); const col = BOOKS[(r() * BOOKS.length) | 0]; sp.push([x, w, hh, col, shade(col, 1.25)]); x += w; }
        sp.push([wpx - 1, 1, Math.round(H0 * 1.04), '#3a3f48', '#5a606a']);
        if (r() < 0.5) { const w = Math.round(wpx * (0.4 + r() * 0.4)), x1 = 1 + ((r() * (wpx - w - 1)) | 0); let top = 0; for (const q of sp) if (q[0] >= x1 && q[0] < x1 + w) top = Math.max(top, q[2]); const col = BOOKS[(r() * BOOKS.length) | 0]; sp.push([x1, w, top + 2, col, shade(col, 1.2)]); }
        this.st.push({ X, z, sp, pony: r() < 0.45, pal: (r() * 3) | 0, up: true, t: r() * 4, ph: r() * TAU, away: r(), str: 0, flip: 0 });
      }
      this.egg = 0; this.eggT = 0; this.walk = [[-1.47, 6.2, 1, 0], [1.47, 4.4, -1, 1], [0, 5.6, 1, 2]];
    },
    base(c) { roomShell(c, {}); this.deco(c); },
    deco(c) {
      // 国旗 + 标语牌
      fRect(c, CC, -0.26, 0.26, 2.42, 2.8, 8.97, '#d63a2c'); c.fillStyle = '#f5d33a'; const fx = pX(CC, -0.2, 8.97), fy = pY(CC, 2.74, 8.97); R(c, fx, fy, 2, 2); R(c, fx + 3, fy - 1, 1, 1); R(c, fx + 4, fy + 1, 1, 1); R(c, fx + 3, fy + 3, 1, 1);
      fRect(c, CC, -2.32, -0.48, 2.38, 2.8, 8.97, '#c9a24a'); fRect(c, CC, -2.29, -0.51, 2.41, 2.77, 8.96, '#a8302a');
      fRect(c, CC, 0.48, 2.32, 2.38, 2.8, 8.97, '#c9a24a'); fRect(c, CC, 0.51, 2.29, 2.41, 2.77, 8.96, '#a8302a');
      // 公告栏：成绩排名
      fRect(c, CC, -3.85, -3.08, 1.2, 2.25, 8.97, '#a07a50'); fRect(c, CC, -3.8, -3.13, 1.25, 2.2, 8.96, '#c49a68');
      fRect(c, CC, -3.74, -3.44, 1.55, 2.12, 8.95, '#f4f1e8'); fRect(c, CC, -3.74, -3.44, 2.02, 2.12, 8.94, '#c8382e');
      fRect(c, CC, -3.4, -3.17, 1.35, 1.95, 8.95, '#f4f1e8');
      c.fillStyle = '#9a9a96'; for (let i = 0; i < 9; i++) R(c, 74, 61 + i * 2, 8, 1);
    },
    backdrop: backdropCampus, emitBack: emitCampusWins,
    update(dt) {
      const a = P.activity;
      for (const s of this.st) {
        s.t -= dt;
        if (s.t <= 0) {
          const pu = a === 'class' ? 0.68 : a === 'news' ? 0.96 : a === 'read' ? 0.55 : a === 'break' ? 0.8 : 0.12;
          s.up = Math.random() < pu; s.t = 1.5 + Math.random() * 5;
          if (Math.random() < 0.012) s.str = 1.2;
          if (Math.random() < 0.05 && !s.up) s.flip = 0.3;
        }
        if (s.str > 0) s.str -= dt; if (s.flip > 0) s.flip -= dt;
      }
      if (a === 'class') {
        tch.t -= dt;
        if (tch.mode === 'walk') {
          const d = tch.tX - tch.X, sp = 0.75 * dt;
          if (Math.abs(d) <= sp) { tch.X = tch.tX; tch.mode = Math.random() < 0.62 ? 'write' : 'face'; tch.t = 2.5 + Math.random() * 4; }
          else { tch.X += Math.sign(d) * sp; tch.ph += dt * 1.7; }
        } else if (tch.t <= 0) { tch.mode = 'walk'; tch.tX = -2.3 + Math.random() * 3.7; }
        if (tch.mode === 'write') chalkWrite(dt, pX(CC, tch.X, 8.55) + 8);
      }
      if (a === 'class' || a === 'selfstudy' || a === 'news' || a === 'read') {
        if (this.egg <= 0 && Math.random() < dt * 0.012) this.egg = 3;
      }
      if (this.egg > 0) this.egg -= dt;
      if (a === 'break') for (const w of this.walk) { w[1] += w[2] * dt * 0.8; if (w[1] > 7.0) w[2] = -1; if (w[1] < 3.6) w[2] = 1; }
      // 光柱里的浮尘
      if (env.day > 0.6 && P.weather === 'clear' && Math.random() < dt * 3) emit(DUST, 6 + Math.random() * 90, 60 + Math.random() * 90, 1 + Math.random() * 2, -1 + Math.random() * 2, 5, H, 1);
    },
    draw(c) {
      const a = P.activity;
      chalkDraw(c);
      // 时钟指针
      const cx0 = pX(CC, -3.75, 8.95), cy0 = pY(CC, 2.85, 8.95);
      clock(c, cx0, cy0, 3, env.m, '#efede4', '#3a3a40');
      // 门窗彩蛋：班主任半张脸
      if (this.egg > 0) {
        const k = CC.f / 8.1, x0 = Math.round(pX(CC, 4, 8.4)), x1 = Math.round(pX(CC, 4, 7.8)), y0 = Math.round(pY(CC, 1.8, 8.1));
        const sl = Math.min(1, (3 - this.egg) * 3, this.egg * 3);
        const fx = x0 + Math.round((1 - sl) * 8);
        c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, Math.round(0.5 * k)); c.clip();
        R(c, fx, y0 + 3, 8, 12, '#d9a882'); R(c, fx, y0 + 1, 8, 4, '#26262c'); R(c, fx + 1, y0 + 7, 6, 1, '#16161a'); R(c, fx + 2, y0 + 7, 1, 2, '#16161a'); R(c, fx + 5, y0 + 7, 1, 2, '#16161a');
        c.restore();
      }
      // 老师
      const tk = CC.f / 8.55, tx = pX(CC, tch.X, 8.55), ty = pY(CC, 0, 8.55);
      if (a === 'class') {
        const dir = tch.mode === 'walk' ? (tch.tX > tch.X ? 'right' : 'left') : tch.mode === 'write' ? 'back' : 'front';
        person(c, tx, ty, 1.72 * tk, { dir, pal: PAL.tM, step: tch.mode === 'walk' ? tch.ph : null, arm: tch.mode === 'write' ? 'write' : null, glasses: true });
      } else if (a === 'selfstudy' || a === 'read') {
        person(c, pX(CC, 0.1, 8.75), pY(CC, 1.05, 8.75), 0.95 * tk, { dir: 'front', pal: PAL.tM, sit: true, glasses: true, down: Math.sin(T * 0.3) > -0.6 });
      }
      // 讲台
      fRect(c, CC, -0.75, 0.75, 0, 1.02, 8.15, '#8a5a36'); fRect(c, CC, -0.75, 0.75, 0.96, 1.02, 8.15, '#a8744a');
      hPlane(c, CC, 1.02, -0.75, 0.75, 8.15, 8.7, '#b5814f'); fRect(c, CC, -0.6, 0.6, 0.15, 0.85, 8.14, '#7a4e2e');
      hPlane(c, CC, 1.03, -0.4, 0.1, 8.3, 8.6, '#f2f0e6'); hPlane(c, CC, 1.03, 0.25, 0.45, 8.35, 8.55, '#c8382e');
      // 学生
      let i = 0;
      for (let r = 0; r < C_ROWS.length; r++) {
        const z = C_ROWS[r];
        for (const pc of C_PAIRS) { hPlane(c, CC, 0.76, pc - 0.62, pc + 0.62, z + 0.12, z + 0.6, '#c29a6a'); fRect(c, CC, pc - 0.62, pc + 0.62, 0.71, 0.76, z + 0.12, '#8d6642'); }
        for (let j = 0; j < C_SEATS.length; j++) drawStack(c, this.st[i + j]);
        for (let j = 0; j < C_SEATS.length; j++) {
          const s = this.st[i + j];
          if (a === 'break' && s.away < 0.35) { fRect(c, CC, s.X - 0.18, s.X + 0.18, 0.45, 0.88, s.z - 0.05, '#7b5434'); fRect(c, CC, s.X - 0.18, s.X + 0.18, 0.8, 0.88, s.z - 0.05, '#93683f'); continue; }
          drawSeated(c, s, a);
        }
        if (a === 'break') for (const w of this.walk) { if (w[1] <= z + 0.5 && w[1] > (C_ROWS[r + 1] || 0) + 0.5) { const k = CC.f / w[1]; person(c, pX(CC, w[0], w[1]), pY(CC, 0, w[1]), 1.66 * k, { dir: w[2] > 0 ? 'back' : 'front', pal: stuPal(w[3]), step: T * 1.4 + w[3], pony: w[3] === 1 }); } }
        i += C_SEATS.length;
      }
    },
    emit(c) {
      tubes(c, true);
      const a = P.activity;
      // 电视
      const x0 = Math.round(pX(CC, 2.98, 8.94)), x1 = Math.round(pX(CC, 3.72, 8.94)), y0 = Math.round(pY(CC, 2.82, 8.94)), y1 = Math.round(pY(CC, 2.33, 8.94));
      if (a === 'news') {
        R(c, x0, y0, x1 - x0, y1 - y0, '#2e5aa8'); R(c, x0 + 2, y0 + 3, 7, 1, '#d8e4ff'); R(c, x0 + 3, y0 + 6 + (Math.sin(T * 9) > 0 ? 0 : 1), 4, 5, '#20283a'); R(c, x0 + 4, y0 + 5, 2, 2, '#e2b08a');
        R(c, x0, y1 - 3, x1 - x0, 2, '#c8382e'); R(c, x0 + ((T * 12) % (x1 - x0)), y1 - 3, 4, 1, '#ffe39a');
        glow(c, (x0 + x1) / 2, (y0 + y1) / 2, 26, '#7aa2ff', 0.16 + 0.04 * Math.sin(T * 13));
      }
      // 窗户光斑
      if (env.day > 0.45 && (P.weather === 'clear' || P.weather === 'cloudy')) {
        const al = (env.day - 0.45) * (P.weather === 'clear' ? 0.16 : 0.06);
        c.globalCompositeOperation = 'lighter';
        for (const wz of [[8.0, 8.8], [6.4, 7.6]]) hPlane(c, CC, 0.0, -4, -1.8, wz[0] - 1.9, wz[1] - 1.9, rgba('#ffe1a8', al));
        c.globalCompositeOperation = 'source-over';
      }
    },
    ov: [
      { x: 118, y: 33, w: 58, h: 11, t: '天道酬勤', s: 6.6, col: '#ffe39a', ls: '0.2em', bold: 1 },
      { x: 208, y: 33, w: 58, h: 11, t: '自强不息', s: 6.6, col: '#ffe39a', ls: '0.2em', bold: 1 },
      { x: 244, y: 54, w: 39, h: 7, t: '距 高 考', s: 4.4, col: '#ecebe2', chalk: 1 },
      { x: 244, y: 61, w: 39, h: 17, id: 'cd', fn: () => fmtCD(P.countdown), s: 13, col: '#ffd99a', chalk: 1, bold: 1, mono: 1 },
      { x: 244, y: 78, w: 39, h: 8, t: '天', s: 4.6, col: '#ecebe2', chalk: 1 },
    ],
  };
  function fmtCD(n) { if (n == null || isNaN(n)) return '--'; n = Math.max(0, Math.round(n)); return String(n); }

  SC.exam = {
    indoor: true, hz: 120, win: [10, 22, 54, 80], moon: [34, 40],
    init() {
      const r = rng(41); this.st = [];
      for (const z of [7.3, 6.15, 5.0, 3.9, 2.85]) for (const X of [-2.6, -1.3, 0, 1.3, 2.6]) this.st.push({ X, z, pony: r() < 0.45, pal: (r() * 3) | 0, up: false, t: r() * 6, ph: r() * TAU, away: 1, str: 0, flip: 0 });
      this.pr = { X: -2, z: 8.3, tX: 2, tz: 8.3, ph: 0, wait: 0, leg: 0 };
    },
    base(c) {
      roomShell(c, { exam: true });
      fRect(c, CC, -0.22, 0.22, 2.5, 2.94, 8.97, '#3a3a40'); fRect(c, CC, -0.19, 0.19, 2.53, 2.91, 8.96, '#f2f0e8');
      // 考场门牌
      fRect(c, CC, -3.6, -3.0, 1.6, 2.0, 8.96, '#f4f1e8'); fRect(c, CC, -3.6, -3.0, 1.9, 2.0, 8.95, '#2f5fa8');
    },
    backdrop: backdropCampus, emitBack: emitCampusWins,
    update(dt) {
      for (const s of this.st) { s.t -= dt; if (s.t <= 0) { s.up = Math.random() < 0.07; s.t = s.up ? 1 + Math.random() : 3 + Math.random() * 8; } }
      const p = this.pr;
      if (p.wait > 0) p.wait -= dt;
      else {
        const dx = p.tX - p.X, dz = p.tz - p.z, d = Math.hypot(dx, dz), sp = 0.45 * dt;
        if (d <= sp) {
          p.X = p.tX; p.z = p.tz; p.wait = 2 + Math.random() * 4; p.leg = (p.leg + 1) % 4;
          const route = [[2.1, 8.3], [0.65, 8.3], [0.65, 3.6], [-2.1, 8.3]]; [p.tX, p.tz] = route[p.leg];
          if (p.leg === 3) { p.X = 0.65; p.z = 8.3; }
        } else { p.X += dx / d * sp; p.z += dz / d * sp; p.ph += dt * 1.3; }
      }
      if (env.day > 0.6 && P.weather === 'clear' && Math.random() < dt * 3) emit(DUST, 6 + Math.random() * 100, 50 + Math.random() * 100, 1 + Math.random() * 2, -1 + Math.random() * 2, 6, H, 1);
    },
    draw(c) {
      const k0 = CC.f / 8.96, x = pX(CC, 0, 8.96), y = pY(CC, 2.72, 8.96);
      clock(c, x, y, 5, env.m, '#f2f0e8', '#3a3a40');
      const sa = (Math.floor(T) % 60) / 60 * TAU - Math.PI / 2; line(c, x, y, x + Math.cos(sa) * 5, y + Math.sin(sa) * 5, '#c8382e');
      // 讲台
      fRect(c, CC, -0.75, 0.75, 0, 1.02, 8.15, '#8a5a36'); hPlane(c, CC, 1.02, -0.75, 0.75, 8.15, 8.7, '#b5814f'); hPlane(c, CC, 1.03, -0.5, 0.3, 8.3, 8.6, '#f2f0e6');
      const p = this.pr; let drawn = false;
      const drawP = () => { const k = CC.f / p.z; const mv = p.wait <= 0; const dx = p.tX - p.X, dz = p.tz - p.z; const dir = !mv ? 'front' : Math.abs(dx) > Math.abs(dz) ? (dx > 0 ? 'right' : 'left') : (dz > 0 ? 'back' : 'front'); person(c, pX(CC, p.X, p.z), pY(CC, 0, p.z), 1.7 * k, { dir, pal: PAL.tF, step: mv ? p.ph : null, long: true }); drawn = true; };
      let i = 0;
      const rows = [7.3, 6.15, 5.0, 3.9, 2.85];
      for (const z of rows) {
        if (!drawn && p.z > z + 0.3) drawP();
        for (let j = 0; j < 5; j++) {
          const s = this.st[i + j];
          hPlane(c, CC, 0.76, s.X - 0.32, s.X + 0.32, z + 0.12, z + 0.56, '#c29a6a'); fRect(c, CC, s.X - 0.32, s.X + 0.32, 0.71, 0.76, z + 0.12, '#8d6642');
          hPlane(c, CC, 0.765, s.X - 0.2, s.X + 0.14, z + 0.2, z + 0.48, '#f4f2ea');
          fRect(c, CC, s.X + 0.16, s.X + 0.28, 0.72, 0.75, z + 0.11, '#f2f2ee');
        }
        for (let j = 0; j < 5; j++) drawSeated(c, this.st[i + j], 'exam');
        i += 5;
      }
      if (!drawn) drawP();
    },
    emit(c) {
      tubes(c, true);
      if (env.day > 0.45 && (P.weather === 'clear' || P.weather === 'cloudy')) {
        const al = (env.day - 0.45) * (P.weather === 'clear' ? 0.16 : 0.06);
        c.globalCompositeOperation = 'lighter';
        for (const wz of [[8.0, 8.8], [6.4, 7.6]]) hPlane(c, CC, 0.0, -4, -1.8, wz[0] - 1.9, wz[1] - 1.9, rgba('#ffe1a8', al));
        c.globalCompositeOperation = 'source-over';
      }
    },
    ov: [
      { x: 104, y: 56, w: 130, h: 14, t: '诚信考试', s: 10, col: '#ecebe2', chalk: 1, ls: '0.3em' },
      { x: 104, y: 72, w: 130, h: 8, t: '沉着冷静　细心答题', s: 4.6, col: '#d8d8cc', chalk: 1, ls: '0.1em' },
      { x: 244, y: 54, w: 39, h: 7, t: '距 高 考', s: 4.4, col: '#ecebe2', chalk: 1 },
      { x: 244, y: 61, w: 39, h: 17, id: 'cd', fn: () => fmtCD(P.countdown), s: 13, col: '#ffd99a', chalk: 1, bold: 1, mono: 1 },
      { x: 244, y: 78, w: 39, h: 8, t: '天', s: 4.6, col: '#ecebe2', chalk: 1 },
      { x: 76, y: 58, w: 19, h: 3, t: '考场', s: 2.6, col: '#ffffff' },
      { x: 76, y: 61, w: 19, h: 8, id: 'room', fn: () => '第' + String(7 + (P.grade || 1)).padStart(2, '0') + '考场', s: 2.9, col: '#2a2a30' },
    ],
  };

  /* ---------------------------------------------- DORM 宿舍 */
  const CD = { cx: 192, hz: 96, eye: 1.5, f: 220 };
  function bunk(c, sg, z0, z1, a, idx, sleepers, mine) {
    const Xi = 0.9 * sg, Xo = 1.8 * sg, A = Math.min(Xi, Xo), B = Math.max(Xi, Xo);
    const Xb0 = sg > 0 ? 1.1 : -1.6, Xb1 = sg > 0 ? 1.6 : -1.1;
    const metal = '#5f6873', metalL = '#7c8794';
    // 床下：脸盆、鞋
    fRect(c, CD, sg > 0 ? 1.0 : -1.42, sg > 0 ? 1.42 : -1.0, 0, 0.12, z0 + 0.6, idx % 2 ? '#c84a4a' : '#3f78b0');
    hPlane(c, CD, 0.12, sg > 0 ? 1.0 : -1.42, sg > 0 ? 1.42 : -1.0, z0 + 0.6, z0 + 0.95, idx % 2 ? '#a83a3a' : '#2f5f90');
    fRect(c, CD, sg > 0 ? 0.92 : -1.12, sg > 0 ? 1.12 : -0.92, 0, 0.06, z0 + 0.25, '#2a2a30'); fRect(c, CD, sg > 0 ? 1.15 : -1.35, sg > 0 ? 1.35 : -1.15, 0, 0.06, z0 + 0.25, '#e8e8e8');
    // 下铺
    xPlane(c, CD, Xi, z0, z1, 0.32, 0.42, metal);
    hPlane(c, CD, 0.47, A, B, z0, z1, '#e7e3d8');
    xPlane(c, CD, Xi, z0, z1, 0.42, 0.47, '#d9d4c6');
    c.fillStyle = '#9bb2c8'; for (let zz = z0 + 0.25; zz < z1; zz += 0.5) hPlane(c, CD, 0.471, A, B, zz, zz + 0.04, '#9bb2c8');
    const sl = sleepers && (idx !== 99);
    if (sl) {
      const br = Math.sin(T * 1.5 + idx) * 0.012;
      hPlane(c, CD, 0.6, A + 0.08, B - 0.08, z0 + 0.12, z1 - 0.15, mine ? '#d8cfa8' : '#cfd9e4');
      xPlane(c, CD, sg > 0 ? A + 0.08 : B - 0.08, z0 + 0.12, z1 - 0.15, 0.47, 0.6, mine ? '#b8ad84' : '#aab8c8');
      hPlane(c, CD, 0.64 + br, (A + B) / 2 - 0.22, (A + B) / 2 + 0.22, z0 + 0.5, z1 - 0.55, mine ? '#e4dbb4' : '#dbe4ee');
      hPlane(c, CD, 0.6, (A + B) / 2 - 0.2, (A + B) / 2 + 0.2, z1 - 0.32, z1 - 0.08, '#f2efe6');
      hPlane(c, CD, 0.64, (A + B) / 2 - 0.1, (A + B) / 2 + 0.1, z1 - 0.38, z1 - 0.22, HAIR);
    } else {
      // 豆腐块
      fRect(c, CD, Xb0, Xb1, 0.47, 0.7, z1 - 0.45, '#f3f1ea'); fRect(c, CD, Xb0, Xb1, 0.58, 0.6, z1 - 0.45, '#9bb2c8');
      xPlane(c, CD, sg > 0 ? Xb0 : Xb1, z1 - 0.45, z1 - 0.05, 0.47, 0.7, '#d8d4c8');
      hPlane(c, CD, 0.7, Xb0, Xb1, z1 - 0.45, z1 - 0.05, '#fbfaf6');
    }
    // 床柱
    fRect(c, CD, Xi - 0.03, Xi + 0.03, 0, 1.98, z1, metal);
    // 梯子
    for (const lz of [z0 + 0.12, z0 + 0.42]) xPlane(c, CD, Xi, lz, lz + 0.04, 0.47, 1.62, metalL);
    for (let hh = 0.75; hh < 1.6; hh += 0.28) xPlane(c, CD, Xi, z0 + 0.12, z0 + 0.46, hh, hh + 0.035, metalL);
    // 上铺
    xPlane(c, CD, Xi, z0, z1, 1.42, 1.5, metal);
    xPlane(c, CD, Xi, z0, z1, 1.5, 1.6, '#d9d4c6');
    if (sl) {
      const br = Math.sin(T * 1.3 + idx * 2) * 0.012;
      xPlane(c, CD, Xi, z0 + 0.15, z1 - 0.1, 1.6, 1.68 + br, '#cfd9e4');
      xPlane(c, CD, Xi, z0 + 0.6, z1 - 0.6, 1.68, 1.73 + br, '#dbe4ee');
    } else {
      fRect(c, CD, Xb0, Xb1, 1.6, 1.82, z1 - 0.45, '#f3f1ea'); fRect(c, CD, Xb0, Xb1, 1.7, 1.72, z1 - 0.45, '#9bb2c8');
      xPlane(c, CD, sg > 0 ? Xb0 : Xb1, z1 - 0.45, z1 - 0.05, 1.6, 1.82, '#d8d4c8');
    }
    xPlane(c, CD, Xi, z0 + 0.7, z1, 1.84, 1.9, metal);
    for (const gz of [z0 + 0.7, (z0 + z1) / 2 + 0.3]) xPlane(c, CD, Xi, gz, gz + 0.04, 1.5, 1.9, metal);
    fRect(c, CD, Xi - 0.03, Xi + 0.03, 0, 1.98, z0, metalL);
    // 床尾框
    fRect(c, CD, A, B, 0.78, 0.82, z0, metal); fRect(c, CD, A, B, 1.92, 1.96, z0, metal); fRect(c, CD, A, B, 0.32, 0.4, z0, metal);
  }
  SC.dorm = {
    indoor: true, hz: 120, win: [158, 72, 68, 48], moon: [205, 84],
    init() { this.fl = -1; this.flT = 0; this.zz = 0; },
    lights() { const a = P.activity; if (isSleep(a)) return false; if (a === 'wake') return true; return env.dark > 0.22; },
    tint() { const a = P.activity; if (a === 'nap') return mix(mul(env.tint, '#e6dfd2'), '#2c3050', 0.5); return null; },
    base(c) {
      hPlane(c, CD, 3.0, -1.8, 1.8, 0.8, 5, '#c8c2b4');
      xPlane(c, CD, -1.8, 0.8, 5, 0, 3, '#d4ccb9'); xPlane(c, CD, -1.8, 0.8, 5, 0, 1.0, '#7d93a0');
      xPlane(c, CD, 1.8, 0.8, 5, 0, 3, '#cbc3b0'); xPlane(c, CD, 1.8, 0.8, 5, 0, 1.0, '#738996');
      hPlane(c, CD, 0, -1.8, 1.8, 0.8, 5, '#a59d8c');
      floorLines(c, CD, -1.8, 1.8, 0.6, [4.4, 3.8, 3.2, 2.6, 2.0], 1.0, 5, '#958d7c');
      fRect(c, CD, -1.8, 1.8, 0, 3, 5, '#dad2bf'); fRect(c, CD, -1.8, 1.8, 0, 1.0, 5, '#7d93a0');
      fRect(c, CD, -0.75, 0.75, 1.05, 2.45, 4.99, null);
      fRect(c, CD, -0.78, 0.78, 1.02, 1.07, 4.98, '#ecebe6'); fRect(c, CD, -0.78, 0.78, 2.43, 2.48, 4.98, '#ecebe6');
      fRect(c, CD, -0.78, -0.73, 1.02, 2.48, 4.98, '#ecebe6'); fRect(c, CD, 0.73, 0.78, 1.02, 2.48, 4.98, '#ecebe6');
      fRect(c, CD, -0.025, 0.025, 1.05, 2.45, 4.98, '#ecebe6'); fRect(c, CD, -0.75, 0.75, 2.0, 2.04, 4.98, '#ecebe6');
      c.fillStyle = '#6a7078'; for (let X = -0.66; X < 0.75; X += 0.15) fRect(c, CD, X, X + 0.02, 1.05, 2.45, 4.97, '#5c636c');
      if (P.weather === 'snow') fRect(c, CD, -0.75, 0.75, 1.05, 1.08, 4.97, '#ffffff');
      // 窗帘（拉开）
      fRect(c, CD, -1.05, -0.74, 0.95, 2.6, 4.96, '#7f9db5'); fRect(c, CD, -0.95, -0.92, 0.95, 2.6, 4.955, '#6a879e');
      fRect(c, CD, 0.74, 1.05, 0.95, 2.6, 4.96, '#7f9db5'); fRect(c, CD, 0.88, 0.91, 0.95, 2.6, 4.955, '#6a879e');
      // 窗下桌：暖壶、杯子
      fRect(c, CD, -0.8, 0.8, 0, 0.75, 4.7, '#9a7350'); hPlane(c, CD, 0.75, -0.8, 0.8, 4.45, 4.95, '#b48a5e');
      fRect(c, CD, -0.62, -0.5, 0.75, 1.12, 4.7, '#c84a5a'); fRect(c, CD, -0.6, -0.52, 1.12, 1.18, 4.7, '#9aa0a8');
      fRect(c, CD, -0.44, -0.32, 0.75, 1.1, 4.75, '#3f6f9a'); fRect(c, CD, -0.42, -0.34, 1.1, 1.16, 4.75, '#9aa0a8');
      fRect(c, CD, 0.1, 0.22, 0.75, 0.88, 4.65, '#e8e4dc'); fRect(c, CD, 0.3, 0.4, 0.75, 0.86, 4.7, '#e06a4a');
      fRect(c, CD, 0.45, 0.7, 0.75, 0.8, 4.6, '#2f5fa8'); fRect(c, CD, 0.45, 0.7, 0.8, 0.84, 4.6, '#ece6d6');
      // 宿舍公约/便签
      fRect(c, CD, -1.55, -1.05, 1.5, 2.15, 4.99, '#f4f1e8'); fRect(c, CD, -1.55, -1.05, 2.05, 2.15, 4.98, '#c8382e');
      c.fillStyle = '#a8a6a0'; for (let hh = 1.6; hh < 2.0; hh += 0.07) fRect(c, CD, -1.5, -1.12, hh, hh + 0.02, 4.98, '#a8a6a0');
      // 吸顶灯
      hPlane(c, CD, 2.99, -0.45, 0.45, 2.8, 3.0, '#e4e4dc');
    },
    backdrop(c) {
      R(c, 150, 62, 90, 70, '#b3ac9c'); R(c, 150, 60, 90, 2, '#958e80');
      c.fillStyle = '#56606c'; for (let y = 66; y < 126; y += 9) for (let x = 154; x < 238; x += 10) R(c, x, y, 6, 5);
      if (P.weather === 'snow') R(c, 150, 59, 90, 2, '#eef1f5');
      R(c, 212, 92, 1, 40, '#30353d'); R(c, 208, 91, 8, 2, '#30353d');
      const tc = P.season === 'winter' ? '#4a4440' : '#3c5a40';
      if (P.season === 'winter') { line(c, 158, 120, 170, 96, tc); line(c, 164, 108, 176, 104, tc); }
      else { ell(c, 164, 110, 12, 9, tc); ell(c, 168, 106, 8, 6, shade(tc, 1.15)); }
    },
    emitBack(c) {
      if (env.dark < 0.3) return;
      const a = Math.min(1, (env.dark - 0.3) * 3);
      c.fillStyle = '#f2c46d'; c.globalAlpha = a * (P.activity === 'sleep' ? 0.35 : 0.9);
      for (let y = 66, j = 0; y < 126; y += 9, j++) for (let x = 154, i = 0; x < 238; x += 10, i++) if ((i * 5 + j * 3) % 4 === 0) c.fillRect(x, y, 6, 5);
      c.globalAlpha = 1;
      R(c, 210, 93, 4, 1, '#ffe2a0'); glow(c, 212, 94, 18, '#ffcf88', 0.35 * a);
    },
    update(dt) {
      const a = P.activity;
      if (a === 'sleep') { this.flT -= dt; if (this.flT <= 0) { this.fl = Math.random() < 0.35 ? (Math.random() * 3) | 0 : -1; this.flT = 4 + Math.random() * 8; } }
      else this.fl = -1;
      if ((a === 'sleep' || a === 'nap') && Math.random() < dt * 0.5) emit(ZZZ, 60 + Math.random() * 40, 150 + Math.random() * 20, 2, -5, 2.5, 0, 1);
      if ((a === 'sleep' || a === 'nap') && Math.random() < dt * 0.4) emit(ZZZ, 300 + Math.random() * 30, 150 + Math.random() * 20, -2, -5, 2.5, 0, 1);
    },
    draw(c) {
      const a = P.activity, sl = isSleep(a) || a === 'wake';
      if (a === 'nap') { fRect(c, CD, -0.82, 0.82, 0.95, 2.6, 4.9, '#7f9db5'); for (let X = -0.7; X < 0.8; X += 0.22) fRect(c, CD, X, X + 0.03, 0.95, 2.6, 4.89, '#6a879e'); }
      bunk(c, -1, 3.65, 4.98, a, 1, sl, false);
      bunk(c, 1, 3.65, 4.98, a, 2, sl, false);
      bunk(c, -1, 1.85, 3.55, a, 3, sl, false);
      bunk(c, 1, 1.85, 3.55, a, 4, sl, a === 'night_study');
      fRect(c, CD, 0.98, 1.36, 1.6, 1.86, 1.83, '#f2e08a'); fRect(c, CD, 0.98, 1.36, 1.83, 1.86, 1.825, '#e0c860'); fRect(c, CD, 1.15, 1.19, 1.85, 1.88, 1.82, '#c8382e');
      if (a === 'wake') {
        const up = Math.min(1, ((T * 0.8) % 9) / 1.2);
        person(c, pX(CD, -1.35, 2.7), pY(CD, 0.55, 2.7), 0.8 * CD.f / 2.7 * (0.75 + 0.25 * up), { dir: 'front', pal: stuPal(0), sit: true, arm: up > 0.95 && Math.sin(T) > 0.4 ? 'up' : null, down: true });
        person(c, pX(CD, 1.35, 4.3), pY(CD, 0.55, 4.3), 0.8 * CD.f / 4.3, { dir: 'front', pal: stuPal(1), sit: true, pony: false });
        person(c, pX(CD, 0.3, 3.9), pY(CD, 0, 3.9), 1.66 * CD.f / 3.9, { dir: 'back', pal: stuPal(2), step: T * 1.5 });
      } else if (!sl) {
        person(c, pX(CD, 0.3, 4.25), pY(CD, 0, 4.25), 1.68 * CD.f / 4.25, { dir: 'back', pal: stuPal(1) });
        person(c, pX(CD, -1.35, 3.0), pY(CD, 0.5, 3.0), 0.8 * CD.f / 3.0, { dir: 'front', pal: stuPal(2), sit: true, down: true });
      }
    },
    emit(c) {
      const a = P.activity, on = this.lights();
      if (on) { hPlane(c, CD, 2.99, -0.45, 0.45, 2.8, 3.0, '#fbfcff'); glow(c, 192, pY(CD, 3, 2.9) + 4, 60, '#eef4ff', 0.18); }
      if (isSleep(a) && env.dark > 0.5 && a !== 'nap') {
        // 月光
        c.globalCompositeOperation = 'lighter';
        hPlane(c, CD, 0.005, -0.75, 0.75, 3.2, 4.6, rgba('#6a7ab0', 0.10 * (P.weather === 'clear' ? 1 : 0.5)));
        c.globalCompositeOperation = 'source-over';
      }
      if (a === 'nap') {
        c.globalCompositeOperation = 'lighter'; const ex = pX(CD, -0.82, 4.9), ex2 = pX(CD, 0.82, 4.9), y0 = pY(CD, 2.6, 4.9), y1 = pY(CD, 0.95, 4.9);
        c.fillStyle = rgba('#ffe8b0', 0.5); c.fillRect(ex | 0, y0 | 0, 1, (y1 - y0) | 0); c.fillRect(ex2 | 0, y0 | 0, 1, (y1 - y0) | 0); c.fillRect(ex | 0, y1 | 0, (ex2 - ex) | 0, 1);
        c.globalCompositeOperation = 'source-over';
      }
      const lamp = (X, z, h, s) => { const x = pX(CD, X, z), y = pY(CD, h, z); glow(c, x, y, 26 * s, '#ffcf7a', 0.55); glow(c, x, y, 8 * s, '#fff0c0', 0.7); };
      if (a === 'night_study') {
        const f = 0.85 + 0.15 * Math.sin(T * 17) * Math.sin(T * 3.1);
        c.globalCompositeOperation = 'lighter';
        hPlane(c, CD, 0.62, 0.98, 1.72, 2.0, 3.4, rgba('#ffb85a', 0.22 * f)); xPlane(c, CD, 0.98, 2.0, 3.4, 0.47, 0.62, rgba('#ffb85a', 0.3 * f));
        c.globalCompositeOperation = 'source-over';
        lamp(1.35, 2.55, 0.66, f);
      }
      if (a === 'sleep' && this.fl >= 0) { const pos = [[-1.35, 4.3, 1.68], [1.35, 4.3, 0.62], [-1.35, 2.6, 1.68]][this.fl]; lamp(pos[0], pos[1], pos[2], 0.7); }
    },
    ov: [{ x: pX(CD, 0.98, 1.825), y: pY(CD, 1.83, 1.825), w: pX(CD, 1.36, 1.825) - pX(CD, 0.98, 1.825), h: pY(CD, 1.6, 1.825) - pY(CD, 1.83, 1.825), t: '清华<br>等我', s: 7, col: '#3b3122', rot: -4, lh: 1.2 }],
    ovBright() { const a = P.activity; if (isSleep(a)) return a === 'night_study' ? 0.3 : 0.16; return this.lights() ? 0.95 : 0.55 + 0.45 * env.day; },
  };

  /* ---------------------------------------------- CANTEEN 食堂 */
  const CN = { cx: 192, hz: 80, eye: 1.6, f: 200 };
  const CN_WIN = [-4.2, -1.4, 1.4, 4.2];
  SC.canteen = {
    indoor: true, hz: 50, win: [0, 2, W, 30],
    init() {
      const r = rng(55); this.d = [];
      for (const z of [4.7, 3.65, 2.7]) for (let X = -5.2; X <= 5.2; X += 0.62) { if (Math.abs(X) < 0.7) continue; this.d.push({ X, z, far: true, on: r(), pal: (r() * 3) | 0, pony: r() < 0.45, ph: r() * TAU }); this.d.push({ X: X + 0.1, z: z - 0.55, far: false, on: r(), pal: (r() * 3) | 0, pony: r() < 0.45, ph: r() * TAU }); }
      this.food = []; for (let i = 0; i < 4; i++) { const f = []; for (let j = 0; j < 6; j++) f.push(['#4f8a3a', '#c8582e', '#d9b048', '#8a5a34', '#e9e2cf', '#a83a2a'][(r() * 6) | 0]); this.food.push(f); }
      this.walk = []; for (let i = 0; i < 4; i++) this.walk.push({ X: -6 + r() * 12, z: 5.2 + r() * 0.5, v: (r() < 0.5 ? -1 : 1) * (0.6 + r() * 0.5), pal: (r() * 3) | 0, pony: r() < 0.5 });
    },
    base(c) {
      hPlane(c, CN, 3.6, -7, 7, 1.5, 6.5, '#cfcabe');
      fRect(c, CN, -7, 7, 0, 3.6, 6.5, '#ddd6c6'); fRect(c, CN, -7, 7, 0, 1.2, 6.5, '#e8e6e0');
      c.fillStyle = '#d0cdc4'; for (let h = 0.2; h < 1.2; h += 0.2) fRect(c, CN, -7, 7, h, h + 0.02, 6.49, '#d0cdc4');
      for (let X = -7; X < 7; X += 0.3) fRect(c, CN, X, X + 0.02, 0, 1.2, 6.49, '#d0cdc4');
      for (const wx of [[-5.6, -3.6], [-1.0, 1.0], [3.6, 5.6]]) {
        fRect(c, CN, wx[0], wx[1], 2.6, 3.32, 6.49, null);
        fRect(c, CN, wx[0] - 0.04, wx[1] + 0.04, 2.56, 2.6, 6.48, '#ecebe6'); fRect(c, CN, wx[0] - 0.04, wx[1] + 0.04, 3.3, 3.36, 6.48, '#ecebe6');
        for (let X = wx[0]; X <= wx[1] + 0.01; X += 0.5) fRect(c, CN, X - 0.025, X + 0.025, 2.6, 3.32, 6.48, '#ecebe6');
      }
      hPlane(c, CN, 0, -7, 7, 1.0, 6.5, '#b4ad9e');
      floorLines(c, CN, -7, 7, 0.7, [5.8, 5.1, 4.4, 3.7, 3.0, 2.3], 1.2, 6.5, '#a49d8e');
      CN_WIN.forEach((wx, i) => {
        fRect(c, CN, wx - 1.0, wx + 1.0, 0.95, 1.85, 6.49, '#3e454e');
        fRect(c, CN, wx - 1.0, wx + 1.0, 0.95, 1.1, 6.48, '#7c8590');
        for (let j = 0; j < 6; j++) { const X = wx - 0.92 + j * 0.31; fRect(c, CN, X, X + 0.27, 1.0, 1.08, 6.47, '#c0c6cc'); fRect(c, CN, X + 0.02, X + 0.25, 1.04, 1.08, 6.465, this.food[i][j]); }
        fRect(c, CN, wx - 1.08, wx + 1.08, 0.88, 0.96, 6.46, '#b8bec6');
        fRect(c, CN, wx - 0.85, wx + 0.85, 1.95, 2.22, 6.48, '#2f5fa8'); fRect(c, CN, wx - 0.85, wx + 0.85, 1.95, 1.98, 6.47, '#24508e');
      });
      fRect(c, CN, -2.65, 2.65, 2.28, 2.57, 6.48, '#8e2a24'); fRect(c, CN, -2.6, 2.6, 2.3, 2.55, 6.47, '#c8382e');
    },
    backdrop(c) {
      const tc = P.season === 'winter' ? '#5b524a' : P.season === 'autumn' ? '#a27c38' : '#4c6b48';
      const r = rng(12);
      R(c, 0, 40, W, 12, '#a7a295'); c.fillStyle = '#5c6a7c'; for (let x = 3; x < W; x += 9) R(c, x, 43, 4, 3);
      for (let i = 0; i < 40; i++) { const x = r() * W, y = 41 + r() * 5; if (P.season === 'winter') line(c, x, 50, x + 2, y - 6, tc); else ell(c, x, y, 6, 4, tc); }
    },
    update(dt) {
      const busy = P.activity === 'eat' ? 1 : 0.25;
      for (const w of this.walk) { w.X += w.v * dt; if (w.X > 7) { w.X = -7; } if (w.X < -7) { w.X = 7; } }
      if (Math.random() < dt * 6) { const wx = CN_WIN[(Math.random() * 4) | 0]; const x = pX(CN, wx - 0.9 + Math.random() * 1.8, 6.45); emit(STEAM, x, pY(CN, 1.1, 6.45), (Math.random() - 0.5) * 4, -7 - Math.random() * 5, 2.4, 0, 1); }
      this.busy = busy;
    },
    draw(c) {
      const busy = this.busy == null ? 1 : this.busy, cr = (P.crowd == null ? 1 : P.crowd);
      // 打饭师傅（窗口里）
      CN_WIN.forEach((wx, i) => {
        const x0 = Math.round(pX(CN, wx - 1.0, 6.49)), x1 = Math.round(pX(CN, wx + 1.0, 6.49)), y0 = Math.round(pY(CN, 1.85, 6.49)), y1 = Math.round(pY(CN, 1.1, 6.49));
        c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
        const X = wx + Math.sin(T * 0.6 + i * 2) * 0.5, k = CN.f / 6.9;
        person(c, pX(CN, X, 6.9), pY(CN, 0.9, 6.9), 0.95 * k, { dir: 'front', pal: PAL.cook, sit: true, arm: Math.sin(T * 2 + i) > 0.5 ? 'cup' : null });
        c.restore();
      });
      // 排队
      if (busy > 0.5) CN_WIN.forEach((wx, i) => {
        for (let q = 4; q >= 0; q--) { const z = 5.55 + q * 0.18, k = CN.f / z; const sway = Math.sin(T * 0.8 + q + i) * 0.03; person(c, pX(CN, wx + sway + (q % 2 ? 0.08 : -0.06), z), pY(CN, 0, z), 1.66 * k, { dir: 'back', pal: stuPal(i + q), pony: (i + q) % 3 === 0 }); }
      });
      for (const w of this.walk) { if (busy < 0.5 && w.v < 0) continue; const k = CN.f / w.z; const x = pX(CN, w.X, w.z), y = pY(CN, 0, w.z); person(c, x, y, 1.66 * k, { dir: w.v > 0 ? 'right' : 'left', pal: stuPal(w.pal), step: T * 1.6 + w.X, pony: w.pony }); R(c, x + (w.v > 0 ? 2 : -9), y - 0.95 * k, 8, 2, '#c0c6cc'); R(c, x + (w.v > 0 ? 3 : -8), y - 0.95 * k - 1, 6, 1, '#c8582e'); }
      // 餐桌
      let di = 0;
      for (const z of [4.7, 3.65, 2.7]) {
        for (let j = di; j < this.d.length && this.d[j].z === z; j++) { const d = this.d[j]; if (d.on > busy * cr * 0.95 + 0.02) continue; const k = CN.f / d.z; const bob = Math.sin(T * 2.4 + d.ph) > 0.7; person(c, pX(CN, d.X, d.z), pY(CN, 0.78, d.z), 0.84 * k, { dir: 'front', pal: stuPal(d.pal), sit: true, down: bob, pony: d.pony }); }
        for (const side of [-1, 1]) {
          const X0 = side < 0 ? -5.5 : 0.7, X1 = side < 0 ? -0.7 : 5.5;
          hPlane(c, CN, 0.76, X0, X1, z - 0.32, z + 0.32, '#d2d8da'); fRect(c, CN, X0, X1, 0.71, 0.76, z - 0.32, '#98a2a6');
          fRect(c, CN, X0 + 0.1, X0 + 0.14, 0, 0.71, z - 0.3, '#6c767c'); fRect(c, CN, X1 - 0.14, X1 - 0.1, 0, 0.71, z - 0.3, '#6c767c');
        }
        for (let j = di; j < this.d.length && (this.d[j].z === z || this.d[j].z === z - 0.55); j++) { const d = this.d[j]; if (!d.far || d.on > busy * cr * 0.95 + 0.02) continue; hPlane(c, CN, 0.77, d.X - 0.16, d.X + 0.16, d.z - 0.28, d.z - 0.05, '#c0c6cc'); hPlane(c, CN, 0.775, d.X - 0.12, d.X + 0.0, d.z - 0.25, d.z - 0.1, '#c8582e'); hPlane(c, CN, 0.775, d.X + 0.02, d.X + 0.12, d.z - 0.25, d.z - 0.1, '#4f8a3a'); }
        while (di < this.d.length && (this.d[di].z === z || this.d[di].z === z - 0.55)) {
          const d = this.d[di++]; if (d.far || d.on > busy * cr * 0.95 + 0.02) continue;
          const k = CN.f / d.z; const bob = Math.sin(T * 2.4 + d.ph) > 0.6;
          person(c, pX(CN, d.X, d.z), pY(CN, 0.45, d.z), 0.86 * k, { dir: 'back', pal: stuPal(d.pal), sit: true, pony: d.pony, down: bob });
        }
      }
    },
    emit(c) {
      for (const z of [5.6, 4.0, 2.6]) for (const X of [-3.2, 0, 3.2]) { hPlane(c, CN, 3.59, X - 0.6, X + 0.6, z, z + 0.25, '#fbfcff'); }
      for (const X of [-3.2, 0, 3.2]) glow(c, pX(CN, X, 5.6), pY(CN, 3.6, 5.6) + 3, 34, '#eef4ff', 0.1);
    },
    ov: [
      { x: 112, y: 51, w: 160, h: 7.5, t: '光盘行动　·　节约粮食', s: 5.4, col: '#ffe39a', ls: '0.12em', bold: 1 },
    ].concat(CN_WIN.map((wx, i) => { const x0 = pX(CN, wx - 0.85, 6.48), x1 = pX(CN, wx + 0.85, 6.48), y0 = pY(CN, 2.22, 6.48), y1 = pY(CN, 1.95, 6.48); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, t: ['一号窗口', '二号窗口', '面食窗口', '清真窗口'][i], s: 4.4, col: '#f4f6fa', ls: '0.08em' }; })),
  };

  /* ---------------------------------------------- CORRIDOR 走廊 */
  const CR = { cx: 192, hz: 92, eye: 1.6, f: 90 };
  const CR_WIN = [[-6.4, -3.4], [-1.75, -0.35], [0.95, 2.25]];
  const CR_DOOR = [[-3.05, -2.05], [2.45, 3.45]];
  SC.corridor = {
    indoor: true, weatherFront: true, hz: 80,
    init() {
      const r = rng(66); this.w = [];
      for (let i = 0; i < 6; i++) this.w.push({ X: -7 + r() * 14, z: 2.0 + r() * 0.6, v: (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.5), pal: (r() * 3) | 0, pony: r() < 0.45, stop: 0 });
      this.heads = []; for (const wn of CR_WIN) for (let X = wn[0] + 0.2; X < wn[1] - 0.1; X += 0.34) this.heads.push([X, 1.35 + r() * 0.12, r() * TAU]);
    },
    lights() { return env.dark > 0.3; },
    base(c) {
      hPlane(c, CR, 3.1, -9, 9, 1.0, 3, '#bfb9ab');
      fRect(c, CR, -9, 9, 0, 3.1, 3, '#e2dccb'); fRect(c, CR, -9, 9, 0, 1.0, 3, '#6f8c78'); fRect(c, CR, -9, 9, 0.98, 1.02, 3, '#58705f');
      hPlane(c, CR, 0, -9, 9, 1.55, 3, '#a39c8c');
      floorLines(c, CR, -9, 9, 0.9, [2.5, 2.0], 1.6, 3, '#958e7e');
      for (const wn of CR_WIN) {
        fRect(c, CR, wn[0] - 0.05, wn[1] + 0.05, 1.05, 2.35, 2.99, '#ecebe6'); fRect(c, CR, wn[0], wn[1], 1.1, 2.3, 2.985, '#5d6c78');
        for (let X = wn[0] + 0.6; X < wn[1]; X += 0.6) fRect(c, CR, X - 0.02, X + 0.02, 1.1, 2.3, 2.98, '#ecebe6');
        fRect(c, CR, wn[0], wn[1], 1.85, 1.89, 2.98, '#ecebe6');
      }
      for (const d of CR_DOOR) {
        fRect(c, CR, d[0] - 0.05, d[1] + 0.05, 0, 2.15, 2.99, '#6e5236'); fRect(c, CR, d[0], d[1], 0, 2.1, 2.985, '#8a6a4a');
        fRect(c, CR, d[0] + 0.25, d[1] - 0.25, 1.4, 1.9, 2.98, '#5d6c78'); fRect(c, CR, d[1] - 0.18, d[1] - 0.1, 1.0, 1.08, 2.98, '#c9a24a');
        fRect(c, CR, d[0] + 0.15, d[1] - 0.15, 2.2, 2.42, 2.99, '#2f5fa8'); fRect(c, CR, d[0] + 0.17, d[1] - 0.17, 2.22, 2.4, 2.985, '#f6f6f2');
      }
      // 光荣榜
      fRect(c, CR, -0.22, 0.82, 1.15, 2.25, 2.99, '#8e2a24'); fRect(c, CR, -0.18, 0.78, 1.19, 2.05, 2.985, '#f4f1e8'); fRect(c, CR, -0.18, 0.78, 2.05, 2.21, 2.985, '#c8382e');
      for (let i = 0; i < 6; i++) { const X = -0.12 + (i % 3) * 0.3, h = 1.62 + (i < 3 ? 0.18 : -0.22); fRect(c, CR, X, X + 0.2, h, h + 0.24, 2.98, '#9fb3c8'); fRect(c, CR, X + 0.06, X + 0.14, h + 0.08, h + 0.18, 2.975, '#e5b48f'); fRect(c, CR, X + 0.05, X + 0.15, h + 0.16, h + 0.21, 2.97, HAIR); fRect(c, CR, X + 0.03, X + 0.17, h, h + 0.07, 2.975, '#2f5fa8'); fRect(c, CR, X, X + 0.2, h - 0.06, h - 0.03, 2.98, '#c8c4bc'); }
      // WC 门（右端）
      fRect(c, CR, 4.4, 5.5, 0, 2.1, 2.99, '#8aa0a8'); fRect(c, CR, 4.45, 5.45, 0, 2.05, 2.985, '#a8bcc4'); fRect(c, CR, 5.3, 5.36, 0.95, 1.05, 2.98, '#e0e0e0');
      fRect(c, CR, 4.65, 5.25, 2.15, 2.42, 2.99, '#2f5fa8');
      // 消防栓箱
      fRect(c, CR, 3.68, 4.16, 0.55, 1.45, 2.99, '#b8302a'); fRect(c, CR, 3.72, 4.12, 0.6, 1.4, 2.985, '#d6463a'); fRect(c, CR, 3.8, 4.04, 0.9, 1.2, 2.98, '#f0d8d0');
      // 栏杆前景
      fRect(c, CR, -9, 9, 0, 0.14, 1.6, '#9a9488'); fRect(c, CR, -9, 9, 1.06, 1.14, 1.6, '#5d6670'); fRect(c, CR, -9, 9, 1.06, 1.08, 1.6, '#808a96');
      for (let X = -6; X <= 6; X += 0.12) fRect(c, CR, X, X + 0.018, 0.14, 1.06, 1.6, '#4a525c');
      for (let X = -6; X <= 6; X += 1.8) fRect(c, CR, X - 0.04, X + 0.04, 0, 1.14, 1.6, '#3e454e');
      R(c, 0, Math.round(pY(CR, 0, 1.6)), W, 8, '#8a8478'); R(c, 0, Math.round(pY(CR, 0, 1.6)) + 8, W, H, '#3e434c');
    },
    update(dt) {
      for (const w of this.w) { if (w.stop > 0) { w.stop -= dt; continue; } w.X += w.v * dt; if (w.X > 7.5) w.X = -7.5; if (w.X < -7.5) w.X = 7.5; if (Math.random() < dt * 0.04) w.stop = 2 + Math.random() * 3; }
    },
    draw(c) {
      const cr = P.crowd == null ? 1 : P.crowd, busy = P.activity === 'break' || P.activity === 'free' || P.activity === 'eat';
      // WC 排队
      if (busy) for (let q = 0; q < 3; q++) { const X = 4.25 - q * 0.42, z = 2.62, k = CR.f / z; person(c, pX(CR, X, z), pY(CR, 0, z), 1.64 * k, { dir: 'right', pal: stuPal(q + 1), pony: q === 1 }); }
      const list = this.w.slice().sort((a, b) => b.z - a.z);
      let n = 0;
      for (const w of list) { if (!busy && n++ > 1) break; if (n > Math.round(6 * cr)) break; const k = CR.f / w.z; person(c, pX(CR, w.X, w.z), pY(CR, 0, w.z), 1.66 * k, { dir: w.stop > 0 ? 'front' : w.v > 0 ? 'right' : 'left', pal: stuPal(w.pal), step: w.stop > 0 ? null : T * 1.5 + w.X, pony: w.pony }); n++; }
      // 靠栏杆的人（前景，栏杆会在 base 之后重绘）
      if (busy) { const z = 1.75, k = CR.f / z; person(c, pX(CR, -2.9, z), pY(CR, 0, z), 1.65 * k, { dir: 'front', pal: stuPal(2), arm: 'cup' }); person(c, pX(CR, -2.35, z), pY(CR, 0, z), 1.6 * k, { dir: 'front', pal: stuPal(1), pony: true, arm: Math.sin(T * 0.8) > 0.3 ? 'cup' : null }); }
      // 栏杆重绘在人前面
      fRect(c, CR, -9, 9, 1.06, 1.14, 1.6, '#5d6670'); fRect(c, CR, -9, 9, 1.06, 1.08, 1.6, '#808a96');
      for (let X = -6; X <= 6; X += 0.12) fRect(c, CR, X, X + 0.018, 0.14, 1.06, 1.6, '#4a525c');
      for (let X = -6; X <= 6; X += 1.8) fRect(c, CR, X - 0.04, X + 0.04, 0, 1.14, 1.6, '#3e454e');
      fRect(c, CR, -9, 9, 0, 0.14, 1.6, '#9a9488');
    },
    emit(c) {
      const night = env.dark > 0.3, a = night ? 1 : 0.0;
      // 教室窗内
      for (const wn of CR_WIN) {
        const x0 = Math.round(pX(CR, wn[0], 2.985)), x1 = Math.round(pX(CR, wn[1], 2.985)), y0 = Math.round(pY(CR, 2.3, 2.985)), y1 = Math.round(pY(CR, 1.1, 2.985));
        c.fillStyle = night ? '#eef0e2' : mul('#7d8e98', env.tint); c.fillRect(x0, y0, x1 - x0, y1 - y0);
        for (let X = wn[0] + 0.6; X < wn[1]; X += 0.6) fRect(c, CR, X - 0.02, X + 0.02, 1.1, 2.3, 2.98, night ? '#c9c8c0' : '#9aa6ac');
        fRect(c, CR, wn[0], wn[1], 1.85, 1.89, 2.98, night ? '#c9c8c0' : '#9aa6ac');
        if (night) glow(c, (x0 + x1) / 2, y1 + 18, 40, '#fff4d8', 0.08);
      }
      const hc = night ? '#2a2c34' : mul('#55646e', env.tint), bc = night ? '#3c4a66' : mul('#5d6e82', env.tint);
      for (const hd of this.heads) { const bob = Math.sin(T * 0.5 + hd[2]) > 0.8 ? 0.04 : 0; fRect(c, CR, hd[0] - 0.16, hd[0] + 0.16, 1.1, hd[1] - 0.04, 3.4, bc); fRect(c, CR, hd[0] - 0.08, hd[0] + 0.08, hd[1] - bob - 0.02, hd[1] + 0.18 - bob, 3.4, hc); }
      for (const wn of CR_WIN) { for (let X = wn[0] + 0.6; X < wn[1]; X += 0.6) fRect(c, CR, X - 0.02, X + 0.02, 1.1, 2.3, 2.98, night ? '#c9c8c0' : mul('#ecebe6', env.tint)); fRect(c, CR, wn[0], wn[1], 1.85, 1.89, 2.98, night ? '#c9c8c0' : mul('#ecebe6', env.tint)); }
      if (!night) { c.globalCompositeOperation = 'lighter'; for (const wn of CR_WIN) { const x0 = pX(CR, wn[0], 2.98), y0 = pY(CR, 2.3, 2.98), hh = pY(CR, 1.1, 2.98) - y0; c.fillStyle = rgba('#ffffff', 0.12 * env.day); for (let i = 0; i < hh; i++) c.fillRect(Math.round(x0 + 6 + i * 0.6), Math.round(y0 + i), 5, 1); } c.globalCompositeOperation = 'source-over'; }
      if (night) for (const X of [-4.5, 0, 4.5]) { hPlane(c, CR, 3.09, X - 0.25, X + 0.25, 2.1, 2.4, '#fff8e6'); glow(c, pX(CR, X, 2.25), pY(CR, 3.1, 2.25) + 3, 40, '#fff1d0', 0.18); }
      void a;
    },
    ov: [
      ...CR_DOOR.map((d, i) => { const x0 = pX(CR, d[0] + 0.17, 2.985), x1 = pX(CR, d[1] - 0.17, 2.985), y0 = pY(CR, 2.4, 2.985), y1 = pY(CR, 2.22, 2.985); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, id: 'plate' + i, fn: () => '高' + '一二三'[clamp((P.grade || 1) - 1, 0, 2)] + '(' + (7 + i) + ')班', s: 3.2, col: '#1f3f78', bold: 1 }; }),
      { x: pX(CR, -0.18, 2.985), y: pY(CR, 2.21, 2.985), w: pX(CR, 0.78, 2.985) - pX(CR, -0.18, 2.985), h: pY(CR, 2.05, 2.985) - pY(CR, 2.21, 2.985), t: '光 荣 榜', s: 3.6, col: '#ffe39a', bold: 1 },
      { x: pX(CR, 4.65, 2.99), y: pY(CR, 2.42, 2.99), w: pX(CR, 5.25, 2.99) - pX(CR, 4.65, 2.99), h: pY(CR, 2.15, 2.99) - pY(CR, 2.42, 2.99), t: 'WC', s: 4.4, col: '#ffffff', bold: 1 },
    ],
  };

  /* ---------------------------------------------- OFFICE 班主任办公室 */
  const CO = { cx: 192, hz: 100, eye: 1.25, f: 200 };
  SC.office = {
    indoor: true, hz: 140, win: [30, 38, 108, 80], moon: [60, 52],
    init() {
      const r = rng(77); this.piles = [];
      for (let i = 0; i < 7; i++) this.piles.push([-1.25 + i * 0.13 + r() * 0.03, 0.06 + r() * 0.36, 2.78 + r() * 0.2, r() < 0.3]);
      this.look = 0; this.lt = 3;
    },
    base(c) {
      fRect(c, CO, -4, 4, 0, 3.0, 3.6, '#d8d2c2'); fRect(c, CO, -4, 4, 0, 0.12, 3.6, '#8a7a66');
      hPlane(c, CO, 0, -4, 4, 1.2, 3.6, '#9c9282'); floorLines(c, CO, -4, 4, 0.6, [3.0, 2.5, 2.0, 1.6], 1.3, 3.6, '#8e8474');
      fRect(c, CO, -2.95, -0.95, 0.9, 2.4, 3.59, '#ecebe6'); fRect(c, CO, -2.9, -1.0, 0.95, 2.35, 3.585, null);
      fRect(c, CO, -1.975, -1.925, 0.95, 2.35, 3.58, '#ecebe6'); fRect(c, CO, -2.9, -1.0, 1.95, 1.99, 3.58, '#ecebe6');
      if (P.weather === 'snow') fRect(c, CO, -2.9, -1.0, 0.95, 0.98, 3.58, '#ffffff');
      fRect(c, CO, -3.2, -2.85, 0.85, 2.5, 3.57, '#c8b48a'); fRect(c, CO, -1.05, -0.7, 0.85, 2.5, 3.57, '#c8b48a'); fRect(c, CO, -3.1, -3.07, 0.85, 2.5, 3.565, '#b29e74'); fRect(c, CO, -0.9, -0.87, 0.85, 2.5, 3.565, '#b29e74');
      hPlane(c, CO, 0.9, -2.95, -0.95, 3.45, 3.6, '#f0ede4');
      // 绿萝
      fRect(c, CO, -1.75, -1.5, 0.9, 1.08, 3.5, '#b8583a'); for (let i = 0; i < 9; i++) { const X = -1.85 + (i % 5) * 0.11, h = 1.08 + ((i * 7) % 5) * 0.05; fRect(c, CO, X, X + 0.1, h, h + 0.07, 3.48, i % 2 ? '#4f8a3a' : '#3d7030'); }
      fRect(c, CO, -1.55, -1.5, 0.75, 1.0, 3.47, '#3d7030'); fRect(c, CO, -1.75, -1.7, 0.7, 0.95, 3.47, '#4f8a3a');
      // 书架
      fRect(c, CO, 1.55, 3.45, 0, 2.25, 3.56, '#7a5634'); fRect(c, CO, 1.62, 3.38, 0.08, 2.18, 3.55, '#5a3e26');
      const r = rng(9);
      for (const sh of [0.12, 0.66, 1.2, 1.74]) { fRect(c, CO, 1.62, 3.38, sh - 0.04, sh, 3.548, '#8a6644'); let X = 1.65; while (X < 3.32) { const w = 0.05 + r() * 0.07, hh = 0.3 + r() * 0.15; if (r() < 0.15) { fRect(c, CO, X, X + 0.32, sh, sh + 0.12, 3.545, '#f2f0e6'); fRect(c, CO, X, X + 0.32, sh + 0.06, sh + 0.075, 3.54, '#d8d4c8'); X += 0.34; continue; } fRect(c, CO, X, X + w, sh, sh + hh, 3.545, BOOKS[(r() * BOOKS.length) | 0]); X += w + 0.008; } }
      // 锦旗
      fRect(c, CO, 0.2, 0.8, 2.46, 2.5, 3.59, '#c9a24a'); fRect(c, CO, 0.25, 0.75, 1.5, 2.46, 3.585, '#b8302a'); fRect(c, CO, 0.27, 0.73, 1.52, 2.44, 3.58, '#c8382e');
      for (let X = 0.27; X < 0.74; X += 0.06) fRect(c, CO, X, X + 0.025, 1.38, 1.5, 3.58, '#e0b850');
      // 课程表
      fRect(c, CO, -0.72, -0.1, 1.35, 2.05, 3.59, '#f4f1e8'); for (let h = 1.4; h < 2.0; h += 0.1) fRect(c, CO, -0.7, -0.12, h, h + 0.012, 3.585, '#b0aca4'); for (let X = -0.6; X < -0.12; X += 0.1) fRect(c, CO, X, X + 0.012, 1.38, 2.0, 3.585, '#b0aca4');
      fRect(c, CO, -0.72, -0.1, 1.95, 2.05, 3.584, '#2f5fa8');
      fRect(c, CO, 0.95, 1.4, 1.6, 2.1, 3.59, '#e9dfb8'); fRect(c, CO, 0.98, 1.37, 1.62, 1.75, 3.585, '#c8382e');
    },
    backdrop(c) {
      backdropCampus(c);
      R(c, 70, 60, 2, 50, '#d8d8d8'); for (let i = 0; i < 10; i++) R(c, 72 + i, 61 + Math.round(Math.sin(T * 3 - i * 0.6)), 1, 6, '#d63a2c');
    },
    emitBack: emitCampusWins,
    update(dt) { this.lt -= dt; if (this.lt <= 0) { this.look = this.look ? 0 : 1; this.lt = this.look ? 1.5 + Math.random() * 1.5 : 4 + Math.random() * 6; } if (Math.random() < dt * 1.5) emit(STEAM, pX(CO, 0.96, 2.85), pY(CO, 0.9, 2.85), 0.5, -5, 2.5, 0, 1); },
    draw(c) {
      clock(c, pX(CO, -0.4, 3.58), pY(CO, 2.55, 3.58), 6, env.m, '#f2f0e8', '#3a3a40');
      // 椅背 + 老师
      fRect(c, CO, -0.36, 0.16, 0.5, 1.2, 3.42, '#2c2c32');
      const k = CO.f / 3.3;
      person(c, pX(CO, -0.1, 3.3), pY(CO, 0.7, 3.3), 0.95 * k, { dir: 'front', pal: PAL.tM, sit: true, glasses: true, down: !this.look, arm: null });
      // 桌子
      hPlane(c, CO, 0.76, -1.5, 1.5, 2.55, 3.15, '#a87850'); hPlane(c, CO, 0.762, -1.45, 1.45, 2.6, 3.1, '#b98a5e');
      fRect(c, CO, -1.5, 1.5, 0, 0.76, 2.55, '#8a6040'); fRect(c, CO, -1.5, 1.5, 0.72, 0.76, 2.55, '#9c7048');
      for (const X of [-1.3, 0.55]) { fRect(c, CO, X, X + 0.75, 0.42, 0.66, 2.54, '#7a5434'); fRect(c, CO, X + 0.3, X + 0.45, 0.53, 0.56, 2.53, '#c9a24a'); }
      // 显示器背面
      fRect(c, CO, 0.45, 1.15, 0.86, 1.28, 3.0, '#3a3e46'); fRect(c, CO, 0.74, 0.86, 0.76, 0.86, 3.0, '#2c3036');
      // 试卷山
      for (const p of this.piles) { fRect(c, CO, p[0], p[0] + 0.12, 0.76, 0.76 + p[1], p[2], '#f1efe6'); for (let h = 0.79; h < 0.76 + p[1]; h += 0.04) fRect(c, CO, p[0], p[0] + 0.12, h, h + 0.008, p[2] - 0.001, '#d8d4c6'); hPlane(c, CO, 0.76 + p[1], p[0], p[0] + 0.12, p[2], p[2] + 0.15, '#fbfaf4'); if (p[3]) fRect(c, CO, p[0] + 0.02, p[0] + 0.1, 0.76 + p[1] - 0.02, 0.76 + p[1], p[2] - 0.002, '#c8382e'); }
      // 正在批的卷子 + 红笔
      hPlane(c, CO, 0.765, -0.4, 0.2, 2.62, 2.85, '#f6f4ec');
      const pxp = this.look ? 0 : Math.sin(T * 5) * 0.08;
      hPlane(c, CO, 0.77, -0.15 + pxp, 0.05 + pxp, 2.66, 2.7, '#c8382e');
      c.fillStyle = '#c8382e'; for (let i = 0; i < 6; i++) { const x = pX(CO, -0.32 + i * 0.07, 2.7), y = pY(CO, 0.766, 2.7 + (i % 2) * 0.05); if (i < ((T * 2) % 7)) R(c, x, y, 2, 1); }
      // 台灯
      fRect(c, CO, -1.42, -1.18, 0.76, 0.8, 2.9, '#2c3036'); fRect(c, CO, -1.32, -1.28, 0.8, 1.15, 2.9, '#3a3e46'); fRect(c, CO, -1.45, -1.12, 1.12, 1.22, 2.88, '#2f6f5a');
      // 杯子
      fRect(c, CO, 0.9, 1.04, 0.76, 0.9, 2.82, '#f2f2ee'); fRect(c, CO, 0.92, 1.02, 0.8, 0.84, 2.81, '#c8382e'); fRect(c, CO, 1.04, 1.08, 0.8, 0.86, 2.82, '#e2e2de');
    },
    emit(c) {
      hPlane(c, CO, 2.99, -1.5, 1.5, 2.2, 2.4, '#fbfcff');
      const lx = pX(CO, -1.28, 2.88), ly = pY(CO, 1.11, 2.88);
      R(c, lx - 5, ly, 11, 1, '#fff2c8');
      glow(c, lx, ly + 10, 50, '#ffd890', 0.28); glow(c, lx + 10, ly + 18, 22, '#fff0c8', 0.18);
      glow(c, pX(CO, 0.8, 3.05), pY(CO, 1.05, 3.05), 30, '#9ec0ff', 0.1);
    },
    ov: [{ x: pX(CO, 0.27, 3.58), y: pY(CO, 2.42, 3.58), w: pX(CO, 0.73, 3.58) - pX(CO, 0.27, 3.58), h: pY(CO, 1.58, 3.58) - pY(CO, 2.42, 3.58), t: '教书育人', s: 6.2, col: '#f6d77e', vert: 1, bold: 1, ls: '0.12em' },
      { x: pX(CO, 0.98, 3.585), y: pY(CO, 1.75, 3.585), w: pX(CO, 1.37, 3.585) - pX(CO, 0.98, 3.585), h: pY(CO, 1.62, 3.585) - pY(CO, 1.75, 3.585), t: '奖 状', s: 3.2, col: '#ffe39a' }],
  };

  /* ---------------------------------------------- HOME 家 */
  const CH = { cx: 192, hz: 96, eye: 1.3, f: 200 };
  SC.home = {
    indoor: true, hz: 120, win: [20, 50, 98, 70], moon: [90, 64], warm: true,
    init() { this.tl = 0; },
    lights() { return env.dark > 0.18; },
    base(c) {
      const wnt = P.season === 'winter';
      hPlane(c, CH, 2.8, -4, 4, 1, 3.4, '#d4cab4');
      fRect(c, CH, -4, 4, 0, 2.8, 3.4, '#e6dcc6'); fRect(c, CH, -4, 4, 0, 0.9, 3.4, '#6f8fa8'); fRect(c, CH, -4, 4, 0.88, 0.92, 3.4, '#5a7a92');
      { const r = rng(4); c.fillStyle = '#d8ceb6'; for (let i = 0; i < 60; i++) R(c, r() * W, r() * 120, 1 + (r() * 4 | 0), 1); }
      hPlane(c, CH, 0, -4, 4, 1.2, 3.4, '#8f8270'); floorLines(c, CH, -4, 4, 0.5, [3.0, 2.6, 2.2, 1.8, 1.5], 1.3, 3.4, '#837664');
      // 窗
      fRect(c, CH, -2.98, -1.22, 0.9, 2.1, 3.39, '#7a5434'); fRect(c, CH, -2.9, -1.3, 0.97, 2.03, 3.385, null);
      fRect(c, CH, -2.125, -2.075, 0.97, 2.03, 3.38, '#7a5434'); fRect(c, CH, -2.9, -1.3, 1.48, 1.52, 3.38, '#7a5434');
      hPlane(c, CH, 0.9, -3.0, -1.2, 3.3, 3.4, '#9a7350');
      if (wnt) { // 窗花
        for (const cxX of [-2.5, -1.7]) { const x = pX(CH, cxX, 3.38), y = pY(CH, 1.75, 3.38); c.fillStyle = '#d63a2c'; for (let a = 0; a < 8; a++) { const ax = Math.cos(a / 8 * TAU), ay = Math.sin(a / 8 * TAU); for (let rr = 2; rr < 6; rr++) if ((a + rr) % 2) R(c, x + ax * rr, y + ay * rr, 1, 1); } R(c, x - 1, y - 1, 3, 3); }
      }
      // 门 + 春联
      fRect(c, CH, 1.75, 2.75, 0, 2.12, 3.39, '#5e3e26'); fRect(c, CH, 1.8, 2.7, 0, 2.06, 3.385, '#8a5a3a');
      fRect(c, CH, 1.9, 2.6, 1.15, 1.9, 3.38, '#7a4e30'); fRect(c, CH, 1.9, 2.6, 0.2, 1.0, 3.38, '#7a4e30'); fRect(c, CH, 2.52, 2.58, 0.95, 1.05, 3.375, '#d8b45a');
      if (wnt) {
        fRect(c, CH, 1.55, 1.72, 0.65, 1.98, 3.385, '#d63a2c'); fRect(c, CH, 2.78, 2.95, 0.65, 1.98, 3.385, '#d63a2c'); fRect(c, CH, 1.8, 2.7, 2.15, 2.34, 3.385, '#d63a2c');
        const x = pX(CH, 2.25, 3.37), y = pY(CH, 1.5, 3.37); c.fillStyle = '#d63a2c'; for (let j = -9; j <= 9; j++) { const w = 9 - Math.abs(j); R(c, x - w, y + j, w * 2 + 1, 1); }
      }
      // 奖状、日历、全家福
      for (let i = 0; i < 3; i++) { const X = -0.9 + i * 0.52; fRect(c, CH, X, X + 0.46, 1.6, 1.95, 3.39, '#f2e6b8'); fRect(c, CH, X + 0.03, X + 0.43, 1.84, 1.92, 3.385, '#c8382e'); fRect(c, CH, X + 0.08, X + 0.38, 1.7, 1.72, 3.385, '#b8a888'); fRect(c, CH, X + 0.1, X + 0.36, 1.66, 1.675, 3.385, '#b8a888'); }
      fRect(c, CH, 0.75, 1.15, 1.2, 1.55, 3.39, '#f4f1e8'); fRect(c, CH, 0.75, 1.15, 1.47, 1.55, 3.385, '#c8382e'); c.fillStyle = '#9a9890'; for (let h = 1.25; h < 1.45; h += 0.05) fRect(c, CH, 0.8, 1.1, h, h + 0.015, 3.385, '#9a9890');
      fRect(c, CH, -0.7, -0.15, 1.02, 1.42, 3.39, '#6e4a2e'); fRect(c, CH, -0.66, -0.19, 1.06, 1.38, 3.385, '#b8c8d4');
      for (let i = 0; i < 3; i++) { const X = -0.6 + i * 0.14; fRect(c, CH, X, X + 0.09, 1.1, 1.24, 3.38, ['#4e5c46', '#b5574a', '#2f5fa8'][i]); fRect(c, CH, X + 0.015, X + 0.075, 1.24, 1.31, 3.38, '#dfa883'); fRect(c, CH, X + 0.01, X + 0.08, 1.29, 1.33, 3.378, HAIR); }
      // 电视柜 + 电视
      fRect(c, CH, 0.25, 1.55, 0, 0.55, 3.25, '#7a5434'); hPlane(c, CH, 0.55, 0.25, 1.55, 3.0, 3.25, '#94693f'); fRect(c, CH, 0.3, 0.88, 0.08, 0.48, 3.0, '#6a482c'); fRect(c, CH, 0.92, 1.5, 0.08, 0.48, 3.0, '#6a482c');
      fRect(c, CH, 0.45, 1.35, 0.55, 1.22, 3.1, '#2a2a2e'); fRect(c, CH, 0.52, 1.18, 0.62, 1.15, 3.09, '#1a1e22'); fRect(c, CH, 1.22, 1.3, 0.7, 1.05, 3.09, '#3a3a40');
      fRect(c, CH, 0.85, 0.87, 1.22, 1.45, 3.1, '#5a5a60'); fRect(c, CH, 0.95, 0.97, 1.22, 1.4, 3.1, '#5a5a60');
      // 灯绳
      fRect(c, CH, -0.71, -0.69, 2.32, 2.8, 2.6, '#3a3a3a'); fRect(c, CH, -0.76, -0.64, 2.24, 2.33, 2.6, '#2c2c2c');
    },
    backdrop(c) {
      const sn = P.weather === 'snow' || (P.season === 'winter' && P.weather !== 'clear');
      const r = rng(21);
      for (let i = 0; i < 8; i++) { const x = 20 + i * 12 + r() * 4; R(c, x, 40 + r() * 10, 2, 60, '#5e5a4c'); if (P.season !== 'winter') ell(c, x + 1, 46 + r() * 8, 4, 10, '#4f6b48'); else { line(c, x + 1, 56, x - 3, 46, '#5e5a4c'); line(c, x + 1, 60, x + 5, 50, '#5e5a4c'); } }
      R(c, 20, 86, 100, 26, '#9a5a44'); R(c, 18, 82, 104, 5, '#5a5a62'); R(c, 18, 80, 104, 2, sn ? '#eef1f5' : '#6a6a72');
      c.fillStyle = '#8a4e3a'; for (let y = 88; y < 112; y += 3) for (let x = 20 + (y % 6 ? 0 : 3); x < 120; x += 6) R(c, x, y, 5, 1);
      R(c, 60, 92, 10, 10, '#3a3e46'); R(c, 100, 60, 1, 40, '#3a3a3a'); line(c, 20, 66, 120, 62, '#2a2a2a');
      R(c, 90, 72, 8, 10, '#d63a2c');
    },
    emitBack(c) { if (env.dark > 0.35) { R(c, 61, 93, 8, 8, '#f2c46d'); glow(c, 65, 97, 12, '#f2c46d', 0.3); } },
    update(dt) { this.tl += dt; if (Math.random() < dt * 2.5) emit(STEAM, pX(CH, -0.9 + Math.random() * 0.8, 2.55), pY(CH, 0.78, 2.55), 0, -5, 2.2, 0, 1); },
    draw(c) {
      const k = CH.f / 2.95;
      // 父母（桌后）
      person(c, pX(CH, -1.15, 2.95), pY(CH, 0.72, 2.95), 0.86 * k, { dir: 'front', pal: PAL.dad, sit: true, arm: Math.sin(T * 0.4) > 0.7 ? 'cup' : null, down: Math.sin(T * 0.7) > 0.5 });
      person(c, pX(CH, -0.55, 2.95), pY(CH, 0.72, 2.95), 0.8 * k, { dir: 'front', pal: PAL.mom, sit: true, arm: Math.sin(T * 0.9 + 1) > 0.6 ? 'cup' : null });
      // 桌子
      hPlane(c, CH, 0.72, -1.55, 0.15, 2.25, 2.85, '#9a6a40'); fRect(c, CH, -1.55, 0.15, 0.64, 0.72, 2.25, '#7a5030');
      fRect(c, CH, -1.5, -1.44, 0, 0.64, 2.26, '#6a4428'); fRect(c, CH, 0.04, 0.1, 0, 0.64, 2.26, '#6a4428');
      const dish = (X, z, w, col) => { hPlane(c, CH, 0.75, X - w, X + w, z - 0.07, z + 0.07, '#f2f2ee'); hPlane(c, CH, 0.76, X - w * 0.7, X + w * 0.7, z - 0.05, z + 0.05, col); };
      dish(-1.1, 2.55, 0.17, '#d9582e'); dish(-0.6, 2.6, 0.16, '#4f8a3a'); dish(-0.85, 2.4, 0.13, '#e8d48a'); dish(-0.25, 2.45, 0.1, '#f6f4ea'); dish(-1.35, 2.38, 0.1, '#f6f4ea');
      // 主角（背影）
      const kk = CH.f / 2.0; fRect(c, CH, -0.08, 0.32, 0, 0.42, 2.02, '#6a4428'); person(c, pX(CH, 0.12, 2.0), pY(CH, 0.42, 2.0), 0.86 * kk, { dir: 'back', pal: stuPal(0), sit: true });
      // 猫
      const cx = pX(CH, 0.9, 2.55), cy = pY(CH, 0, 2.55);
      R(c, cx - 7, cy - 5, 13, 5, '#d9893a'); R(c, cx - 6, cy - 6, 11, 1, '#d9893a'); R(c, cx + 4, cy - 8, 5, 5, '#d9893a'); R(c, cx + 4, cy - 9, 1, 1, '#d9893a'); R(c, cx + 8, cy - 9, 1, 1, '#d9893a');
      R(c, cx - 3, cy - 5, 1, 4, '#b86a28'); R(c, cx, cy - 5, 1, 4, '#b86a28'); R(c, cx + 5, cy - 6, 1, 1, '#2a2a2a'); R(c, cx + 7, cy - 6, 1, 1, '#2a2a2a');
      const tw = Math.sin(T * 1.5) * 2; R(c, cx - 10, cy - 2 + Math.round(tw * 0.3), 4, 1, '#d9893a'); R(c, cx - 12, cy - 3 + Math.round(tw), 2, 1, '#d9893a');
    },
    emit(c) {
      const on = this.lights();
      const bx = pX(CH, -0.7, 2.6), by = pY(CH, 2.2, 2.6);
      if (on) { ell(c, bx, by, 2, 3, '#fff2c0'); glow(c, bx, by, 120, '#ffc870', 0.16); glow(c, bx, by, 20, '#fff0c0', 0.6); }
      else ell(c, bx, by, 2, 3, '#d8d0b8');
      // 电视
      const x0 = Math.round(pX(CH, 0.52, 3.09)), x1 = Math.round(pX(CH, 1.18, 3.09)), y0 = Math.round(pY(CH, 1.15, 3.09)), y1 = Math.round(pY(CH, 0.62, 3.09));
      const ph = Math.floor(T * 0.5) % 4;
      R(c, x0, y0, x1 - x0, y1 - y0, ['#3a6aa8', '#4a8a5a', '#a8603a', '#5a5aa0'][ph]);
      R(c, x0 + 3, y0 + 3, 8, 6, ['#8ab0e0', '#e0d07a', '#f0c090', '#d0a0e0'][ph]); R(c, x0, y1 - 3, x1 - x0, 2, '#c8382e');
      glow(c, (x0 + x1) / 2, (y0 + y1) / 2, 36, '#8ab4ff', 0.12 + 0.05 * Math.sin(T * 7));
    },
    ov: [
      { x: pX(CH, 1.55, 3.385), y: pY(CH, 1.98, 3.385), w: pX(CH, 1.72, 3.385) - pX(CH, 1.55, 3.385), h: pY(CH, 0.65, 3.385) - pY(CH, 1.98, 3.385), t: '春回大地千山秀', s: 5.6, col: '#1a1410', vert: 1, show: () => P.season === 'winter' },
      { x: pX(CH, 2.78, 3.385), y: pY(CH, 1.98, 3.385), w: pX(CH, 2.95, 3.385) - pX(CH, 2.78, 3.385), h: pY(CH, 0.65, 3.385) - pY(CH, 1.98, 3.385), t: '日暖神州万物荣', s: 5.6, col: '#1a1410', vert: 1, show: () => P.season === 'winter' },
      { x: pX(CH, 1.8, 3.385), y: pY(CH, 2.34, 3.385), w: pX(CH, 2.7, 3.385) - pX(CH, 1.8, 3.385), h: pY(CH, 2.15, 3.385) - pY(CH, 2.34, 3.385), t: '万象更新', s: 6, col: '#1a1410', ls: '0.1em', show: () => P.season === 'winter' },
      { x: pX(CH, 2.25, 3.37) - 9, y: pY(CH, 1.5, 3.37) - 9, w: 19, h: 19, t: '福', s: 11, col: '#1a1410', rot: 180, bold: 1, show: () => P.season === 'winter' },
    ],
  };

  /* ---------------------------------------------- SHOP 校园超市 */
  const CS = { cx: 192, hz: 88, eye: 1.6, f: 200 };
  SC.shop = {
    indoor: true, hz: 80,
    init() {
      const r = rng(88); this.items = [];
      for (const sh of [0.15, 0.6, 1.05, 1.5, 1.95]) { let X = -3.55; while (X < 2.15) { const w = 0.08 + r() * 0.16, h = 0.12 + r() * 0.26, col = ['#d63a2c', '#f2c43a', '#2f78c8', '#3aa860', '#f08a2a', '#e8e4d8', '#8a4ab0', '#c8382e', '#fafafa', '#2a2a30'][(r() * 10) | 0]; this.items.push([X, w, sh, Math.min(0.4, h), col, r()]); X += w + 0.015; } }
      this.br = []; for (let i = 0; i < 3; i++) this.br.push({ X: -2 + i * 1.6, z: 3.55 + r() * 0.15, v: (r() < 0.5 ? -1 : 1) * 0.25, pal: (r() * 3) | 0, pony: r() < 0.5, st: 0 });
    },
    base(c) {
      hPlane(c, CS, 3.0, -5, 5, 1.2, 4.2, '#d4d0c6'); fRect(c, CS, -5, 5, 0, 3.0, 4.2, '#e4e0d4'); hPlane(c, CS, 0, -5, 5, 1.2, 4.2, '#b6b2a6');
      floorLines(c, CS, -5, 5, 0.6, [3.6, 3.0, 2.4, 1.9], 1.3, 4.2, '#a6a296');
      fRect(c, CS, -3.65, 2.25, 0, 2.35, 4.0, '#c6ccd2'); fRect(c, CS, -3.6, 2.2, 0.05, 2.32, 3.99, '#e4e8ec');
      for (const sh of [0.15, 0.6, 1.05, 1.5, 1.95]) { fRect(c, CS, -3.65, 2.25, sh - 0.05, sh, 3.9, '#b8c0c8'); hPlane(c, CS, sh, -3.65, 2.25, 3.9, 4.0, '#d8dde2'); }
      for (const it of this.items) { fRect(c, CS, it[0], it[0] + it[1], it[2], it[2] + it[3], 3.96, it[4]); if (it[5] < 0.3) fRect(c, CS, it[0], it[0] + it[1], it[2] + it[3] * 0.5, it[2] + it[3] * 0.62, 3.955, '#ffffff'); else if (it[5] < 0.5) fRect(c, CS, it[0] + it[1] * 0.3, it[0] + it[1] * 0.7, it[2] + it[3], it[2] + it[3] + 0.05, 3.955, '#e8e8e8'); }
      for (const sh of [0.15, 0.6, 1.05, 1.5, 1.95]) for (let X = -3.5; X < 2.2; X += 0.55) fRect(c, CS, X, X + 0.1, sh - 0.045, sh - 0.005, 3.89, '#f2d84a');
      // 冰柜
      fRect(c, CS, 2.45, 3.65, 0, 2.05, 4.0, '#e8ecef'); fRect(c, CS, 2.52, 3.58, 0.25, 1.95, 3.99, '#2a3a48'); fRect(c, CS, 2.52, 3.58, 2.0, 2.05, 3.99, '#c8382e');
      // 招牌
      fRect(c, CS, -1.25, 1.25, 2.43, 2.82, 4.15, '#8e2a24'); fRect(c, CS, -1.2, 1.2, 2.46, 2.79, 4.14, '#c8382e');
      // 收银台
      hPlane(c, CS, 1.0, -3.6, -1.6, 2.35, 2.95, '#d8d0c0'); fRect(c, CS, -3.6, -1.6, 0, 1.0, 2.35, '#b8452f'); fRect(c, CS, -3.6, -1.6, 0.9, 1.0, 2.35, '#c8604a');
      fRect(c, CS, -3.3, -2.5, 0.15, 0.75, 2.34, '#a03a26');
    },
    update(dt) { for (const b of this.br) { if (b.st > 0) { b.st -= dt; continue; } b.X += b.v * dt; if (b.X > 2.0 || b.X < -3.0) b.v = -b.v; if (Math.random() < dt * 0.3) b.st = 1.5 + Math.random() * 3; } },
    draw(c) {
      const kk = CS.f / 2.75;
      person(c, pX(CS, -2.6, 2.75), pY(CS, 0.98, 2.75), 0.82 * kk, { dir: 'front', pal: PAL.aunt, sit: true, down: Math.sin(T * 0.4) > 0 });
      hPlane(c, CS, 1.0, -3.6, -1.6, 2.35, 2.62, '#d8d0c0'); fRect(c, CS, -3.6, -1.6, 0, 1.0, 2.35, '#b8452f'); fRect(c, CS, -3.6, -1.6, 0.9, 1.0, 2.35, '#c8604a'); fRect(c, CS, -3.3, -2.5, 0.15, 0.75, 2.34, '#a03a26');
      fRect(c, CS, -2.1, -1.75, 1.0, 1.22, 2.5, '#2c3036'); fRect(c, CS, -2.06, -1.79, 1.04, 1.18, 2.49, '#3c5a50');
      fRect(c, CS, -3.4, -3.1, 1.0, 1.12, 2.45, '#3a3e46');
      for (let i = 0; i < 6; i++) fRect(c, CS, -3.5 + i * 0.25, -3.3 + i * 0.25, 1.0, 1.06 + (i % 3) * 0.03, 2.38, ['#f2c43a', '#d63a2c', '#3aa860'][i % 3]);
      const cr = P.crowd == null ? 1 : P.crowd;
      this.br.slice(0, Math.max(1, Math.round(3 * cr))).forEach(b => { const k = CS.f / b.z; person(c, pX(CS, b.X, b.z), pY(CS, 0, b.z), 1.66 * k, { dir: b.st > 0 ? 'back' : b.v > 0 ? 'right' : 'left', pal: stuPal(b.pal), step: b.st > 0 ? null : T * 1.2 + b.X, pony: b.pony }); });
    },
    emit(c) {
      for (const X of [-2.5, 0, 2.5]) { hPlane(c, CS, 2.99, X - 0.7, X + 0.7, 3.0, 3.15, '#fbfcff'); glow(c, pX(CS, X, 3.1), pY(CS, 3.0, 3.1) + 3, 40, '#eef4ff', 0.12); }
      const x0 = Math.round(pX(CS, 2.52, 3.99)), x1 = Math.round(pX(CS, 3.58, 3.99)), y0 = Math.round(pY(CS, 1.95, 3.99)), y1 = Math.round(pY(CS, 0.25, 3.99));
      R(c, x0, y0, x1 - x0, y1 - y0, '#cfe8f0');
      const cols = ['#d63a2c', '#3aa860', '#f2c43a', '#2f78c8', '#f08a2a'];
      for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const bx = x0 + 2 + i * Math.floor((x1 - x0 - 3) / 6), by = y0 + 4 + j * Math.floor((y1 - y0 - 4) / 4); R(c, bx, by, 3, 8, cols[(i + j * 2) % 5]); R(c, bx + 1, by - 2, 1, 2, '#e8e8e8'); }
      R(c, x0 + Math.round((x1 - x0) / 2), y0, 1, y1 - y0, '#9ab0b8');
      glow(c, (x0 + x1) / 2, (y0 + y1) / 2, 50, '#cfe8ff', 0.14);
      const lx = pX(CS, -1.85, 2.48), ly = pY(CS, 1.12, 2.48); R(c, lx, ly, 2, 1, Math.sin(T * 2) > 0 ? '#5be37a' : '#2c8a4a');
    },
    ov: [{ x: pX(CS, -1.2, 4.14), y: pY(CS, 2.79, 4.14), w: pX(CS, 1.2, 4.14) - pX(CS, -1.2, 4.14), h: pY(CS, 2.46, 4.14) - pY(CS, 2.79, 4.14), t: '校园超市', s: 10, col: '#fff1c8', ls: '0.25em', bold: 1 }],
  };

  /* ---------------------------------------------- CLINIC 医务室 */
  const CL = { cx: 192, hz: 94, eye: 1.4, f: 200 };
  SC.clinic = {
    indoor: true, hz: 120, win: [150, 30, 96, 76], moon: [220, 50],
    init() { this.dr = 0; },
    base(c) {
      hPlane(c, CL, 2.9, -4, 4, 1.2, 3.3, '#dfe4e4'); fRect(c, CL, -4, 4, 0, 2.9, 3.3, '#e9eeee'); fRect(c, CL, -4, 4, 0, 1.0, 3.3, '#9cc4c0'); fRect(c, CL, -4, 4, 0.98, 1.02, 3.3, '#86b0ac');
      hPlane(c, CL, 0, -4, 4, 1.2, 3.3, '#c6cbc8'); floorLines(c, CL, -4, 4, 0.5, [2.9, 2.5, 2.1, 1.7], 1.3, 3.3, '#b6bbb8');
      fRect(c, CL, -0.48, 1.08, 0.95, 2.28, 3.29, '#f4f6f6'); fRect(c, CL, -0.4, 1.0, 1.0, 2.2, 3.285, null); fRect(c, CL, 0.28, 0.32, 1.0, 2.2, 3.28, '#f4f6f6');
      if (P.weather === 'snow') fRect(c, CL, -0.4, 1.0, 1.0, 1.03, 3.28, '#ffffff');
      fRect(c, CL, -0.7, -0.35, 0.9, 2.35, 3.27, '#b9d4e6'); fRect(c, CL, -0.58, -0.55, 0.9, 2.35, 3.265, '#a0bed2');
      // 柜子
      fRect(c, CL, 1.55, 2.65, 0, 1.95, 3.25, '#f2f4f4'); fRect(c, CL, 1.6, 2.6, 1.0, 1.9, 3.24, '#cfe0e6'); fRect(c, CL, 2.09, 2.11, 1.0, 1.9, 3.235, '#f2f4f4');
      const r = rng(2); for (const sh of [1.05, 1.5]) for (let X = 1.65; X < 2.55; X += 0.12) fRect(c, CL, X, X + 0.08, sh, sh + 0.15 + r() * 0.1, 3.235, r() < 0.5 ? '#8a5a2a' : '#f6f6f2');
      fRect(c, CL, 1.6, 2.6, 0.05, 0.95, 3.24, '#e6eaea'); fRect(c, CL, 2.0, 2.2, 0.35, 0.65, 3.235, '#d63a2c'); fRect(c, CL, 1.95, 2.25, 0.45, 0.55, 3.235, '#d63a2c');
      // 视力表
      fRect(c, CL, 1.12, 1.45, 1.1, 2.1, 3.29, '#fbfbf8'); c.fillStyle = '#1a1a1e';
      for (let i = 0; i < 7; i++) { const n = 1 + (i > 2 ? 2 : i), sz = 0.09 - i * 0.011; for (let j = 0; j < n; j++) { const X = 1.285 - n * sz * 0.7 + j * sz * 1.4; fRect(c, CL, X, X + sz, 2.0 - i * 0.13, 2.0 - i * 0.13 + sz * 0.9, 3.285, '#1a1a1e'); } }
      // 床
      fRect(c, CL, -3.05, -2.95, 0, 1.1, 2.6, '#8a949e'); hPlane(c, CL, 0.6, -3.0, -1.0, 2.5, 3.15, '#f4f6f6'); fRect(c, CL, -3.0, -1.0, 0.42, 0.6, 2.5, '#e6eaea'); fRect(c, CL, -3.0, -1.0, 0.38, 0.42, 2.5, '#8a949e');
      for (const X of [-2.95, -1.1]) fRect(c, CL, X, X + 0.05, 0, 0.38, 2.5, '#8a949e');
      hPlane(c, CL, 0.68, -2.9, -2.45, 2.6, 3.05, '#ffffff');
      // 牌匾
      fRect(c, CL, -2.35, -1.35, 2.18, 2.47, 3.29, '#2f5fa8'); fRect(c, CL, -2.32, -1.38, 2.2, 2.45, 3.285, '#fbfbf8');
    },
    backdrop(c) { backdropCampus(c); const tc = P.season === 'winter' ? '#5b524a' : '#4c6b48'; for (let i = 0; i < 6; i++) { if (P.season === 'winter') line(c, 160 + i * 16, 110, 164 + i * 16, 60, tc); else ell(c, 160 + i * 16, 78 + (i % 2) * 8, 12, 14, i % 2 ? tc : shade(tc, 1.1)); } R(c, 150, 88, 100, 30, '#a7a295'); c.fillStyle = '#5c6a7c'; for (let x = 154; x < 248; x += 8) R(c, x, 94, 4, 4); },
    emitBack(c) { if (env.dark > 0.3) { c.fillStyle = '#f2c46d'; for (let x = 154, i = 0; x < 248; x += 8, i++) if (i % 3) c.fillRect(x, 94, 4, 4); } },
    update(dt) { this.dr += dt; if (this.dr > 1.3) { this.dr = 0; emit(DRIP, pX(CL, -0.85, 2.7), pY(CL, 1.5, 2.7), 0, 14, 0.5, pY(CL, 1.42, 2.7), 1); } },
    draw(c) {
      // 病人
      const br = Math.sin(T * 1.2) * 0.012;
      hPlane(c, CL, 0.7 + br, -2.5, -1.1, 2.55, 3.1, '#7fa6cc'); fRect(c, CL, -2.5, -1.1, 0.6, 0.7 + br, 2.55, '#6a90b8');
      hPlane(c, CL, 0.75 + br, -2.2, -1.6, 2.65, 3.0, '#93b8dc'); fRect(c, CL, -2.2, -1.6, 0.7, 0.75 + br, 2.65, '#7fa6cc');
      hPlane(c, CL, 0.74, -2.75, -2.52, 2.7, 2.95, HAIR); hPlane(c, CL, 0.73, -2.6, -2.5, 2.62, 2.75, '#e5b48f');
      // 吊瓶架
      fRect(c, CL, -0.87, -0.83, 0, 1.95, 2.7, '#a0a8b0'); fRect(c, CL, -0.98, -0.72, 1.92, 1.95, 2.7, '#a0a8b0'); fRect(c, CL, -1.0, -0.66, 0, 0.04, 2.7, '#7a828a');
      fRect(c, CL, -0.94, -0.76, 1.58, 1.88, 2.69, '#e6f0f4'); fRect(c, CL, -0.93, -0.77, 1.58, 1.74, 2.685, '#d0e4ee'); fRect(c, CL, -0.89, -0.81, 1.42, 1.54, 2.685, '#e6f0f4');
      line(c, pX(CL, -0.85, 2.7), pY(CL, 1.42, 2.7), pX(CL, -1.3, 2.75), pY(CL, 0.75, 2.75), '#cfd8de');
      // 校医
      const k = CL.f / 3.0, sw = Math.sin(T * 0.25);
      person(c, pX(CL, 1.2 + sw * 0.5, 3.0), pY(CL, 0, 3.0), 1.65 * k, { dir: Math.abs(Math.cos(T * 0.25)) < 0.2 ? 'front' : Math.cos(T * 0.25) > 0 ? 'right' : 'left', pal: PAL.doc, step: Math.abs(Math.cos(T * 0.25)) < 0.2 ? null : T * 1.2, long: true });
    },
    emit(c) { for (const X of [-1.5, 1.5]) { hPlane(c, CL, 2.89, X - 0.6, X + 0.6, 2.2, 2.35, '#fbfcff'); glow(c, pX(CL, X, 2.3), pY(CL, 2.9, 2.3) + 3, 40, '#eef4ff', 0.12); } },
    ov: [{ x: pX(CL, -2.32, 3.285), y: pY(CL, 2.45, 3.285), w: pX(CL, -1.38, 3.285) - pX(CL, -2.32, 3.285), h: pY(CL, 2.2, 3.285) - pY(CL, 2.45, 3.285), t: '校医务室', s: 6.4, col: '#2f5fa8', ls: '0.15em', bold: 1 }],
  };

  SC.black = { indoor: true, hz: 120, base() { }, draw() { } };

  /* ====================================================== overlay (HTML text) */
  function ensureStyle() {
    if (document.getElementById('sc-style')) return;
    const st = document.createElement('style'); st.id = 'sc-style';
    st.textContent = '.sc-layer{position:absolute;pointer-events:none;overflow:hidden;user-select:none;-webkit-user-select:none;z-index:1;transform-origin:0 0}' +
      '.sc-g{position:absolute;left:0;top:0;width:100%;height:100%;display:none}' +
      '.sc-t{position:absolute;display:flex;align-items:center;justify-content:center;white-space:nowrap;line-height:1;font-family:' + FONT + ';text-align:center}' +
      '.sc-t.sc-v{writing-mode:vertical-rl;text-orientation:upright}' +
      '.sc-t.sc-chalk{text-shadow:0 0 .25em rgba(255,255,255,.35);opacity:.92}' +
      '.sc-t.sc-mono{font-family:"Noto Serif SC","Songti SC",serif;font-variant-numeric:tabular-nums}';
    document.head.appendChild(st);
  }
  function buildOverlay() {
    ensureStyle();
    layerEl = document.createElement('div'); layerEl.className = 'sc-layer';
    host.appendChild(layerEl);
    for (const k in SC) {
      const sc = SC[k]; if (!sc.ov) continue;
      const g = document.createElement('div'); g.className = 'sc-g sc-' + k; layerEl.appendChild(g); sc.ovEl = g; sc.ovDyn = [];
      for (const it of sc.ov) {
        const e = document.createElement('div');
        e.className = 'sc-t' + (it.vert ? ' sc-v' : '') + (it.chalk ? ' sc-chalk' : '') + (it.mono ? ' sc-mono' : '');
        const s = e.style;
        s.left = (it.x / W * 100) + '%'; s.top = (it.y / H * 100) + '%'; s.width = (it.w / W * 100) + '%'; s.height = (it.h / H * 100) + '%';
        s.fontSize = it.s + 'em'; s.color = it.col || '#fff';
        if (it.ls) s.letterSpacing = it.ls; if (it.bold) s.fontWeight = '700'; if (it.sh) s.textShadow = it.sh;
        if (it.lh) { s.lineHeight = it.lh; s.whiteSpace = 'normal'; s.flexDirection = 'column'; }
        if (it.rot) s.transform = 'rotate(' + it.rot + 'deg)';
        if (it.t) e.innerHTML = it.t;
        g.appendChild(e);
        if (it.fn || it.show) sc.ovDyn.push([it, e, null, null]);
      }
    }
  }
  function syncOverlay() {
    if (!layerEl) return;
    const w = cv.offsetWidth, h = cv.offsetHeight;
    if (w !== lastLayerW) {
      lastLayerW = w;
      const s = layerEl.style;
      s.left = cv.offsetLeft + 'px'; s.top = cv.offsetTop + 'px'; s.width = w + 'px'; s.height = h + 'px';
      s.fontSize = (w / W) + 'px';
    } else { layerEl.style.left = cv.offsetLeft + 'px'; layerEl.style.top = cv.offsetTop + 'px'; }
    const sc = SC[cur];
    if (sc && sc.ovDyn) for (const d of sc.ovDyn) {
      if (d[0].fn) { const v = d[0].fn(); if (v !== d[2]) { d[2] = v; d[1].textContent = v; } }
      if (d[0].show) { const v = !!d[0].show(); if (v !== d[3]) { d[3] = v; d[1].style.display = v ? 'flex' : 'none'; } }
    }
    let b = sc && sc.ovBright ? sc.ovBright() : (sc && sc.indoor ? (sceneLit(sc) ? 0.96 : 0.35 + 0.6 * env.day) : 1);
    b = Math.round(b * 50) / 50;
    if (b !== lastBright) { lastBright = b; layerEl.style.filter = b >= 0.99 ? '' : 'brightness(' + b + ')'; }
    const op = Math.round((1 - fadeA) * 50) / 50;
    if (op !== lastOpacity) { lastOpacity = op; layerEl.style.opacity = op; }
  }
  function showOverlayGroup(k) {
    for (const n in SC) if (SC[n].ovEl) SC[n].ovEl.style.display = n === k ? 'block' : 'none';
    const sc = SC[k]; if (sc && sc.ovDyn) for (const d of sc.ovDyn) { d[2] = null; d[3] = null; }
  }

  /* ====================================================== main loop */
  function sceneLit(sc) { return sc.lights ? sc.lights() : true; }
  function baseKey() { return P.season + '|' + P.weather + '|' + P.grade; }
  function ensureBase(sc) {
    const k = baseKey();
    if (sc.cache && sc.cacheKey === k) return;
    if (!sc.cache) sc.cache = mk(W, H);
    const c = sc.cache.getContext('2d'); c.clearRect(0, 0, W, H); c.imageSmoothingEnabled = false;
    sc.base && sc.base(c);
    sc.cacheKey = k;
  }
  function enterScene(k) {
    clearParticles(); showOverlayGroup(k); lastBright = -1;
    const sc = SC[k]; if (sc && sc.enter) sc.enter();
  }
  let vigA = 0;
  function frame(dt) {
    if (!ctx) return;
    dt = Math.min(Math.max(dt || 0, 0), 0.1);
    T += dt;
    if (pending) { fadeA += dt / 0.2; if (fadeA >= 1) { fadeA = 1; cur = pending; pending = null; enterScene(cur); } }
    else if (fadeA > 0) fadeA = Math.max(0, fadeA - dt / 0.24);
    const sc = SC[cur] || SC.black;
    computeEnv();
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    if (cur !== 'black') {
      sc.update && sc.update(dt);
      weatherSpawn(dt, sc); pUpdate(dt, sc);
      ensureBase(sc);
      if (sc.outdoor || sc.win) {
        renderSky(sc.hz || 120); ctx.drawImage(skyCv, 0, 0);
        drawStars(ctx, sc.outdoor ? sc.hz : H);
        if (sc.moon) drawMoon(ctx, sc.moon[0], sc.moon[1]);
        if (sc.outdoor) birds(ctx, dt);
      }
      if (!sc.outdoor && sc.backdrop && sc.win) {
        litLayer(backCx, backCv, c => sc.backdrop(c), env.tint);
        ctx.drawImage(backCv, 0, 0);
        if (P.weather === 'smog') { ctx.fillStyle = rgba(mul('#b8a878', mix('#4a4a66', '#ffffff', env.day)), 0.45); ctx.fillRect(0, 0, W, H); }
        sc.emitBack && sc.emitBack(ctx);
      }
      if (!sc.outdoor) pDraw(ctx, 0);
      const tint = sc.outdoor ? env.tint : ((sc.tint && sc.tint()) || indoorTint(sc, sceneLit(sc)));
      env.lit = sceneLit(sc);
      litLayer(worldCx, worldCv, c => { c.drawImage(sc.cache, 0, 0); sc.draw && sc.draw(c, dt); }, tint);
      ctx.drawImage(worldCv, 0, 0);
      if (sc.outdoor) spawnSmog(ctx, 0, sc.hz + 30);
      sc.emit && sc.emit(ctx);
      pDraw(ctx, 1);
    }
    // vignette + stress pulse
    ctx.globalAlpha = 0.85; ctx.drawImage(vigCv, 0, 0);
    const st = P.stress || 0;
    if (st > 75) {
      const ph = (T % 1.05);
      const beat = Math.exp(-ph * ph * 90) + 0.6 * Math.exp(-(ph - 0.22) * (ph - 0.22) * 90);
      vigA = 0.55 * ((st - 75) / 25) * beat;
      ctx.globalAlpha = clamp(vigA, 0, 0.6); ctx.drawImage(vigCv, 0, 0);
    }
    ctx.globalAlpha = 1;
    if (flashA > 0) { ctx.globalAlpha = flashA; ctx.fillStyle = flashC; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; flashA = Math.max(0, flashA - dt / 0.35); }
    if (fadeA > 0) { ctx.globalAlpha = fadeA; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    syncOverlay();
  }

  function init(canvas) {
    cv = canvas; cv.width = W; cv.height = H;
    ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;
    host = cv.parentElement || document.body;
    worldCv = mk(W, H); worldCx = worldCv.getContext('2d');
    maskCv = mk(W, H); maskCx = maskCv.getContext('2d');
    backCv = mk(W, H); backCx = backCv.getContext('2d');
    skyCv = mk(W, H); skyCx = skyCv.getContext('2d'); skyImg = skyCx.createImageData(W, H);
    vigCv = mk(W, H);
    { const v = vigCv.getContext('2d'); const g = v.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, W * 0.62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(4,6,14,0.62)'); v.fillStyle = g; v.fillRect(0, 0, W, H); }
    for (const k in SC) SC[k].init && SC[k].init();
    if (layerEl && layerEl.parentNode) layerEl.parentNode.removeChild(layerEl);
    buildOverlay(); showOverlayGroup(cur); lastLayerW = -1;
    computeEnv();
  }
  function set(p) {
    if (!p) return;
    for (const k in p) if (k !== 'loc' && p[k] !== undefined && k in P) P[k] = p[k];
    if (p.loc && SC[p.loc]) {
      P.loc = p.loc;
      const target = pending || cur;
      if (p.loc !== target) { if (p.loc === cur && pending) { pending = null; } else pending = p.loc; }
    }
  }
  function flash(color) { flashC = color || '#ffffff'; flashA = 0.55; }

  return { init, set, frame, flash };
})();
