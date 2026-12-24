// 程序化人物：SDF 雕刻 → surface nets 网格化 → 骨骼权重
import * as THREE from 'three';
import { clamp, noise3, smooth } from '../util.js';

export const BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'uaL', 'faL', 'hdL', 'uaR', 'faR', 'hdR', 'thL', 'shL', 'ftL', 'thR', 'shR', 'ftR'];
const PARENT = [-1, 0, 1, 2, 3, 2, 5, 6, 2, 8, 9, 0, 11, 12, 0, 14, 15];
const OFFSET = [[0, .93, 0], [0, .10, 0], [0, .17, 0], [0, .25, -.005], [0, .09, .012],
  [.163, .188, -.005], [0, -.268, 0], [0, -.245, 0], [-.163, .188, -.005], [0, -.268, 0], [0, -.245, 0],
  [.086, -.02, 0], [0, -.42, 0], [0, -.41, 0], [-.086, -.02, 0], [0, -.42, 0], [0, -.41, 0]];
export const NB = BONES.length;
const ARM = 40 * Math.PI / 180;

// pose: {bone:[rx,ry,rz], root:[x,y,z]} → 世界矩阵
export function fk(pose) {
  const W = [], e = new THREE.Euler(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
  for (let i = 0; i < NB; i++) {
    const r = pose[BONES[i]] || [0, 0, 0], o = OFFSET[i];
    v.set(o[0], o[1], o[2]); if (i === 0 && pose.root) v.add(new THREE.Vector3(...pose.root));
    const m = new THREE.Matrix4().compose(v, q.setFromEuler(e.set(r[0], r[1], r[2], 'XYZ')), one);
    W.push(PARENT[i] < 0 ? m : new THREE.Matrix4().multiplyMatrices(W[PARENT[i]], m));
  }
  return W;
}
const REST = { uaL: [0, 0, ARM], uaR: [0, 0, -ARM] };
const REST_W = fk(REST);
const REST_INV = REST_W.map(m => m.clone().invert());
const RP = REST_W.map(m => { const v = new THREE.Vector3().setFromMatrixPosition(m); return [v.x, v.y, v.z]; });
const B = Object.fromEntries(BONES.map((b, i) => [b, i]));

export function skinMatrices(pose, out, off) {
  const W = fk(pose), m = new THREE.Matrix4();
  for (let i = 0; i < NB; i++) {
    const e = m.multiplyMatrices(W[i], REST_INV[i]).elements;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) out[off + i * 12 + r * 4 + c] = e[c * 4 + r];
  }
}

