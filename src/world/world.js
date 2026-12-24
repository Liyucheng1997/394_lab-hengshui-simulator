import * as THREE from 'three';
import { buildMaterials, M } from '../gfx/tex.js';
import { ZU, zoneMat } from '../gfx/render.js';
import { Sky } from './sky.js';
import { buildClassroom, CR, drawSheet, drawCount, seat } from './classroom.js';
import { buildCampus, drawRank } from './campus.js';
import { buildDorm, buildCanteen, DR, CT, bedPos, MYBED } from './indoor.js';
import { clamp, damp, lerp, smooth } from '../util.js';
export { CR, DR, CT, seat, bedPos, MYBED, drawSheet, drawCount, drawRank };
export class World {
  constructor(scene, R) { this.scene = scene; this.R = R; this.cols = []; this.lampOn = true; this.flicker = 1; }
  col(x0, x1, z0, z1, y0 = -1, y1 = 9, tag) { const c = { x0, x1, z0, z1, y0, y1, tag, on: true }; this.cols.push(c); return c; }
  async build(p) {
    buildMaterials(); await p(.15); this.sky = new Sky(this.scene, this.R); this.gClass = buildClassroom(this.scene, this); await p(.4); this.gCampus = buildCampus(this.scene, this); await p(.75); this.gDorm = buildDorm(this.scene, this); this.gCant = buildCanteen(this.scene, this); await p(1);
    { const sn = '王李张刘陈杨赵黄周吴徐孙胡朱高林何郭马罗梁宋郑谢韩唐冯于董萧', gn = ['伟', '静怡', '浩然', '子涵', '宇轩', '梓萱', '博文', '思雨', '佳琪', '婷', '志强', '明远', '欣怡', '雪']; drawRank(this, Array.from({ length: 126 }, (_, i) => ({ rank: i + 1, name: i ? sn[i * 7 % 30] + gn[i * 5 % 14] : '林知远', score: 728 - Math.round(i * .62) })), '上次月考 年级前 126 名'); }
    // 分区光
    this.zones = ['class', 'dorm', 'dcorr', 'cant', 'stair', 'field']; const Z = (i, a, b, win) => { ZU.uZMin.value[i].set(...a); ZU.uZMax.value[i].set(...b); ZU.uZWin.value[i].set(...(win || [0, 0, 0, 0])); };
    Z(0, [0, CR.y - .02, 0], [CR.x1, CR.y + CR.h + .02, CR.z1 + .02], [0, 0, 1, 4.2]); Z(1, [DR.x0, -.02, DR.z0 - .1], [DR.x1, DR.h + .02, DR.z1 + .02], [0, 0, 1, 2.5]); Z(2, [-92, -.02, -61.2], [-52, DR.h + .1, DR.z0 - .1], [1, 0, 0, 4]); Z(3, [52.1, -.02, -74.9], [91.9, 5.45, -45.1], [-1, 0, 0, 9]); Z(4, [12.05, -.02, 0], [15.65, 7.1, 8.5], [0, 0, -1, 3]); Z(5, [-92, -.3, 44], [92, 25, 160]); Z(6, [-40, -.1, -2.75], [40, 18, -.11], [0, 0, -1, 3]);
    this.spot = new THREE.SpotLight('#ffe9c0', 0, 9, .42, .55, 1.4); this.spot.castShadow = true; this.spot.shadow.mapSize.set(512, 512); this.spot.shadow.autoUpdate = false; this.spot.shadow.camera.near = .05; this.scene.add(this.spot, this.spot.target); this.pt = new THREE.PointLight('#fff', 0, 14, 1.5); this.scene.add(this.pt);
    this.spot2 = new THREE.SpotLight('#fff', 0, 14, .3, .5, 1.2); this.scene.add(this.spot2, this.spot2.target);
    this.lm = { class: 1, dorm: 1, dcorr: 1, cant: 1, stair: 1, field: 0 }; this.apply();
  }
  // 灯光强度 0..1
  setLamps(o) { Object.assign(this.lm, o); this.apply(); }
  apply() {
    const s = this.sky, d = s.day ?? 1, k = this.lm, f = this.flicker, set = (i, v, w, c = [1, 1.02, 1.06]) => ZU.uZLamp.value[i].set(c[0] * v, c[1] * v, c[2] * v, w);
    set(0, k.class * f * (1.05 - .22 * d) + .015, 1.05); set(1, k.dorm * (.78 - .2 * d) + .045, .6, [1, 1.0, .98]); set(2, k.dcorr * .55 + .012, .4); set(3, k.cant * (1.0 - .2 * d) + .02, .7, [1.05, 1.0, .9]); set(4, k.stair * (.6 - .2 * d) + .02, .5); set(5, k.field * .8, 1, [1.0, 1.02, 1.05]); set(6, (k.win ?? 1) * clamp(1.1 - d) * 1.25, .8, [1, 1.02, 1.06]);
    const w = clamp(1.15 - d) * 1.0; M.win.emissiveIntensity = (this.lm.win ?? 1) * w * 1.25; M.corr.emissiveIntensity = (this.lm.win ?? 1) * w * 2.2; M.lamp.color.setScalar(k.class * f > .05 ? 2.4 * f : .28); this.dormLamp.color.setScalar(k.dorm > .05 ? 2.4 : .12); this.dormCorr.color.setScalar(k.dcorr > .05 ? 2 : .12); this.cantLamp.color.setScalar(k.cant > .05 ? 2.2 : .3); this.cantLit.color.set('#fff1d2').multiplyScalar(k.cant > .05 ? .9 : .05); this.flood.color.setScalar(k.field > .05 ? 6 : .12); this.bulb.color.set('#ffdca8').multiplyScalar(d < .5 ? 2.6 : .5); this.dormView.material.color.copy(s.U.hor.value).lerp(s.U.zen.value, .3).multiplyScalar(.9);
  }
  // 灯投影模式：把主方向光借给室内灯
  lampMode(zone) {
    const L = { class: { x: 5.8, y: CR.y + 2.86, z: 4.2, w: 6.4, d: 5.2, floor: CR.y, I: 1.15, color: '#f3f7ff', zone: 0 }, dorm: { x: (DR.x0 + DR.x1) / 2, y: 3.1, z: (DR.z0 + DR.z1) / 2, w: 2.2, d: 3.8, floor: 0, I: 1.0, color: '#fff6e6', zone: 1 }, cant: { x: 72, y: 5.2, z: -60, w: 20.5, d: 15.5, floor: 0, I: 1.0, color: '#fff2dc', zone: 3 }, field: { x: 0, y: 40, z: 95, w: 95, d: 62, floor: 0, I: 1.2, color: '#eaf2ff', zone: 5 } }[zone] || null; this.sky.lamp = L; ZU.uLampZone.value = L ? L.zone : -1;
  }
  setTime(min, o = {}) { this.sky.set(min, o); this.apply(); }
  show(o) { for (const k in o) this['g' + k[0].toUpperCase() + k.slice(1)].visible = o[k]; }
  groundY(x, z, y) {
    if (x > 12 && x < 15.65 && z > 0 && z < 8.5) { if (z >= 5.2) return 1.8; if (z < 1.2) return y > 1.9 ? 3.6 : 0; const t = (z - 1.2) / 4; return x < 13.85 ? 3.6 - 1.8 * t : 1.8 * t; }
    if (z > -2.65 && z < 8.6 && x > -40 && x < 40) { if (y > 2.2) { return (z > CR.z0 && x > 0 && x < 1.36 && z > 1.95 && z < 6.55) ? 3.76 : 3.6; } return 0; }
    return 0;
  }
  collide(p, r, y) { for (let it = 0; it < 2; it++) for (const c of this.cols) { if (!c.on || y + 1.6 < c.y0 || y + .35 > c.y1) continue; const nx = clamp(p.x, c.x0, c.x1), nz = clamp(p.z, c.z0, c.z1), dx = p.x - nx, dz = p.z - nz, d2 = dx * dx + dz * dz; if (d2 >= r * r) continue; if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (r - d) / d; p.x += dx * k; p.z += dz * k; } else { const l = p.x - c.x0, R = c.x1 - p.x, n = p.z - c.z0, f = c.z1 - p.z, m = Math.min(l, R, n, f); if (m === l) p.x = c.x0 - r; else if (m === R) p.x = c.x1 + r; else if (m === n) p.z = c.z0 - r; else p.z = c.z1 + r; } } }
  setDoor(k, o) { const d = this.doors[k]; if (d) d.userData.to = o; }
  update(dt, t, cam, clockMin) {
    this.sky.update(dt, cam); this.sway.value += dt; for (const k in this.doors) { const d = this.doors[k], u = d.userData; u.open = damp(u.open, u.to || 0, 6, dt); d.rotation.y = u.dir * u.max * u.open; }
    if (this.fansOn) this.fans.forEach((f, i) => f.rotation.y += dt * (7 + i)); if (this.clock) { const s = clockMin * 60; this.clock.s.rotation.z = -(Math.floor(s) % 60) / 60 * 6.2832; this.clock.m.rotation.z = -(clockMin % 60) / 60 * 6.2832; this.clock.h.rotation.z = -(clockMin % 720) / 720 * 6.2832; } this.camLed.visible = Math.floor(t * 1.4) % 2 === 0;
    const f = this.flag, P = f.geometry.attributes.position, b = f.userData.p; if (cam.position.y < 3 || cam.position.z < 0) { for (let i = 0; i < P.count; i++) { const x = b[i * 3] + 1.44; P.array[i * 3 + 2] = Math.sin(x * 2.6 - t * 5) * .10 * x + Math.sin(x * 4.1 - t * 7 + b[i * 3 + 1]) * .04 * x; P.array[i * 3 + 1] = b[i * 3 + 1] - x * x * .03; } P.needsUpdate = true; }
  }
}
