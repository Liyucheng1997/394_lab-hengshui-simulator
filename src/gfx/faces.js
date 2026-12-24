// 面部图集：0.5 灰 = 保持肤色，暗 = 正片叠底，亮 = 滤色
import * as THREE from 'three';
import { mulberry } from '../util.js';
export const EXPR = { OPEN: 0, CLOSED: 1, TIRED: 2, TALK: 3, BLANK: 4, SMILE: 5, SAD: 6, STERN: 7 };
export const FACE_ROWS = 6; // 0-2 学生男 / 3 学生女a / 4 学生女b / 5 成人
const C = 384;
const U = x => (x + .1) / .2 * C, V = y => (1.76 - y) / .22 * C, K = C / .2;
export function buildFaceAtlas() {
  const cv = document.createElement('canvas'); cv.width = C * 8; cv.height = C * FACE_ROWS; const g = cv.getContext('2d');
  g.fillStyle = 'rgb(128,128,128)'; g.fillRect(0, 0, cv.width, cv.height);
  for (let r = 0; r < FACE_ROWS; r++) for (let e = 0; e < 8; e++) { g.save(); g.beginPath(); g.rect(e * C, r * C, C, C); g.clip(); g.translate(e * C, r * C); face(g, r, e); g.restore(); }
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 4; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; return t;
}
function blob(g, x, y, rx, ry, c, a) { g.save(); g.translate(U(x), V(y)); g.scale(rx * K, ry * K); const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, `rgba(${c},${a})`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }
function face(g, row, ex) {
  const girl = row === 3 || row === 4, adult = row === 5, R = mulberry(row * 77 + 5);
  if (ex === EXPR.BLANK) { blob(g, .031, 1.662, .022, .012, '100,92,92', .35); blob(g, -.031, 1.662, .022, .012, '100,92,92', .35); return; } // 失去五官
  g.lineCap = 'round'; g.lineJoin = 'round';
  // 血色与阴影
  blob(g, .044, 1.632, .024, .018, '150,112,108', girl ? .6 : .38); blob(g, -.044, 1.632, .024, .018, '150,112,108', girl ? .6 : .38);
  blob(g, 0, 1.6365, .016, .012, '146,112,106', .4);
  const tired = ex === EXPR.TIRED || ex === EXPR.CLOSED || ex === EXPR.SAD;
  for (const s of [1, -1]) {
    const cx = .0315 * s, cy = 1.6605, w = .0172 + (girl ? .0012 : 0) - (adult ? .0012 : 0), op = (ex === EXPR.CLOSED ? 0 : ex === EXPR.TIRED ? .0046 : ex === EXPR.SMILE ? .0062 : ex === EXPR.STERN ? .0064 : girl ? .0094 : .0078) - (adult ? .0008 : 0) - [0, .0008, -.0003, 0, .0005, 0][row];
    blob(g, cx, cy + .003, .022, .013, '112,98,94', .5);
    if (tired || adult) { blob(g, cx, cy - .0095, .019, .0075, '92,84,98', .75); g.strokeStyle = 'rgba(90,76,76,.55)'; g.lineWidth = .001 * K; g.beginPath(); g.ellipse(U(cx), V(cy - .006), .014 * K, .0062 * K, 0, .35, Math.PI - .35); g.stroke(); }
    if (op > 0) {
      const eye = () => { g.beginPath(); g.moveTo(U(cx - w * s), V(cy - .0014)); g.bezierCurveTo(U(cx - w * .5 * s), V(cy + op * 1.15), U(cx + w * .4 * s), V(cy + op * 1.35), U(cx + w * s), V(cy + .0014)); g.bezierCurveTo(U(cx + w * .5 * s), V(cy - op * .95), U(cx - w * .4 * s), V(cy - op * .85), U(cx - w * s), V(cy - .0014)); };
      g.save(); eye(); g.clip(); g.fillStyle = 'rgb(214,214,216)'; g.fillRect(0, 0, C, C);
      const ir = .0084, iy = cy + .0004; let gr = g.createRadialGradient(U(cx), V(iy), 0, U(cx), V(iy), ir * K); gr.addColorStop(0, 'rgb(6,5,6)'); gr.addColorStop(.42, 'rgb(12,9,8)'); gr.addColorStop(.5, 'rgb(40,24,16)'); gr.addColorStop(.88, 'rgb(30,18,13)'); gr.addColorStop(1, 'rgb(12,8,8)');
      g.fillStyle = gr; g.beginPath(); g.arc(U(cx), V(iy), ir * K, 0, 7); g.fill();
      if (!tired) { g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(U(cx + .0026), V(iy + .0028), .0016 * K, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(U(cx - .0024), V(iy - .0028), .0011 * K, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(40,34,40,.45)'; g.fillRect(0, V(cy + op * 1.4), C, op * .75 * K); g.restore();
      g.strokeStyle = 'rgb(22,16,15)'; g.lineWidth = (girl ? .0021 : .0017) * K; g.beginPath(); g.moveTo(U(cx - w * s), V(cy - .0014)); g.bezierCurveTo(U(cx - w * .5 * s), V(cy + op * 1.15), U(cx + w * .4 * s), V(cy + op * 1.35), U(cx + (w + .0012) * s), V(cy + .0016)); g.stroke();
      g.strokeStyle = 'rgba(70,52,48,.6)'; g.lineWidth = .0008 * K; g.beginPath(); g.moveTo(U(cx - w * .8 * s), V(cy + op * .7 + .0015)); g.bezierCurveTo(U(cx - w * .3 * s), V(cy + op * 1.2 + .0036), U(cx + w * .4 * s), V(cy + op * 1.25 + .0036), U(cx + w * s), V(cy + .0056)); g.stroke();
      g.strokeStyle = 'rgba(60,44,42,.5)'; g.lineWidth = .0008 * K; g.beginPath(); g.moveTo(U(cx + w * .9 * s), V(cy)); g.bezierCurveTo(U(cx + w * .5 * s), V(cy - op * .95), U(cx - w * .2 * s), V(cy - op * .9), U(cx - w * .6 * s), V(cy - op * .6)); g.stroke();
    } else { g.strokeStyle = 'rgb(26,18,18)'; g.lineWidth = .0021 * K; g.beginPath(); g.moveTo(U(cx - w * s), V(cy - .001)); g.quadraticCurveTo(U(cx), V(cy - .0065), U(cx + w * s), V(cy - .0005)); g.stroke(); }
    // 眉
    const bt = (girl ? .0022 : adult ? .0042 : .0036) + (R() - .5) * .0006, by = 1.6805 + (ex === EXPR.SMILE ? .002 : 0), inn = ex === EXPR.STERN ? -.0055 : ex === EXPR.SAD ? .0045 : ex === EXPR.TIRED ? .001 : -.0005;
    g.fillStyle = `rgba(34,26,24,${girl ? .72 : .85})`; g.beginPath(); g.moveTo(U(cx - .0165 * s), V(by + inn)); g.quadraticCurveTo(U(cx + .003 * s), V(by + .0062), U(cx + .0215 * s), V(by - .0012)); g.quadraticCurveTo(U(cx + .003 * s), V(by + .0062 - bt), U(cx - .0160 * s), V(by + inn - bt)); g.closePath(); g.fill();
  }
  // 鼻翼
  g.fillStyle = 'rgba(66,44,40,.55)'; for (const s of [1, -1]) { g.beginPath(); g.ellipse(U(.0062 * s), V(1.6275), .0028 * K, .0013 * K, .3 * s, 0, 7); g.fill(); }
  // 嘴
  const my = 1.6048, lip = girl ? '150,86,88' : '136,94,90', mw = .0205 - (girl ? .002 : 0);
  if (ex === EXPR.TALK) { g.fillStyle = 'rgb(34,14,14)'; g.beginPath(); g.ellipse(U(0), V(my - .001), .0125 * K, .0078 * K, 0, 0, 7); g.fill(); g.strokeStyle = `rgba(${lip},.95)`; g.lineWidth = .0034 * K; g.stroke(); g.fillStyle = 'rgba(214,210,205,.9)'; g.fillRect(U(-.0075), V(my + .0052), .015 * K, .0022 * K); }
  else {
    const c = ex === EXPR.SMILE ? -.0055 : ex === EXPR.SAD ? .0042 : ex === EXPR.STERN ? .0028 : .0004;
    g.fillStyle = `rgba(${lip},.8)`; g.beginPath(); g.moveTo(U(-mw), V(my - c * .9)); g.bezierCurveTo(U(-mw * .4), V(my + .0062), U(-.002), V(my + .0036), U(0), V(my + .004)); g.bezierCurveTo(U(.002), V(my + .0036), U(mw * .4), V(my + .0062), U(mw), V(my - c * .9)); g.bezierCurveTo(U(mw * .4), V(my - .0078 + c * .4), U(-mw * .4), V(my - .0078 + c * .4), U(-mw), V(my - c * .9)); g.fill();
    g.strokeStyle = 'rgba(52,26,26,.9)'; g.lineWidth = .0012 * K; g.beginPath(); g.moveTo(U(-mw), V(my - c)); g.quadraticCurveTo(U(0), V(my + c + .0004), U(mw), V(my - c)); g.stroke();
  }
  if (adult) { g.strokeStyle = 'rgba(88,70,64,.5)'; g.lineWidth = .0011 * K; for (const s of [1, -1]) { g.beginPath(); g.moveTo(U(.0195 * s), V(1.63)); g.quadraticCurveTo(U(.029 * s), V(1.617), U(.0275 * s), V(1.602)); g.stroke(); } for (const y of [1.708, 1.716]) { g.strokeStyle = 'rgba(96,78,72,.35)'; g.beginPath(); g.moveTo(U(-.03), V(y)); g.quadraticCurveTo(U(0), V(y + .002), U(.03), V(y)); g.stroke(); } }
}