// ── SDF ──
const L3 = (x, y, z) => Math.sqrt(x * x + y * y + z * z);
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const smax = (a, b, k) => -smin(-a, -b, k);
const cone = (a, b, ra, rb, sz = 1, sx = 1) => {
  const ax = a[0] * sx, ay = a[1], az = a[2] * sz, bx = b[0] * sx - ax, by = b[1] - ay, bz = b[2] * sz - az, l2 = bx * bx + by * by + bz * bz, inv = 1 / Math.max(sz, sx, 1);
  return (x, y, z) => { const px = x * sx - ax, py = y - ay, pz = z * sz - az, h = clamp((px * bx + py * by + pz * bz) / l2); return (L3(px - bx * h, py - by * h, pz - bz * h) - (ra + (rb - ra) * h)) * inv; };
};
const ell = (c, r) => (x, y, z) => {
  const px = x - c[0], py = y - c[1], pz = z - c[2];
  const k0 = L3(px / r[0], py / r[1], pz / r[2]), k1 = L3(px / r[0] ** 2, py / r[1] ** 2, pz / r[2] ** 2); return k1 < 1e-6 ? -Math.min(...r) : k0 * (k0 - 1) / k1;
};
const rbox = (c, h, r) => (x, y, z) => { const qx = Math.abs(x - c[0]) - h[0] + r, qy = Math.abs(y - c[1]) - h[1] + r, qz = Math.abs(z - c[2]) - h[2] + r; return L3(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r; };
const torus = (c, R, r, tilt = 0, sz = 1) => { const ct = Math.cos(tilt), st = Math.sin(tilt); return (x, y, z) => { const px = x - c[0], y0 = y - c[1], z0 = (z - c[2]) * sz, py = y0 * ct - z0 * st, pz = y0 * st + z0 * ct; return Math.hypot(Math.hypot(px, pz) - R, py) - r; }; };
const along = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

// surface nets
function surfaceNets(f, bb, cell) {
  const [x0, y0, z0, x1, y1, z1] = bb, nx = Math.ceil((x1 - x0) / cell) + 1, ny = Math.ceil((y1 - y0) / cell) + 1, nz = Math.ceil((z1 - z0) / cell) + 1;
  const g = new Float32Array(nx * ny * nz); let i = 0;
  for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) g[i++] = f(x0 + x * cell, y0 + y * cell, z0 + z * cell);
  const id = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [], sx = 1, sy = nx, sz = nx * ny;
  const cs = [0, sx, sy, sx + sy, sz, sz + sx, sz + sy, sz + sx + sy], co = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  const ed = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    const p = x + y * sy + z * sz; let mask = 0; for (let k = 0; k < 8; k++) if (g[p + cs[k]] < 0) mask |= 1 << k;
    if (mask === 0 || mask === 255) continue;
    let n = 0, ax = 0, ay = 0, az = 0;
    for (const [a, b] of ed) { const da = g[p + cs[a]], db = g[p + cs[b]]; if ((da < 0) === (db < 0)) continue; const t = da / (da - db); ax += co[a][0] + (co[b][0] - co[a][0]) * t; ay += co[a][1] + (co[b][1] - co[a][1]) * t; az += co[a][2] + (co[b][2] - co[a][2]) * t; n++; }
    id[p] = pos.length / 3; pos.push(x0 + (x + ax / n) * cell, y0 + (y + ay / n) * cell, z0 + (z + az / n) * cell);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? idx.push(a, b, c, a, c, d) : idx.push(a, c, b, a, d, c); };
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const p = x + y * sy + z * sz, s = g[p] < 0;
    if (s !== g[p + sx] < 0) quad(id[p], id[p - sy], id[p - sy - sz], id[p - sz], s);
    if (s !== g[p + sy] < 0) quad(id[p], id[p - sz], id[p - sz - sx], id[p - sx], s);
    if (s !== g[p + sz] < 0) quad(id[p], id[p - sx], id[p - sx - sy], id[p - sy], s);
  }
  return { pos, idx };
}

export const MAT = { JACKET: 0, PANTS: 1, SHOE: 2, SKIN: 3, HEAD: 4, HAIR: 5, GLASS: 6, BOOK: 7, PEN: 8, HAT: 9 };
export const PART = { GLASSES: 1, BOOKLET: 2, PEN: 4, HAT: 8, NOHEAD: 16 };

// 体型
export const BODY = {
  boy: { sh: 1, belly: 0, hip: 1, arm: 1, leg: 1, hair: 'crop', jaw: 1 },
  girl: { sh: .9, belly: 0, hip: 1.03, arm: .88, leg: .92, hair: 'bob', jaw: .88 },
  man: { sh: 1.06, belly: .055, hip: 1.05, arm: 1.05, leg: 1.04, hair: 'thin', jaw: 1.1, adult: 1 },
  woman: { sh: .97, belly: .03, hip: 1.12, arm: 1.02, leg: 1.05, hair: 'curl', jaw: .95, adult: 1 },
};

