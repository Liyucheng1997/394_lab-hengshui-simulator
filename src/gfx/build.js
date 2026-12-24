// 静态几何合批器：同材质合并，顶点色区分
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { M } from './tex.js';
const c0 = new THREE.Color(), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e3 = new THREE.Euler(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3(1, 1, 1), n3 = new THREE.Matrix3();
const cache = {};
const F = [[1, 0, 0, 0, 0, -1, 0, 1, 0], [-1, 0, 0, 0, 0, 1, 0, 1, 0], [0, 1, 0, 1, 0, 0, 0, 0, -1], [0, -1, 0, 1, 0, 0, 0, 0, 1], [0, 0, 1, 1, 0, 0, 0, 1, 0], [0, 0, -1, -1, 0, 0, 0, 1, 0]];
export class Builder {
  constructor(parent, o = {}) { this.p = parent; this.b = {}; this.T = null; this.o = o; }
  at(x = 0, y = 0, z = 0, ry = 0, f) { const old = this.T; const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(1, 1, 1)); this.T = old ? old.clone().multiply(m) : m; f(this); this.T = old; return this; }
  buf(k) { return this.b[k] ||= { p: [], n: [], u: [], c: [], i: [] }; }
  // w h d 尺寸；x y z 为中心；skip 为不画的面 'xXyYzZ'
  box(k, w, h, d, x, y, z, col = '#fff', o = 0) {
    const opt = typeof o === 'number' ? { ry: o } : o; if (opt.r) return this.geo(k, new RoundedBoxGeometry(w, h, d, opt.seg || 1, opt.r), x, y, z, col, opt.rx || 0, opt.ry || 0, opt.rz || 0, 1, true);
    const B = this.buf(k); c0.set(col); m4.compose(v3.set(x, y, z), q4.setFromEuler(e3.set(opt.rx || 0, opt.ry || 0, opt.rz || 0)), s3); if (this.T) m4.premultiply(this.T); n3.getNormalMatrix(m4);
    const sk = opt.skip || ''; const nm = ['X', 'x', 'Y', 'y', 'Z', 'z'], uvs = opt.uv || 1;
    F.forEach((f, fi) => { if (sk.includes(nm[fi])) return; const base = B.p.length / 3, du = f[3] ? w : f[4] ? h : d, dv = f[6] ? w : f[7] ? h : d; // u/v 轴长度
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { v3.set((f[0] + f[3] * a + f[6] * b) * w / 2, (f[1] + f[4] * a + f[7] * b) * h / 2, (f[2] + f[5] * a + f[8] * b) * d / 2).applyMatrix4(m4); B.p.push(v3.x, v3.y, v3.z); v3.set(f[0], f[1], f[2]).applyMatrix3(n3).normalize(); B.n.push(v3.x, v3.y, v3.z);
        if (opt.fit) B.u.push((a + 1) / 2, (b + 1) / 2); else B.u.push((a + 1) / 2 * du * uvs + (fi < 2 ? z : x) * uvs, (b + 1) / 2 * dv * uvs + (fi === 2 || fi === 3 ? z : y) * uvs); B.c.push(c0.r, c0.g, c0.b); }
      B.i.push(base, base + 1, base + 2, base, base + 2, base + 3); });
    return this;
  }
  geo(k, g, x = 0, y = 0, z = 0, col = '#fff', rx = 0, ry = 0, rz = 0, s = 1, own) {
    const B = this.buf(k), P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, base = B.p.length / 3; c0.set(col); m4.compose(v3.set(x, y, z), q4.setFromEuler(e3.set(rx, ry, rz)), typeof s === 'number' ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s)); if (this.T) m4.premultiply(this.T); n3.getNormalMatrix(m4);
    for (let i = 0; i < P.count; i++) { v3.fromBufferAttribute(P, i).applyMatrix4(m4); B.p.push(v3.x, v3.y, v3.z); v3.fromBufferAttribute(N, i).applyMatrix3(n3).normalize(); B.n.push(v3.x, v3.y, v3.z); U ? B.u.push(U.getX(i), U.getY(i)) : B.u.push(0, 0); B.c.push(c0.r, c0.g, c0.b); }
    if (g.index) for (let i = 0; i < g.index.count; i++) B.i.push(base + g.index.getX(i)); else for (let i = 0; i < P.count; i++) B.i.push(base + i); return this;
  }
  cyl(k, r1, r2, h, x, y, z, col = '#fff', o = {}) { const n = o.n || 14, key = [r1, r2, h, n, !!o.open].join(); const g = cache[key] ||= new THREE.CylinderGeometry(r1, r2, h, n, 1, !!o.open); return this.geo(k, g, x, y, z, col, o.rx || 0, o.ry || 0, o.rz || 0); }
  tube(k, r, a, b, col, n = 8) { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); return this.geo(k, cache['t' + r + l + n] ||= new THREE.CylinderGeometry(r, r, l, n), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, col, e.x, e.y, e.z); }
  sph(k, r, x, y, z, col, s = 1) { return this.geo(k, cache['s' + r] ||= new THREE.SphereGeometry(r, 16, 12), x, y, z, col, 0, 0, 0, s); }
  flush(o = {}) { const out = []; for (const k in this.b) { const B = this.b[k]; if (!B.p.length) continue; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(B.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(B.c, 3)); g.setIndex(B.i); if (!M[k]) throw new Error('缺材质 ' + k); const m = new THREE.Mesh(g, M[k]); m.name = k; m.castShadow = o.cast ?? (k !== 'glass'); m.receiveShadow = true; this.p.add(m); out.push(m); } this.b = {}; return out; }
}
export function plane(parent, mat, w, h, x, y, z, ry = 0, rx = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); m.receiveShadow = true; parent.add(m); return m; }
