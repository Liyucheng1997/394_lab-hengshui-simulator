// 动画片段：pose(t) 循环 → 骨骼矩阵纹理
import * as THREE from 'three';
import { fk, skinMatrices, NB, BONES } from './human.js';
import { TAU } from '../util.js';
const S = Math.sin, C = Math.cos, mx = Math.max;
function mk(o) { // ua/fa/hd/th/sh/ft 为左右对称简写
  const p = { root: o.root || [0, 0, 0] };
  for (const k of ['hips', 'spine', 'chest', 'neck', 'head']) if (o[k]) p[k] = o[k];
  for (const k of ['ua', 'fa', 'hd', 'th', 'sh', 'ft']) {
    const s = o[k] || [0, 0, 0]; p[k + 'L'] = o[k + 'L'] || s; p[k + 'R'] = o[k + 'R'] || [s[0], -s[1], -s[2]];
  }
  return p;
}
function ground(p, lift = 0) { const W = fk(p), a = W[13].elements[13], b = W[16].elements[13]; p.root = [p.root[0], p.root[1] - Math.min(a, b) + .08 + lift, p.root[2]]; return p; }
const gait = (A, K, base, off, ft) => ph => { const f = ph, th = -A * S(f) - off, kn = base + K * Math.pow(mx(0, C(f + .45)), 1.5); return { th, kn, ft: -(th + kn) * ft + .25 * mx(0, -S(f)) }; };
const SIT = { root: [0, -.385, 0], th: [-1.5, 0, .10], sh: [1.42, 0, -.06], ft: [.08, 0, 0] };
// 手腕 IK：只解一次，动画在其上叠加偏移
const ikCache = {};
function reach(key, p, L, R) {
  if (!ikCache[key]) { const out = {}; for (const [s, T] of [['L', L], ['R', R]]) { if (!T) continue; const wi = s === 'L' ? 7 : 10, v = [...(p['ua' + s]), ...(p['fa' + s])], v0 = v.slice(), q = { ...p };
    const cost = () => { q['ua' + s] = v.slice(0, 3); q['fa' + s] = v.slice(3); const W = fk(q), e = W[wi].elements, el = W[wi - 1].elements; let c = (e[12] - T[0]) ** 2 + (e[13] - T[1]) ** 2 + (e[14] - T[2]) ** 2 + .4 * mx(0, (T[3] ?? .795) - el[13]) ** 2; for (let i = 0; i < 6; i++) c += .00008 * (v[i] - v0[i]) ** 2; return c; };
    let st = .3, best = cost(); while (st > .003) { let imp = false; for (const i of [0, 1, 2, 3, 5]) for (const d of [st, -st]) { v[i] += d; const c = cost(); if (c < best - 1e-9) { best = c; imp = true; } else v[i] -= d; } if (!imp) st *= .5; }
    out[s] = v.map((x, i) => x - v0[i]); } ikCache[key] = out; }
  for (const s of ['L', 'R']) { const d = ikCache[key][s]; if (d) { p['ua' + s] = p['ua' + s].map((x, i) => x + d[i]); p['fa' + s] = p['fa' + s].map((x, i) => x + d[i + 3]); } } return p;
}
const sit = (o, k, L, R) => { const p = mk({ ...SIT, ...o }); return k ? reach(k, p, L, R) : p; };

