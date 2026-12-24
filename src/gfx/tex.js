// 程序化贴图与材质库
import * as THREE from 'three';
import { mulberry, lerp } from '../util.js';
import { zoneMat } from './render.js';
export const FONT = '"Noto Sans SC","Source Han Sans SC","Microsoft YaHei","PingFang SC",sans-serif', SERIF = '"Noto Serif SC","Source Han Serif SC","STZhongsong","SimSun",serif', KAI = '"STKaiti","KaiTi","Kaiti SC",serif', HEI = '"SimHei","Microsoft YaHei",sans-serif';
export const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
export function tex(c, { srgb = true, rep = 1, wrap = true, aniso = 8 } = {}) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = aniso; return t; }
// 平铺噪声
function tile(n, oct, seed) { const R = mulberry(seed), out = new Float32Array(n * n); let amp = 1, tot = 0; for (let f = oct[0], k = 0; k < oct[1]; k++, f *= 2) { const g = new Float32Array(f * f).map(R); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * f, v = y / n * f, i = u | 0, j = v | 0; let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const I = (i + 1) % f, J = (j + 1) % f; out[y * n + x] += amp * lerp(lerp(g[j * f + i], g[j * f + I], a), lerp(g[J * f + i], g[J * f + I], a), b); } tot += amp; amp *= .55; } return out.map(v => v / tot); }
function overlay(g, n, noise, amt) { const im = g.getImageData(0, 0, n, n), d = im.data; for (let i = 0; i < n * n; i++) { const k = 1 + (noise[i] - .5) * amt; d[i * 4] *= k; d[i * 4 + 1] *= k; d[i * 4 + 2] *= k; } g.putImageData(im, 0, 0); }
function normalMap(c, s, rep) { const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data; const L = (x, y) => { const i = (((y + h) % h) * w + (x + w) % w) * 4; return (d[i] + d[i + 1] + d[i + 2]) / 765; };
  return tex(canvas(w, h, g => { const im = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (L(x - 1, y) - L(x + 1, y)) * s, dy = (L(x, y + 1) - L(x, y - 1)) * s, l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4; im.data[i] = (dx / l * .5 + .5) * 255; im.data[i + 1] = (dy / l * .5 + .5) * 255; im.data[i + 2] = (1 / l * .5 + .5) * 255; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }), { srgb: false, rep }); }