function groups(P) {
  const G = [], s = P.sh, sl = RP[B.uaL], el = RP[B.faL], wr = RP[B.hdL], hipL = RP[B.thL], kn = RP[B.shL], an = RP[B.ftL];
  const mir = p => [-p[0], p[1], p[2]];
  const fold = (x, y, z, f, a) => a * (Math.sin((y * 95 + x * 28 + noise3(x * 14, y * 9, z * 14) * 5.5) * f));
  // 上衣
  const torso = [
    { f: cone([0, 1.0, 0], [0, 1.33, -.005], .148 * s + P.belly * .4, .162 * s, 1.42), b: 't' },
    { f: ell([0, 1.03, .028 + P.belly * .7], [.135 + P.belly * .5, .125, .088 + P.belly]), b: 't' },
    { f: ell([0, .945, .004], [.156 * P.hip + P.belly * .4, .052, .118 + P.belly * .7]), b: 't' },
    { f: ell([0, 1.305, .012], [.142 * s, .115, .106]), b: 't' },
    { f: cone([-.115 * s, 1.405, -.006], [.115 * s, 1.405, -.006], .058, .058, 1.0), b: 't' },
    { f: cone([0, 1.41, -.008], [0, 1.452, -.006], .092, .070, 1.05), b: 't' }];
  if (P.hair === 'bob' || P.hair === 'curl') torso.push({ f: ell([0, 1.27, .062], [.115, .062, .064]), b: 't' });
  for (const m of [p => p, mir]) {
    const r = m === mir, S = m([sl[0] * s, sl[1], sl[2]]), E = m(el), W = m(wr), A = P.arm;
    torso.push({ f: cone(S, E, .062 * A, .052 * A), b: r ? B.uaR : B.uaL }, { f: cone(E, along(E, W, .9), .052 * A, .045 * A), b: r ? B.faR : B.faL }, { f: cone(along(E, W, .86), along(E, W, .97), .043 * A, .039 * A), b: r ? B.faR : B.faL });
  }
  G.push({
    mat: MAT.JACKET, prims: torso, k: .045, bb: [-.62, .84, -.2, .62, 1.56, .3], cell: 1, post: (d, x, y, z) => {
      // 褶皱：肘、腋下、下摆
      const ax = Math.abs(x), el2 = Math.exp(-(((ax - el[0]) ** 2 + (y - el[1]) ** 2) / .006)), ap = Math.exp(-(((ax - .165) ** 2 + (y - 1.27) ** 2) / .006)), hm = Math.exp(-((y - .995) ** 2) / .0022) * (ax < .22 ? 1 : 0), ws = Math.exp(-(((ax - wr[0]) ** 2 + (y - wr[1]) ** 2) / .0035));
      return d + fold(x, y, z, 1, .0042) * (el2 + ws * .8) + fold(x * 2, y, z, .75, .0045) * ap + fold(x, y, z, .9, .0042) * hm + noise3(x * 9, y * 9, z * 9) * .0028;
    }
  });
  // 立领
  const co = cone([0, 1.36, -.012], [0, 1.52, -.010], .098, .0575, 1.04), ci = cone([0, 1.36, -.012], [0, 1.54, -.010], .088, .0475, 1.04);
  G.push({ mat: MAT.JACKET, prims: [{ f: (x, y, z) => { const top = 1.492 - z * .16 - .016 * Math.exp(-((x / .014) ** 2)) * (z > 0 ? 1 : 0); return smax(smax(co(x, y, z), -ci(x, y, z), .003), Math.max(y - top, 1.40 - y), .006); }, b: 't' }], k: .01, bb: [-.13, 1.38, -.13, .13, 1.53, .13], cell: .42 });
  // 裤子
  const pants = [{ f: cone([0, .93, 0], [0, .88, -.004], .118 * P.hip + P.belly * .2, .126 * P.hip, 1.32), b: B.hips }];
  for (const m of [p => p, mir]) {
    const r = m === mir, H = m(hipL), K = m(kn), A = m([an[0], .075, -.004]);
    pants.push({ f: cone(H, K, .087 * P.leg, .063 * P.leg), b: r ? B.thR : B.thL }, { f: cone(K, A, .062 * P.leg, .057 * P.leg), b: r ? B.shR : B.shL });
  }
  G.push({
    mat: MAT.PANTS, prims: pants, k: .03, bb: [-.24, .02, -.17, .24, 1.06, .2], cell: 1, post: (d, x, y, z) => {
      const kk = Math.exp(-((y - .5) ** 2) / .008), ak = Math.exp(-((y - .13) ** 2) / .006);
      d = Math.max(d, .045 - y, y - .965);
      return d + fold(x, y, z, .9, .0042) * kk + fold(x, y, z, .7, .0065) * ak + noise3(x * 9, y * 7, z * 9) * .003;
    }
  });
  // 鞋
  const shoe = [];
  for (const sg of [1, -1]) {
    const x = an[0] * sg, b = sg > 0 ? B.ftL : B.ftR;
    shoe.push({ f: ell([x, .048, .055], [.046, .046, .125]), b }, { f: ell([x, .068, -.02], [.043, .055, .062]), b }, { f: rbox([x, .016, .038], [.046, .016, .125], .014), b });
  }
  G.push({ mat: MAT.SHOE, prims: shoe, k: .015, bb: [-.17, -.01, -.13, .17, .14, .21], cell: .8 });
  // 手（含手指）
  for (const sg of [1, -1]) {
    const W = sg > 0 ? wr : mir(wr), d = [Math.sin(ARM) * sg, -Math.cos(ARM), 0], n = [Math.cos(ARM) * sg, Math.sin(ARM), 0]; // d 指尖方向, n 掌侧外法线
    const at = (u, v, w) => [W[0] + d[0] * u + n[0] * w, W[1] + d[1] * u + n[1] * w, W[2] + v];
    const b = sg > 0 ? B.hdL : B.hdR, ps = [{ f: cone(at(-.03, 0, 0), at(.02, 0, 0), .0235, .024, 1), b }, { f: cone(at(.03, .016, 0), at(.074, .021, -.002), .0175, .0155), b }, { f: cone(at(.03, -.014, 0), at(.072, -.02, -.002), .0175, .0145), b }];
    const fs = [[.024, .078, .072, .0083], [.0085, .083, .08, .0086], [-.0075, .08, .074, .0083], [-.022, .073, .058, .0072]];
    for (const [v, u0, l, r] of fs) { // 手指自然微曲
      ps.push({ f: cone(at(u0, v, -.001), at(u0 + l * .48, v * 1.05, -.01), r, r * .95), b }, { f: cone(at(u0 + l * .48, v * 1.05, -.01), at(u0 + l * .86, v * 1.02, -.032), r * .95, r * .8), b });
    }
    ps.push({ f: cone(at(.018, .022, -.004), at(.052, .046, -.016), .0125, .0098), b }, { f: cone(at(.052, .046, -.016), at(.079, .046, -.03), .0098, .0082), b });
    const c = at(.07, .01, -.01); G.push({ mat: MAT.SKIN, prims: ps, k: .007, bb: [c[0] - .13, c[1] - .13, -.06, c[0] + .13, c[1] + .13, .08], cell: .34 });
  }
  // 头颈
  const j = P.jaw, head = [
    { f: cone([0, 1.40, -.016], [0, 1.56, -.012], .047 * Math.sqrt(j), .043 * Math.sqrt(j)), b: B.neck },
    { f: ell([0, 1.682, -.008], [.0805, .098, .0985]), b: B.head },
    { f: ell([0, 1.632, .022], [.0665 * j, .075, .073]), b: B.head },
    { f: ell([0, 1.580, .046], [.043 * j, .034, .043]), b: B.head },
    { f: ell([.036, 1.622, .049], [.032, .032, .034]), b: B.head }, { f: ell([-.036, 1.622, .049], [.032, .032, .034]), b: B.head }];
  const nose = cone([0, 1.668, .087], [0, 1.6365, .1035], .0065, .0105), nw = ell([0, 1.634, .096], [.0165, .0085, .011]);
  const ears = [ell([.083, 1.648, -.008], [.0125, .029, .018]), ell([-.083, 1.648, -.008], [.0125, .029, .018])];
  G.push({
    mat: MAT.HEAD, prims: head, k: .026, bb: [-.12, 1.38, -.13, .12, 1.80, .14], cell: .5, post: (d, x, y, z) => {
      d = smin(d, nose(x, y, z), .012); d = smin(d, nw(x, y, z), .008);
      d = smin(d, ears[0](x, y, z), .007); d = smin(d, ears[1](x, y, z), .007);
      const ax = Math.abs(x);
      if (z > 0) { d += .0052 * Math.exp(-(((ax - .031) / .019) ** 2 + ((y - 1.662) / .012) ** 2)); d -= .0026 * Math.exp(-(((ax - .03) / .024) ** 2 + ((y - 1.688) / .007) ** 2)); // 眼窝 / 眉弓
        d -= .0034 * Math.exp(-((x / .017) ** 2 + ((y - 1.6085) / .0042) ** 2)) + .004 * Math.exp(-((x / .014) ** 2 + ((y - 1.6005) / .0045) ** 2)); d += .0026 * Math.exp(-((x / .024) ** 2 + ((y - 1.6045) / .0016) ** 2)); }
      return d;
    }
  });
  // 头发
  const skull = (x, y, z) => smin(ell([0, 1.682, -.008], [.0805, .098, .0985])(x, y, z), ell([0, 1.632, .0], [.069, .075, .08])(x, y, z), .03);
  const strand = (x, y, z, a) => { const an2 = Math.atan2(x, z + .02); return a * (Math.sin(an2 * 34 + noise3(x * 30, y * 12, z * 30) * 3.4) * .5 + noise3(an2 * 14, y * 34, 3) * .8); };
  let hair, hb = [-.14, 1.5, -.15, .14, 1.84, .15];
  if (P.hair === 'crop') hair = (x, y, z) => {
    const top = smooth(1.66, 1.76, y), d = skull(x, y, z) - (.005 + top * .013) + strand(x, y, z, .0034 + top * .003);
    const line = 1.7205 + noise3(x * 95, 1, 2) * .0075 - Math.abs(x) * .10; // 发际线
    let cut = z > .012 ? line - y : 0; const side = z <= .02 && z > -.03 ? 1.648 - y + (z + .03) * .25 : z <= -.03 ? 1.598 - y : 0;
    if (Math.abs(x) > .055 && z > .012) cut = Math.min(cut, Math.max(1.668 - y, z - .03));
    return smax(d, z > .012 ? cut : side, .007);
  };
  else if (P.hair === 'bob') hair = (x, y, z) => {
    const low = smooth(1.68, 1.58, y), d0 = skull(x, Math.max(y, 1.645), z) - (.015 + low * .011), d = d0 + strand(x, y, z, .0044);
    const ang = Math.atan2(Math.abs(x), z + .01); // 0=正前
    const front = 1.690 + .006 * Math.sin(x * 85) + Math.abs(x) * .06, open = smooth(.72, .86, ang); // 刘海 / 两侧垂发
    const cut = (front * (1 - open) + 1.572 * open) - y;
    return smax(smax(d, cut, .007), -(skull(x, y, z) + .006), .004);
  };
  else if (P.hair === 'thin') hair = (x, y, z) => {
    const d = skull(x, y, z) - (.007 + smooth(1.7, 1.76, y) * .008) + strand(x, y, z, .0032);
    const line = 1.735 - Math.max(0, .05 - Math.abs(x)) * .25; const cut = z > .004 ? line - y : z > -.03 ? 1.65 - y : 1.605 - y; return smax(d, cut, .006);
  };
  else hair = (x, y, z) => { // 烫发
    const d = skull(x, Math.max(y, 1.64), z) - .026 + noise3(x * 46, y * 46, z * 46) * .0125 + noise3(x * 90, y * 90, z * 90) * .004;
    const ang = Math.atan2(Math.abs(x), z + .01), open = smooth(.75, .95, ang), cut = ((1.708) * (1 - open) + 1.578 * open) - y; return smax(smax(d, cut, .012), -(skull(x, y, z) + .006), .004);
  };
  G.push({ mat: MAT.HAIR, prims: [{ f: hair, b: B.head }], k: .01, bb: hb, cell: .5 });
  // 白帽（食堂）
  G.push({ mat: MAT.HAT, prims: [{ f: (x, y, z) => { const d = Math.min(cone([0, 1.735, -.01], [0, 1.80, -.022], .108, .098, .93)(x, y, z)); return Math.max(d, 1.712 - y + z * .12) + noise3(x * 30, y * 30, z * 30) * .003; }, b: B.head }], k: .01, bb: [-.14, 1.66, -.17, .14, 1.93, .15], cell: .9 });
  return G;
}