export const CLIPS = {
  idle: { d: 4, f: t => mk({ root: [0, -.004, 0], spine: [.02, 0, 0], chest: [.02 + .012 * S(t * TAU), 0, 0], neck: [.05, 0, 0], head: [.02, .06 * S(t * TAU), 0], ua: [.04, 0, .11], fa: [-.18, 0, 0], thL: [0, 0, .04], thR: [0, 0, -.04] }) },
  stand: { d: 4, f: t => mk({ chest: [-.02 + .008 * S(t * TAU), 0, 0], ua: [.03, 0, .08], fa: [-.06, 0, 0], thL: [0, 0, .02], thR: [0, 0, -.02] }) },
  walk: { d: 1, f: t => { const f = t * TAU, g = gait(.44, .85, .1, .02, .62), l = g(f), r = g(f + Math.PI); return ground(mk({ hips: [.03, .09 * S(f), .02 * S(f)], spine: [.02, -.08 * S(f), 0], chest: [.02, -.1 * S(f), 0], uaL: [.42 * S(f), 0, .10], uaR: [-.42 * S(f), 0, -.10], faL: [-.3 - .16 * mx(0, -S(f)), 0, 0], faR: [-.3 - .16 * mx(0, S(f)), 0, 0], thL: [l.th, 0, .02], shL: [l.kn, 0, 0], ftL: [l.ft, 0, 0], thR: [r.th, 0, -.02], shR: [r.kn, 0, 0], ftR: [r.ft, 0, 0] })); } },
  run: { d: 1, f: t => { const f = t * TAU, g = gait(.78, 1.55, .28, .2, .42), l = g(f), r = g(f + Math.PI); return ground(mk({ hips: [.16, .14 * S(f), 0], spine: [.08, -.14 * S(f), 0], chest: [.05, -.18 * S(f), 0], neck: [-.12, 0, 0], head: [-.08, .06 * S(f), 0], uaL: [.95 * S(f) + .12, 0, .16], uaR: [-.95 * S(f) + .12, 0, -.16], faL: [-1.55, -.25, 0], faR: [-1.55, .25, 0], thL: [l.th, 0, .02], shL: [l.kn, 0, 0], ftL: [l.ft, 0, 0], thR: [r.th, 0, -.02], shR: [r.kn, 0, 0], ftR: [r.ft, 0, 0] }), .055 * (1 - Math.abs(C(f)) ** .8) + .01); } },
  jog: { d: 1, f: t => { const f = t * TAU, g = gait(.40, 1.05, .16, .12, .5), l = g(f), r = g(f + Math.PI); return ground(mk({ hips: [.07, .07 * S(f), 0], spine: [.03, -.07 * S(f), 0], chest: [.02, -.09 * S(f), 0], uaL: [.5 * S(f) + .12, 0, .13], uaR: [-.5 * S(f) + .12, 0, -.13], faL: [-1.6, -.3, 0], faR: [-1.6, .3, 0], thL: [l.th, 0, .02], shL: [l.kn, 0, 0], ftL: [l.ft, 0, 0], thR: [r.th, 0, -.02], shR: [r.kn, 0, 0], ftR: [r.ft, 0, 0] }), .035 * (1 - Math.abs(C(f)) ** .8) + .005); } },
  patrol: { d: 1, f: t => { const f = t * TAU, g = gait(.34, .7, .08, .02, .62), l = g(f), r = g(f + Math.PI); return ground(mk({ hips: [-.02, .06 * S(f), .02 * S(f)], chest: [-.05, -.05 * S(f), 0], neck: [.04, 0, 0], ua: [.62, 0, .26], fa: [-.62, 0, -1.0], thL: [l.th, 0, .03], shL: [l.kn, 0, 0], ftL: [l.ft, 0, 0], thR: [r.th, 0, -.03], shR: [r.kn, 0, 0], ftR: [r.ft, 0, 0] })); } },
  handsback: { d: 4, f: t => mk({ chest: [-.05 + .01 * S(t * TAU), 0, 0], neck: [.06, 0, 0], head: [.04, .22 * S(t * TAU), 0], ua: [.62, 0, .26], fa: [-.62, 0, -1.0], th: [0, 0, .05] }) },
  sitWrite: { d: 3, f: t => { const f = t * TAU; return sit({ hips: [.10, 0, 0], spine: [.16, 0, 0], chest: [.16 + .008 * S(f), -.04, 0], neck: [.30, 0, 0], head: [.30 + .03 * S(f), .07 + .02 * S(f * 2), .05], uaL: [-.62, 0, .30], faL: [-1.02, 0, -.62], hdL: [.1, 0, 0], uaR: [-.60 + .012 * S(f * 3), 0, -.28], faR: [-1.0, 0, .42 + .06 * S(f)], hdR: [.12 + .06 * S(f * 9), 0, .07 * S(f * 11)] }, 'w', [.17, .80, .36], [-.12, .80, .39]); } },
  sitListen: { d: 5, f: t => { const f = t * TAU; return sit({ hips: [.02, 0, 0], spine: [.05, 0, 0], chest: [.05 + .01 * S(f), 0, 0], neck: [.0, 0, 0], head: [-.04, .05 * S(f), 0], uaL: [-.72, 0, .16], faL: [-.88, 0, -1.0], uaR: [-.68, 0, -.16], faR: [-.88, 0, 1.0] }, 'l', [-.03, .80, .36], [.05, .81, .42]); } },
  sitRead: { d: 2.2, f: t => { const f = t * TAU; return sit({ hips: [.02 + .03 * S(f), 0, 0], spine: [.04, 0, 0], chest: [.04, 0, .03 * S(f)], neck: [.08, 0, 0], head: [.12 + .05 * S(f * 2), .03, 0], uaL: [-.75, 0, .10], faL: [-1.35, 0, -.35], uaR: [-.75, 0, -.10], faR: [-1.35, 0, .35] }); } },
  sitDoze: { d: 5, f: t => { const f = t * TAU; return sit({ root: [0, -.385, 0], hips: [.27, 0, 0], spine: [.30, 0, 0], chest: [.28 + .015 * S(f), 0, 0], neck: [.40, .3, 0], head: [.30, .7, .1], uaL: [-1.45, 0, .32], faL: [-.72, 0, -1.25], uaR: [-1.45, 0, -.32], faR: [-.72, 0, 1.25] }, 'd', [-.10, .80, .43], [.12, .81, .49]); } },
  sitNod: { d: 4, f: t => { const f = t * TAU, k = Math.pow(.5 - .5 * C(f), 2); return sit({ hips: [.05, 0, 0], spine: [.10, 0, 0], chest: [.12, 0, 0], neck: [.18 + .35 * k, 0, .04], head: [.12 + .38 * k, 0, .08], uaL: [-.62, 0, .22], faL: [-1.02, 0, -.8], uaR: [-.60, 0, -.22], faR: [-1.0, 0, .6] }, 'n', [.14, .80, .36], [-.10, .80, .38]); } },
  sitEat: { d: 1.4, f: t => { const f = t * TAU, k = .5 + .5 * S(f); return sit({ hips: [.16, 0, 0], spine: [.2, 0, 0], chest: [.18, 0, 0], neck: [.2, 0, 0], head: [.25 - .1 * k, 0, 0], uaL: [-.62, 0, .26], faL: [-1.05, 0, -.7], uaR: [-.62 - .28 * k, 0, -.3], faR: [-1.05 - .72 * k, 0, .55], hdR: [-.2 * k, 0, 0] }, 'e', [.15, .80, .37], [-.12, .84, .36]); } },
  sitLookSide: { d: 4, f: t => sit({ spine: [.06, .15, 0], chest: [.05, .25, 0], neck: [.02, .3, 0], head: [-.05, .35 + .04 * S(t * TAU), 0], uaL: [-.7, 0, .16], faL: [-.88, 0, -.9], uaR: [-.66, 0, -.16], faR: [-.9, 0, .9] }, 'k', [.10, .80, .36], [-.12, .80, .36]) },
  sitCry: { d: 2.4, f: t => { const f = t * TAU; return sit({ hips: [.12, 0, 0], spine: [.2, 0, 0], chest: [.24 + .02 * S(f * 2), 0, 0], neck: [.4, 0, 0], head: [.45, 0, 0], ua: [-1.0, 0, .14], fa: [-1.75, 0, -.42] }, 'c', [.07, 1.02, .30], [-.07, 1.02, .30]); } },
  standRead: { d: 2, f: t => { const f = t * TAU; return mk({ spine: [.01, 0, 0], chest: [.03, 0, .025 * S(f)], neck: [.14, 0, 0], head: [.14 + .05 * S(f * 2), 0, 0], uaL: [-.42, 0, .1], faL: [-1.5, 0, -.42], uaR: [-.42, 0, -.1], faR: [-1.5, 0, .42], th: [0, 0, .03] }); } },
  teach: { d: 6, f: t => { const f = t * TAU; return mk({ spine: [.02, .08 * S(f), 0], chest: [.02, .1 * S(f), 0], neck: [.05, 0, 0], head: [.04, .18 * S(f), 0], uaL: [-.35, 0, .16], faL: [-1.25, 0, -.35], uaR: [-.75 - .32 * S(f * 2), 0, -.35], faR: [-1.05 + .35 * S(f * 3), 0, .2], hdR: [0, 0, .2 * S(f * 2)], th: [0, 0, .05] }); } },
  board: { d: 2.4, f: t => { const f = t * TAU; return mk({ chest: [-.03, -.1, 0], neck: [-.08, 0, 0], head: [-.1, .05, 0], ua: [.05, 0, .12], uaR: [-2.0 + .06 * S(f * 2), 0, -.12 + .1 * S(f)], faR: [-.62 + .06 * S(f * 5), 0, .1], fa: [-.4, 0, 0], th: [0, 0, .04] }); } },
  point: { d: 3, f: t => mk({ hips: [.03, 0, 0], chest: [.05, .15, 0], neck: [.05, 0, 0], ua: [.1, 0, .14], fa: [-.5, 0, 0], uaR: [-1.48, .25, -.1], faR: [-.12 + .05 * S(t * TAU), 0, 0], th: [0, 0, .05] }) },
  peek: { d: 5, f: t => mk({ hips: [.06, 0, 0], spine: [.05, 0, 0], chest: [.05, 0, 0], neck: [.08, 0, 0], head: [.05, .3 * S(t * TAU), 0], ua: [.62, 0, .26], fa: [-.62, 0, -1.0], th: [-.05, 0, .05] }) },
  fist: { d: .8, f: t => { const k = S(t * TAU); return mk({ chest: [-.08, .05, 0], neck: [-.1, 0, 0], head: [-.14, 0, 0], ua: [.05, 0, .1], fa: [-.12, 0, 0], uaR: [-2.7 - .22 * k, 0, -.18], faR: [-.45 - .5 * mx(0, -k), 0, 0], th: [0, 0, .06] }); } },
  oath: { d: 4, f: t => mk({ chest: [-.05 + .01 * S(t * TAU), 0, 0], neck: [-.04, 0, 0], ua: [.03, 0, .08], fa: [-.06, 0, 0], uaR: [-.55, 0, -.95], faR: [-2.15, 0, .15], th: [0, 0, .03] }) },
  cheer: { d: .9, f: t => { const k = S(t * TAU); return ground(mk({ chest: [-.1, 0, 0], head: [-.2, 0, 0], uaL: [-2.75 + .2 * k, 0, .35], uaR: [-2.75 - .2 * k, 0, -.35], fa: [-.35, 0, 0], th: [-.12 - .1 * k, 0, .06], sh: [.25 + .2 * k, 0, 0] }), .06 * mx(0, -k)); } },
  tray: { d: 1, f: t => { const p = CLIPS.walk.f(t); p.uaL = [-.35, 0, .12]; p.uaR = [-.35, 0, -.12]; p.faL = [-1.22, 0, -.12]; p.faR = [-1.22, 0, .12]; return p; } },
  trayStand: { d: 4, f: t => mk({ neck: [.12, 0, 0], head: [.05, .1 * S(t * TAU), 0], ua: [-.35, 0, .12], fa: [-1.22, 0, -.12], th: [0, 0, .03] }) },
  serve: { d: 2.2, f: t => { const f = t * TAU; return mk({ spine: [.14, 0, 0], chest: [.12, .12 * S(f), 0], neck: [.15, 0, 0], ua: [-.45, 0, .16], fa: [-.95, 0, -.15], uaR: [-.75 + .25 * S(f), 0, -.25], faR: [-.8 + .3 * C(f), 0, .1], th: [0, 0, .04] }); } },
  phone: { d: 5, f: t => mk({ chest: [.05, 0, 0], neck: [.15, 0, 0], head: [.12, 0, -.12], ua: [.04, 0, .1], fa: [-.2, 0, 0], uaR: [-1.0, 0, -.42], faR: [-2.28, 0, .30], th: [0, 0, .03] }) },
  lie: { d: 5, f: t => mk({ root: [0, -.80, -.93], hips: [-Math.PI / 2, 0, 0], chest: [.03 + .015 * S(t * TAU), 0, 0], neck: [.15, 0, 0], ua: [-.12, 0, .16], fa: [-.75, 0, -.5], th: [-.02, 0, .06] }) },
  lieSide: { d: 5, f: t => mk({ root: [0, -.78, -.93], hips: [-Math.PI / 2, -1.35, 0], spine: [.15, 0, 0], chest: [.12 + .015 * S(t * TAU), 0, 0], neck: [.2, 0, 0], ua: [-.9, 0, .1], fa: [-1.5, 0, 0], th: [-.85, 0, 0], sh: [1.2, 0, 0] }) },
  sitBed: { d: 5, f: t => sit({ root: [0, -.40, 0], hips: [.05, 0, 0], spine: [.25, 0, 0], chest: [.22 + .01 * S(t * TAU), 0, 0], neck: [.25, 0, 0], head: [.2, 0, 0], ua: [-.42, 0, .1], fa: [-.7, 0, -.25] }) },
  bow: { d: 4, f: t => mk({ spine: [.12, 0, 0], chest: [.12, 0, 0], neck: [.45, 0, 0], head: [.35 + .03 * S(t * TAU), 0, 0], ua: [-.05, 0, .06], fa: [-.45, 0, -.45], th: [0, 0, .02] }) },
  wash: { d: 1.2, f: t => { const k = S(t * TAU); return mk({ hips: [.22, 0, 0], spine: [.2, 0, 0], chest: [.15, 0, 0], neck: [.1, 0, 0], ua: [-.4, 0, .1], fa: [-1.3, 0, -.3], uaR: [-.75, 0, -.35], faR: [-1.9 + .1 * k, 0, .4 + .1 * k], th: [-.15, 0, .04], sh: [.05, 0, 0] }); } },
};
const N = 32;
export function buildClipTexture() {
  const names = Object.keys(CLIPS), rows = names.length * (N + 1), W = NB * 3, data = new Float32Array(W * rows * 4), info = {};
  names.forEach((n, k) => { info[n] = { start: k * (N + 1), n: N, d: CLIPS[n].d }; for (let i = 0; i <= N; i++) skinMatrices(CLIPS[n].f(i === N ? 0 : i / N), data, (k * (N + 1) + i) * W * 4); });
  const tex = new THREE.DataTexture(data, W, rows, THREE.RGBAFormat, THREE.FloatType); tex.needsUpdate = true;
  return { tex, info };
}
export function headPos(clip, t) { const W = fk(CLIPS[clip].f(t)); return new THREE.Vector3(0, .105, .055).applyMatrix4(W[4]); }