export const M = {};
export function buildMaterials() {
  const std = (k, o) => { const m = zoneMat(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, ...o })); m.name = k; return M[k] = m; };
  const N = 512, n1 = tile(N, [4, 6], 1), n2 = tile(N, [32, 4], 2), n3 = tile(N, [8, 5], 9);
  const base = (col, amt, noise, extra) => canvas(N, N, g => { g.fillStyle = col; g.fillRect(0, 0, N, N); extra && extra(g); overlay(g, N, noise, amt); });
  const wall = base('#fff', .10, n1), wn = base('#888', .5, n2);
  std('wall', { map: tex(wall, { rep: .4 }), normalMap: normalMap(wn, 1.1, .9), normalScale: new THREE.Vector2(.35, .35), roughness: .92 });
  std('gloss', { map: tex(wall, { rep: .4 }), roughness: .34 }); // 油漆墙裙
  std('plain', { roughness: .62 }); std('matte', { roughness: .95 }); std('metal', { roughness: .38, metalness: .75 }); std('paint', { roughness: .42, metalness: .1 }); std('plastic', { roughness: .32 });
  const ter = canvas(N, N, g => { const R = mulberry(4); g.fillStyle = '#c9c6bd'; g.fillRect(0, 0, N, N); for (let i = 0; i < 5200; i++) { g.fillStyle = ['#a7a397', '#e6e3da', '#8b8a84', '#b69c84', '#6e7370'][R() * 5 | 0]; g.globalAlpha = .75; const x = R() * N, y = R() * N, s = 1 + R() * 3.4; g.beginPath(); for (let k = 0; k < 5; k++) g.lineTo(x + Math.cos(k * 1.26 + R()) * s, y + Math.sin(k * 1.26 + R()) * s); g.fill(); } g.globalAlpha = 1; g.strokeStyle = '#9b8a55'; g.lineWidth = 2; g.strokeRect(0, 0, N, N); overlay(g, N, n1, .16); });
  std('terrazzo', { map: tex(ter, { rep: .62 }), roughness: .30, roughnessMap: tex(canvas(N, N, g => { g.fillStyle = '#0c0'; g.fillRect(0, 0, N, N); overlay(g, N, n1, 1.1); }), { srgb: false, rep: .37 }) }); M.terrazzo.roughness = .62;
  const tl = canvas(N, N, g => { const R = mulberry(6); g.fillStyle = '#8f8d86'; g.fillRect(0, 0, N, N); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 226 + R() * 16 | 0; g.fillStyle = `rgb(${v},${v},${v - 5})`; g.fillRect(i * 128 + 2, j * 128 + 2, 124, 124); } overlay(g, N, n1, .10); });
  std('tile', { map: tex(tl, { rep: .5 }), normalMap: normalMap(tl, 1.4, .5), roughness: .28 });
  const con = base('#b9b7b1', .34, n1, g => { g.globalAlpha = .1; const R = mulberry(8); for (let i = 0; i < 900; i++) { g.fillStyle = R() > .5 ? '#000' : '#fff'; g.fillRect(R() * N, R() * N, 2, 2); } g.globalAlpha = 1; });
  std('concrete', { map: tex(con, { rep: .25 }), normalMap: normalMap(con, 1.6, .25), roughness: .93 });
  const brick = (a, b, mort, seed) => canvas(N, N, g => { const R = mulberry(seed); g.fillStyle = mort; g.fillRect(0, 0, N, N); const rows = 16, h = N / rows, w = N / 4; for (let r = 0; r < rows; r++) for (let c = -1; c < 5; c++) { const t = R(); g.fillStyle = `rgb(${a.map((v, i) => lerp(v, b[i], t) | 0)})`; g.fillRect(c * w + (r % 2) * w / 2 + 1.5, r * h + 1.5, w - 3, h - 3); } overlay(g, N, n2, .2); });
  const br = brick([142, 66, 50], [172, 90, 68], '#b3a89a', 3); std('brick', { map: tex(br, { rep: .9 }), normalMap: normalMap(br, 2.2, .9), roughness: .85 });
  const pv = canvas(N, N, g => { const R = mulberry(12); g.fillStyle = '#77736b'; g.fillRect(0, 0, N, N); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const v = 150 + R() * 34 | 0, red = (r + c) % 4 === 0; g.fillStyle = red ? `rgb(${v},${v - 38},${v - 52})` : `rgb(${v},${v - 3},${v - 10})`; g.fillRect(c * 64 + 1.5, r * 64 + 1.5, 61, 61); } overlay(g, N, n1, .28); });
  std('paving', { map: tex(pv, { rep: .31 }), normalMap: normalMap(pv, 1.8, .31), roughness: .88 });
  const as = base('#6b6b6c', .5, n1, g => { const R = mulberry(5); for (let i = 0; i < 16000; i++) { const v = 60 + R() * 120 | 0; g.fillStyle = `rgba(${v},${v},${v},.5)`; g.fillRect(R() * N, R() * N, 1.6, 1.6); } });
  std('asphalt', { map: tex(as, { rep: .3 }), normalMap: normalMap(as, 1.8, .3), roughness: .94 });
  const rub = base('#fff', .22, n1, g => { const R = mulberry(15); for (let i = 0; i < 22000; i++) { g.fillStyle = R() > .5 ? 'rgba(0,0,0,.12)' : 'rgba(255,255,255,.35)'; g.fillRect(R() * N, R() * N, 2, 2); } }); std('rubber', { map: tex(rub, { rep: .5 }), normalMap: normalMap(rub, 1.6, .5), roughness: .96 });
  const gr = canvas(N, N, g => { const R = mulberry(21); g.fillStyle = '#4c6b34'; g.fillRect(0, 0, N, N); for (let i = 0; i < 15000; i++) { const h = 78 + R() * 34, l = 18 + R() * 26; g.strokeStyle = `hsl(${h},${34 + R() * 18}%,${l}%)`; g.lineWidth = 1.3; const x = R() * N, y = R() * N; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - .5) * 8, y - 4 - R() * 9); g.stroke(); } overlay(g, N, n3, .5); });
  std('grass', { map: tex(gr, { rep: .33 }), normalMap: normalMap(gr, 1.6, .33), roughness: 1 });
  const wd = canvas(N, N, g => { const im = g.createImageData(N, N), ns = tile(N, [2, 6], 31); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const w = ns[y * N + ((x / 7 | 0) % N)] * 26 + y / N * 6.283 * 3, r = .5 + .5 * Math.sin(w), v = .80 + .2 * r - .12 * Math.pow(ns[((y * 3) % N) * N + x], 3), i = (y * N + x) * 4; im.data[i] = 255 * v; im.data[i + 1] = 250 * v; im.data[i + 2] = 240 * v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); overlay(g, N, n2, .08); });
  std('wood', { map: tex(wd, { rep: .9 }), roughness: .48, normalMap: normalMap(wd, .7, .9) });
  const fb = canvas(256, 256, g => { g.fillStyle = '#eee'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 4) for (let x = 0; x < 256; x += 4) { g.fillStyle = ((x + y) / 4) % 2 ? '#fff' : '#d8d8d8'; g.fillRect(x, y, 3, 3); } }); std('fabric', { map: tex(fb, { rep: 6 }), normalMap: normalMap(fb, .8, 6), roughness: .98 });
  std('paper', { roughness: .9 }); std('glow', { emissive: '#ffffff', emissiveIntensity: 1, roughness: 1 });
  M.glass = zoneMat(new THREE.MeshStandardMaterial({ color: '#a8c4cf', roughness: .06, metalness: .0, transparent: true, opacity: .13, envMapIntensity: 1.6, depthWrite: false, side: THREE.DoubleSide }));
  M.lamp = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  M.lampOff = new THREE.MeshStandardMaterial({ color: '#cfd4d6', roughness: .4 });
  return M;
}
// 带贴图的独立材质（标语、黑板、海报）
export function picMat(c, o = {}) { const t = c.isTexture ? c : tex(c, { wrap: false }); return zoneMat(new THREE.MeshStandardMaterial({ map: t, roughness: .8, ...o })); }
export function banner(text, w, h, { bg = '#b3161b', fg = '#ffe9a8', font = HEI, size = .72, ls = .12, border } = {}) {
  return canvas(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.10)'); gr.addColorStop(1, 'rgba(0,0,0,.14)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); if (border) { g.strokeStyle = border; g.lineWidth = h * .035; g.strokeRect(h * .05, h * .05, w - h * .1, h * .9); }
    let s = h * size; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = fg; const n = [...text].length; if (n * s * (1 + ls) > w * .95) s = w * .95 / (n * (1 + ls)); g.font = `bold ${s}px ${font}`; const st = s * (1 + ls); [...text].forEach((c, i) => g.fillText(c, w / 2 + (i - (n - 1) / 2) * st, h / 2 + s * .04)); });
}
