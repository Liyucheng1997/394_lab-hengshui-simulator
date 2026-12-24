import * as THREE from 'three';
import { Renderer, zoneMat } from './gfx/render.js';
import { World, seat, CR, bedPos, MYBED, DR, drawCount } from './world/world.js';
import { Crowd, OUTFIT, PART, EXPR, lookAt, noLook } from './gfx/crowd.js';
import { Audio } from './audio.js';
import { UI } from './ui.js';
import { SUBJ, SK } from './data/questions.js';
import { USELESS } from './data/text.js';
import { clamp, damp, lerp, smooth, dampAngle, rnd, pick, mulberry } from './util.js';
export const ABORT = Symbol('abort');
class Input {
  constructor(G) {
    this.G = G; this.k = {}; this.p = {}; this.dx = this.dy = 0; const cv = document.getElementById('view');
    addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') { if (e.code === 'Enter') e.target.blur(); return; } if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code) || (e.ctrlKey && 'SDAW'.includes(e.key.toUpperCase()))) e.preventDefault(); if (!e.repeat) this.p[e.code] = 1; this.k[e.code] = 1; if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat && performance.now() - (G.pausedAt || 0) > 350) G.togglePause(); } });
    addEventListener('keyup', e => { this.k[e.code] = 0; }); addEventListener('blur', () => { this.k = {}; });
    addEventListener('mousemove', e => { if (G.locked) { if (Math.abs(e.movementX) < 400) { this.dx += e.movementX; this.dy += e.movementY; } } else if (this.drag) { this.dx += e.movementX * 1.6; this.dy += e.movementY * 1.6; } });
    addEventListener('mousedown', e => { if (e.button === 2) { this.k.Mouse2 = 1; this.p.Mouse2 = 1; return; } if (e.button) return; if (G.locked) { if (G.UI.modal > 0 && !G.freeLook) G.UI.click(); else { this.p.Mouse0 = 1; this.k.Mouse0 = 1; } } else { this.drag = true; if (e.target === cv && G.playing && !G.paused) { this.p.Mouse0 = 1; this.k.Mouse0 = 1; G.lock(); } } });
    addEventListener('mouseup', e => { this.drag = false; this.k['Mouse' + e.button] = 0; }); addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('pointerlockchange', () => { const w = G.locked; G.locked = document.pointerLockElement === cv; if (w && !G.locked && G.playing && !G.paused && !G.noPauseOnce) G.togglePause(true); G.noPauseOnce = false; });
  }
  hit(...c) { for (const x of c) if (this.p[x]) { this.p[x] = 0; return true; } return false; }
  held(...c) { return c.some(x => this.k[x]); }
  eat() { this.p = {}; } end() { this.p = {}; this.dx = this.dy = 0; }
}
class Player {
  constructor(G) { this.G = G; this.x = 0; this.y = 0; this.z = 0; this.yaw = 0; this.pitch = 0; this.mode = 'none'; this.eye = 1.62; this.sta = 1; this.bob = 0; this.vx = this.vz = 0; this.lim = null; this.sh = 0; this.roll = 0; this.spd = 0; this.off = new THREE.Vector3(); }
  put(x, y, z, yaw, pitch = 0) { this.x = x; this.y = this.yv = y; this.z = z; this.yaw = yaw; this.pitch = pitch; this.vx = this.vz = 0; }
  walk() { this.mode = 'walk'; this.lim = null; this.eye = 1.62; } fix(lim) { this.mode = 'fix'; this.lim = lim || null; this.vx = this.vz = this.spd = 0; }
  update(dt) {
    const G = this.G, I = G.input, look = this.mode !== 'none' && (G.UI.modal === 0 || G.freeLook), se = .0021 * (G.opt.sens || 1);
    if (look) { this.yaw -= I.dx * se; this.pitch = clamp(this.pitch - I.dy * se, -1.45, 1.4); } if (this.lim) { const L = this.lim; this.yaw = clamp(this.yaw, L.yaw - L.yr, L.yaw + L.yr); this.pitch = clamp(this.pitch, L.p0, L.p1); }
    if (this.mode === 'walk') {
      let f = 0, r = 0; if (G.UI.modal === 0) { f = (I.held('KeyW', 'ArrowUp') ? 1 : 0) - (I.held('KeyS', 'ArrowDown') ? 1 : 0); r = (I.held('KeyD', 'ArrowRight') ? 1 : 0) - (I.held('KeyA', 'ArrowLeft') ? 1 : 0); } const l = Math.hypot(f, r) || 1; const want = I.held('ShiftLeft', 'ShiftRight') && f > 0 && this.sta > .02 && !this.tired; this.run = want && (f || r); if (this.run) { this.sta = Math.max(0, this.sta - dt * (.10 + .06 * (1 - G.S.en / 100))); if (this.sta <= .02) this.tired = true; } else { this.sta = Math.min(1, this.sta + dt * .16); if (this.sta > .3) this.tired = false; }
      const sp = (this.run ? 5.7 : 2.6) * (this.slow || 1) * (.86 + .14 * Math.min(1, G.S.en / 50)), sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), tx = (-sy * f + cy * r) / l * sp, tz = (-cy * f - sy * r) / l * sp; this.vx = damp(this.vx, tx, 11, dt); this.vz = damp(this.vz, tz, 11, dt); const q = { x: this.x + this.vx * dt, z: this.z + this.vz * dt }; G.W.collide(q, .24, this.y); this.spd = Math.hypot(q.x - this.x, q.z - this.z) / Math.max(dt, .001); this.x = q.x; this.z = q.z; this.y = G.W.groundY(this.x, this.z, this.y); this.yv = damp(this.yv, this.y, 14, dt);
      const st = this.spd > .4 ? (this.run ? 2.75 : 1.85) : 0; const pb = this.bob; this.bob += st * dt; if (Math.floor(pb) !== Math.floor(this.bob)) { G.A.step(this.run, this.y > 1 ? .6 : 0); if (G.S) G.S.st.steps++; }
    }
    const c = G.cam, b = this.mode === 'walk' ? Math.min(1, this.spd / 2) * (this.run ? .055 : .028) : 0, ph = this.bob * Math.PI; this.sh = Math.max(0, this.sh - dt * 2.4); const s = this.sh * this.sh * .05;
    c.position.set(this.x + this.off.x + Math.cos(this.yaw) * Math.sin(ph) * b * .5 + rnd(-s, s), this.yv + this.eye + this.off.y + Math.abs(Math.sin(ph)) * b + rnd(-s, s), this.z + this.off.z - Math.sin(this.yaw) * Math.sin(ph) * b * .5); c.rotation.set(this.pitch + rnd(-s, s) * .4, this.yaw, this.roll + Math.sin(ph) * b * .09, 'YXZ'); const fv = (G.fov || 66) + (this.run && this.spd > 3 ? 7 : 0); if (Math.abs(c.fov - fv) > .05) { c.fov = damp(c.fov, fv, 7, dt); c.updateProjectionMatrix(); } c.updateMatrixWorld();
  }
  fwd(v) { return v.set(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch)); }
}
export const DAY = (d) => Math.round((Date.UTC(2029, 5, 7) - Date.UTC(...d)) / 864e5);
export class Game {
  constructor() { this.opt = { sens: 1, q: 2, master: .8, music: .6, voice: 1, ...JSON.parse(localStorage.getItem('hs2opt') || '{}') }; this.meta = { useless: [], ends: [], ch: 0, ...JSON.parse(localStorage.getItem('hs2meta') || '{}') }; this.min = 330; this.rate = 0; this.loops = new Set(); this.hooks = new Set(); this.playing = false; this.paused = false; this.locked = false; this.S = null; this.fade = 1; this.fadeTo = 1; this.t = 0; this.fov = 66; this.scale = 1; this.speed = 1; }
  async init(prog) {
    const R = this.R = new Renderer(document.getElementById('view')); this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(66, 1.7, .04, 1500); R.quality = this.opt.q; R.setQuality(this.opt.q); R.attach(this.scene, this.cam); this.scene.add(this.cam);
    this.A = new Audio(); this.applyOpt(); this.UI = new UI(this); this.input = new Input(this); this.P = new Player(this); this.W = new World(this.scene, R); await this.W.build(p => prog(p * .55)); this.C = new Crowd(this.scene); zoneMat(this.C.mat); await this.C.build(p => prog(.55 + p * .42)); this.C.lodScale = [.6, .8, 1, 1.25][this.opt.q];
    // 雾里的月亮
    const mc = document.createElement('canvas'); mc.width = mc.height = 128; const g = mc.getContext('2d'), gr = g.createRadialGradient(64, 64, 8, 64, 64, 62); gr.addColorStop(0, 'rgba(255,240,205,.20)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(255,247,226,1)'; g.beginPath(); g.arc(64, 64, 25, .35, Math.PI + .35); g.quadraticCurveTo(58, 80, 64 + 25 * Math.cos(.35), 64 + 25 * Math.sin(.35)); g.fill(); this.moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(mc), transparent: true, fog: false, depthWrite: false })); this.moon.scale.setScalar(64); this.scene.add(this.moon);
    addEventListener('resize', () => R.resize()); document.addEventListener('visibilitychange', () => { if (document.hidden && this.playing && !this.paused) this.togglePause(true); }); this.last = performance.now(); this.slowT = 0; this.ema = .016; const tick = n => { requestAnimationFrame(tick); const raw = Math.min(.2, (n - this.last) / 1000); if (this.playing && !this.paused && !this.manual && !document.hidden) { this.ema += (raw - this.ema) * .05; this.slowT = this.ema > .031 ? this.slowT + raw : 0; if (this.slowT > 4 && this.opt.q > 0) { this.slowT = -4; this.opt.q--; R.setQuality(this.opt.q); this.C.lodScale = [.6, .8, 1, 1.25][this.opt.q]; this.applyOpt(); this.UI.toast('画面有点吃力，已自动降低一档画质'); } } if (!this.manual) this.frame(Math.min(.05, (n - this.last) / 1000)); this.last = n; }; requestAnimationFrame(tick); prog(1);
  }
  applyOpt() { Object.assign(this.A.vol, { master: this.opt.master, music: this.opt.music, voice: this.opt.voice }); this.A.apply(); localStorage.setItem('hs2opt', JSON.stringify(this.opt)); }
  lock() { const c = document.getElementById('view'); if (!this.locked && !this.touch) { try { const p = c.requestPointerLock(); p?.catch?.(() => { }); } catch { } } }
  unlock() { if (this.locked) { this.noPauseOnce = true; document.exitPointerLock(); } }
  // ── 协程 ──
  loop(fn) { return new Promise((res, rej) => { this.loops.add({ fn, res, rej }); }); }
  wait(s) { let t = 0; return this.loop(dt => (t += dt) >= s); }
  abort() { const l = [...this.loops]; this.loops.clear(); this.hooks.clear(); l.forEach(x => x.rej(ABORT)); }
  hook(f) { this.hooks.add(f); return () => this.hooks.delete(f); }
  tween(s, f) { let t = 0; return this.loop(dt => { t += dt; const k = clamp(t / s); f(k * k * (3 - 2 * k), k); return k >= 1; }); }
  async fadeOut(s = .45) { this.fadeTo = 1; this.fadeS = 1 / s; await this.wait(s + .05); } async fadeIn(s = .6) { this.fadeTo = 0; this.fadeS = 1 / s; await this.wait(s * .6); }
  frame(dt) {
    dt *= this.speed; if (!this.paused) {
      this.t += dt; if (this.rate) this.min += this.rate * dt / 60;
      for (const l of [...this.loops]) { let d; try { d = l.fn(dt); } catch (e) { this.loops.delete(l); l.rej(e); continue; } if (d) { this.loops.delete(l); l.res(); } } for (const h of [...this.hooks]) h(dt);
      if (this.locked && this.UI.modal > 0 && !this.freeLook) this.UI.move(this.input.dx, this.input.dy); this.P.update(dt); this.mood(dt);
      this.fade += clamp(this.fadeTo - this.fade, -dt * (this.fadeS || 2), dt * (this.fadeS || 2)); this.R.fx.fade = this.fade; this.W.update(dt, this.t, this.cam, this.min); this.C.update(dt, this.cam); const m = this.W.sky; this.moon.visible = m.weather !== 'snow' && this.min > 325 && this.min < 420; if (this.moon.visible) { this.moon.position.set(this.cam.position.x + 420, 330, this.cam.position.z - 60); this.moon.material.opacity = clamp(1.3 - m.day * 1.6); }
      this.R.fx.exposure = damp(this.R.fx.exposure, m.expo * (this.ex || 1), 3, dt); this.R.render(dt);
    } this.UI.tick(dt); this.input.end();
  }
  mood(dt) { const f = this.R.fx, S = this.S, k = S ? S.sp / 100 : .8; f.sat = damp(f.sat, this.satO ?? lerp(.10, 1.02, smooth(.02, .7, k)), 1.6, dt); f.vig = damp(f.vig, lerp(.75, .32, smooth(0, .5, k)), 2, dt); this.C.U.uFaceless.value = damp(this.C.U.uFaceless.value, S && !this.faces ? smooth(.42, .06, k) * .96 : 0, 1.5, dt); f.red = damp(f.red, 0, 1.6, dt); f.flash = damp(f.flash, 0, 5, dt); f.aber = damp(f.aber, S ? .25 + .9 * smooth(.3, 0, S.en / 100) : .2, 2, dt); }
  togglePause(on) { if (!this.playing) return; const v = on ?? !this.paused; if (v === this.paused) return; if (v) { this.paused = true; this.pausedAt = performance.now(); this.A.suspend(true); this.unlock(); this.onPause?.(true); } else { this.paused = false; this.A.suspend(false); this.last = performance.now(); this.onPause?.(false); this.lock(); } }
  // ── 状态 ──
  newState(o) { return { name: '小衡', g: 'boy', org: 0, ch: 0, ph: 0, en: 82, sp: 72, dq: 0, k: { chi: 44, math: 44, eng: 42, sci: 42 }, rel: { desk: 0, room: 0, han: 0, mom: 0 }, fl: {}, ul: [], ranks: [], st: { run: 0, sleep: 0, q: 0, ok: 0, caught: 0, steps: 0, shout: 0, silent: 0, call: 0, light: 0 }, ...o }; }
  save() { localStorage.setItem('hs2save', JSON.stringify(this.S)); } saveMeta() { localStorage.setItem('hs2meta', JSON.stringify(this.meta)); }
  en(d) { this.S.en = clamp(this.S.en + d, 0, 100); } sp(d) { this.S.sp = clamp(this.S.sp + d, 0, 100); } know(s, d) { this.S.k[s] = clamp(this.S.k[s] + d * (1.25 - this.S.k[s] / 130), 0, 100); }
  ded(n, why, v = true) { const S = this.S; S.dq = Math.min(10, S.dq + n); S.st.caught++; this.sp(-3 * n); this.A.stamp(); this.R.fx.red = 1; this.P.sh = .6; this.UI.toast(`量化 −${n} · ${why}`, 'bad', 3.4); this.UI.dq(S.dq); if (v) this.A.say('dean_cut', { v: .8, delay: .5 }); }
  useless(id) { const S = this.S, u = USELESS.find(x => x.id === id); if (S.ul.includes(id)) return false; S.ul.push(id); if (!this.meta.useless.includes(id)) { this.meta.useless.push(id); this.saveMeta(); } this.sp(u.sp || 12); this.A.coin(); this.UI.toast(`无用的瞬间 · ${u.n}　心气 +${u.sp || 12}`, 'gold', 5); this.UI.sub(u.t, 7); return true; }
  get mate() { return this.S.g === 'girl' ? '陈静' : '陈默'; } get room() { return this.S.g === 'girl' ? '张悦' : '张浩'; } get ta() { return this.S.g === 'girl' ? '她' : '他'; }
  score(rand = true, perf = 1) { const S = this.S; let t = 0; const o = {}; for (const s of SK) { const f = SUBJ[s].full, b = .36 + .60 * Math.pow(S.k[s] / 100, .92), v = b * (.80 + .20 * perf) * (rand ? 1 + (Math.random() - .5) * .03 : 1); o[s] = Math.round(clamp(v, 0, .985) * f); t += o[s]; } o.total = t; return o; }
  rank(t) { const z = (t - 490 - 17 * this.S.ch) / 50, a = 1 / (1 + Math.exp(1.702 * z)); return Math.max(1, Math.min(1632, Math.round(1 + a * 1640 - 2))); }
  // ── 场景 ──
  async set(o, fade = true) {
    if (fade) await this.fadeOut(.4); const W = this.W, C = this.C; this.hooks.clear(); this.freeLook = false; this.satO = undefined; this.ex = 1; this.faces = false; this.UI.clear(); C.agents = []; this.me = null; this.R.fx.lids = 1; this.R.fx.blur = 0; W.tent.visible = false; W.spot.intensity = W.spot2.intensity = W.pt.intensity = 0; this.P.off.set(0, 0, 0); this.P.roll = 0; this.fov = 66; this.P.slow = 1; W.flicker = 1; W.fansOn = false; this.rate = 0; for (const d in W.doors) W.setDoor(d, 0);
    this.min = o.min; const n = o.min % 1440 < 380 || o.min % 1440 > 1090; if (o.season) W.setSeason(o.season); W.setSnow(o.snow ? 1 : 0); W.sky.setFall(o.fall || null); const li = W.sky.pU; if (o.loc === 'class') { li.lo.value.set(-.1, 3.5, -.2); li.hi.value.set(11.7, 7, 8.5); } else if (o.loc === 'dorm') { li.lo.value.set(-92, -1, -75); li.hi.value.set(-52, 20, -45); } else if (o.loc === 'dash') { li.lo.value.set(-40, -1, -2.6); li.hi.value.set(92, 20, 8.6); } else { li.lo.value.set(1, 1, 1); li.hi.value.set(-1, -1, -1); }
    W.show({ class: o.loc === 'class' || o.loc === 'dash' || o.loc === 'title', campus: true, dorm: o.loc === 'dorm', cant: o.loc === 'dash' }); W.setLamps({ class: 1, dorm: 1, dcorr: 1, cant: 1, stair: 1, field: n ? 1 : 0, win: 1, ...(o.lamps || {}) }); const lm = o.lampMode ?? (n && ['class', 'dorm'].includes(o.loc) ? o.loc : null); W.lampMode(lm); W.sky.range = { field: 46, dash: 34 }[o.loc] || 24; W.setTime(o.min, { weather: o.weather || 'clear', season: o.season || 'summer', lamp: W.sky.lamp }); this.R.fx.exposure = W.sky.expo; this.C.hidden.clear();
    this.A.ambient(o.amb || {}); this.UI.show(true); this.UI.phase(o.name || '', o.sub || ''); this.UI.dq(this.S.dq); this.dayN !== undefined && this.UI.days(this.dayN); drawCount(W, Math.max(0, this.dayN ?? 280)); this.outfit = o.outfit ?? this.outfit ?? 0; o.after && await o.after(); if (fade) this.fadeIn(.7);
  }
  // 全班就座
  popClass({ clip = 'sitWrite', expr, me = 'sitWrite', skip = [], stand } = {}) {
    const C = this.C, of = this.outfit; this.mates = []; const r = mulberry(99); for (const s of this.W.seats) { if (s.r === 5 && s.c === 1) continue; const k = r() < .46 ? 'girl' : 'boy', desk = s.r === 5 && s.c === 0, rm = s.r === 3 && s.c === 3; const a = C.add({ kind: desk || rm ? this.S.g : k, x: s.x + (stand ? .02 : 0), y: s.y, z: s.z, ry: -Math.PI / 2, zone: 'class', clip: typeof clip === 'function' ? clip(r) : clip, rate: .8 + r() * .45, seed: desk ? .62 : rm ? .27 : r(), outfit: of, parts: (r() < .45 ? PART.GLASSES : 0) | PART.PEN, r: s.r, c: s.c, expr: expr ?? EXPR.OPEN, eye: 1.2 }); a.base = a.clip; if (s.c <= 2 && s.r >= 1 && s.r <= 4 && (a.clip === 'sitListen' || a.clip === 'sitNod')) a.clip = 'sitWrite'; if (skip.includes(s.r * 8 + s.c)) a.visible = false; if (desk) { this.desk = a; a.parts |= PART.GLASSES; } if (rm) this.roomie = a; this.mates.push(a); }
    if (me) { const s = seat(5, 1); this.me = C.add({ kind: this.S.g, x: s.x, y: s.y, z: s.z, ry: -Math.PI / 2, zone: 'class', clip: me, outfit: of, parts: PART.NOHEAD | PART.PEN, lod: 0, s: 1, w: 1, seed: .4, skin: .15 }); }
  }
  sit(yr = 2.0) { const s = seat(5, 1); this.P.put(s.x - .10, s.y, s.z, Math.PI / 2, -.12); this.P.eye = 1.19; this.P.fix({ yaw: Math.PI / 2, yr, p0: -1.25, p1: .7 }); this.fov = 62; }
  han(o = {}) { return this.hanA = this.C.add({ kind: 'man', outfit: OUTFIT.TEACHER, x: .95, y: CR.y + .16, z: 3.4, ry: Math.PI / 2, clip: 'teach', zone: 'class', parts: PART.GLASSES, seed: .31, hair: .2, skin: .3, s: 1.0, w: 1.04, expr: EXPR.STERN, ...o }); }
  // 沿路径走的角色；返回是否到达
  go(a, path, sp, dt, clip) { if (!path.length) return true; const [x, z] = path[0], dx = x - a.x, dz = z - a.z, d = Math.hypot(dx, dz), st = sp * dt; if (d <= st) { a.x = x; a.z = z; path.shift(); return !path.length; } a.x += dx / d * st; a.z += dz / d * st; a.ry = dampAngle(a.ry, Math.atan2(dx, dz), 9, dt); if (clip) { this.C.play(a, clip, .2); a.rate = sp / { walk: 1.46, run: 3.3, patrol: 1.12, tray: 1.46, jog: 1.85 }[clip] || 1; } return false; }
  // 交互点：items [{x,y,z,r,label,hold,ok,fn}]
  near(items, dt) {
    const P = this.P, v = this._v ||= new THREE.Vector3(), f = P.fwd(this._f ||= new THREE.Vector3()); let best = null, bs = .55; if (this.UI.modal > 0) { this.UI.prompt(); return; }
    for (const i of items) { if (i.done || (i.ok && !i.ok())) continue; v.set(i.x, i.y ?? 1, i.z).sub(this.cam.position); const d = v.length(); if (d > (i.r || 1.7)) continue; const s = v.dot(f) / d + (d < .8 ? .3 : 0); if (s > bs) { bs = s; best = i; } } if (!best) { this.UI.prompt(); this.hold = 0; return; }
    if (best !== this.hi) { this.hi = best; this.hold = 0; } const need = best.time || 0; if (need) { if (this.input.held('KeyE', 'Mouse0')) { this.hold += dt; best.tick && best.tick(this.hold / need); if (this.hold >= need) { this.hold = 0; this.input.eat(); best.fn(best); this.hi = null; } } else this.hold = Math.max(0, this.hold - dt * 2); } else if (this.input.hit('KeyE', 'Mouse0')) best.fn(best); this.UI.prompt('E', (need ? '按住 ' : '') + best.label, need ? this.hold / need : 0);
  }
  // 困意
  sleepy(o = {}) { return { v: o.v ?? clamp(.45 - this.S.en / 200), rate: o.rate ?? 1, t: 0, out: 0, upd: (function (G) { return function (dt) { this.t += dt; const f = G.R.fx; if (this.out > 0) { this.out -= dt; f.lids = damp(f.lids, 0, 9, dt); f.blur = 1; if (this.out <= 0) { this.v = .35; return 'wake'; } return 'out'; } this.v = clamp(this.v + dt * .021 * this.rate * (1.75 - G.S.en / 80), 0, 1.02); if (this.v >= 1) { this.out = 2.6; return 'fall'; } const s = smooth(.42, 1, this.v), bl = Math.max(0, Math.sin(this.t * (1.1 + s)) - (1 - s * .9)) * s * 2.2; f.lids = damp(f.lids, clamp(1 - s * .56 - bl), 7, dt); f.blur = damp(f.blur, s * .85, 4, dt); G.P.off.y = -s * .035 * (1 + Math.sin(this.t * .9)); return ''; }; })(this), pinch: (function (G) { return function () { if (this.out > 0) return; this.v = Math.max(0, this.v - .42); G.P.sh = .5; G.sp(-.6); G.R.fx.red = .5; G.A.nz({ f: 500, v: .2, d: .08 }); }; })(this) }; }
}
export { lookAt, noLook, OUTFIT, PART, EXPR };