function extra(P) { // 眼镜、小本、笔：普通几何
  const out = [], add = (g, mat, bone) => { g = g.index ? g.toNonIndexed() : g; out.push({ pos: Array.from(g.attributes.position.array), nor: Array.from(g.attributes.normal.array), mat, bone }); };
  for (const s of [1, -1]) {
    add(new THREE.TorusGeometry(.0225, .0021, 5, 18).scale(1.12, .86, 1).translate(.0325 * s, 1.6595, .1005), MAT.GLASS, B.head);
    add(new THREE.BoxGeometry(.0028, .0035, .112).rotateY(-.06 * s).translate(.0725 * s, 1.664, .046), MAT.GLASS, B.head);
    add(new THREE.BoxGeometry(.018, .004, .003).rotateY(.35 * s).translate(.064 * s, 1.664, .097), MAT.GLASS, B.head);
  }
  add(new THREE.BoxGeometry(.018, .0028, .003).translate(0, 1.665, .106), MAT.GLASS, B.head);
  // 右手：小本 & 笔（在静止姿势的手坐标系）
  const W = RP[B.hdR], q = new THREE.Matrix4().makeRotationZ(-ARM).setPosition(W[0], W[1], W[2]);
  add(new THREE.BoxGeometry(.006, .125, .088).translate(.03, -.092, .012).applyMatrix4(q), MAT.BOOK, B.hdR);
  add(new THREE.CylinderGeometry(.0036, .0036, .13, 8).translate(0, .035, 0).rotateX(-.65).rotateZ(-.35).translate(.036, -.118, .036).applyMatrix4(q), MAT.PEN, B.hdR);
  add(new THREE.ConeGeometry(.0036, .012, 8).rotateX(Math.PI).translate(0, -.036, 0).rotateX(-.65).rotateZ(-.35).translate(.036, -.118, .036).applyMatrix4(q), MAT.PEN, B.hdR);
  return out;
}

const LOD_CELL = [.0135, .029, .050];
const geoCache = {};
export function buildBody(kind, lod) {
  const key = kind + lod; if (geoCache[key]) return geoCache[key];
  const P = BODY[kind], pos = [], nor = [], si = [], sw = [], mt = [], idx = [];
  for (const g of groups(P)) {
    if (g.mat === MAT.HAT && kind !== 'woman') continue;
    let cell = LOD_CELL[lod] * g.cell; if (lod === 2) cell = Math.max(cell, g.mat === MAT.SKIN ? .026 : .03);
    const f = (x, y, z) => { let d = 9; for (const p of g.prims) d = smin(d, p.f(x, y, z), g.k); return g.post ? g.post(d, x, y, z) : d; };
    const { pos: p, idx: ix } = surfaceNets(f, g.bb, cell), base = pos.length / 3, e = .0022 + cell * .12;
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i], y = p[i + 1], z = p[i + 2]; pos.push(x, y, z);
      const a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = L3(a, b, c) || 1; nor.push(a / l, b / l, c / l);
      const w = new Float32Array(NB), sg = g.mat === MAT.PANTS ? .028 : .02;
      for (const pr of g.prims) {
        const v = Math.exp(-Math.max(pr.f(x, y, z), 0) / sg) + 1e-6;
        if (pr.b === 't') { const h = 1 - smooth(.96, 1.06, y), n = smooth(1.42, 1.50, y), ch = smooth(1.08, 1.25, y); w[0] = Math.max(w[0], v * h); w[1] = Math.max(w[1], v * (1 - h) * (1 - ch)); w[2] = Math.max(w[2], v * ch * (1 - n * .5)); w[3] = Math.max(w[3], v * n * .5); }
        else w[pr.b] = Math.max(w[pr.b], v);
      }
      if (g.mat === MAT.HEAD) { const h = smooth(1.50, 1.575, y); w[B.head] = h; w[B.neck] = (1 - h) * smooth(1.40, 1.45, y); w[B.chest] = (1 - h) * (1 - smooth(1.40, 1.45, y)); }
      const o = [...w.keys()].sort((m, n) => w[n] - w[m]); const s = w[o[0]] + w[o[1]];
      si.push(o[0], o[1]); sw.push(w[o[0]] / s, w[o[1]] / s); mt.push(g.mat);
    }
    for (const k of ix) idx.push(k + base);
  }
  if (lod < 2) for (const g of extra(P)) {
    if (lod === 1 && g.mat === MAT.PEN) continue;
    const base = pos.length / 3, n = g.pos.length / 3; pos.push(...g.pos); nor.push(...g.nor);
    for (let i = 0; i < n; i++) { si.push(g.bone, g.bone); sw.push(1, 0); mt.push(g.mat); idx.push(base + i); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  const sk = new Float32Array(si.length * 2); for (let i = 0; i < si.length / 2; i++) { sk[i * 4] = si[i * 2]; sk[i * 4 + 1] = si[i * 2 + 1]; sk[i * 4 + 2] = sw[i * 2]; sk[i * 4 + 3] = mt[i]; }
  geo.setAttribute('aSkin', new THREE.BufferAttribute(sk, 4)); geo.setIndex(idx);
  return geoCache[key] = geo;
}
