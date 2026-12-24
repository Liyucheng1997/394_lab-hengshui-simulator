import * as esbuild from 'esbuild'; import { chromium } from 'playwright-core'; import path from 'path';
await esbuild.build({ entryPoints: { dev_human: 'tools/dev/human.js' }, outdir: 'dist', bundle: true, format: 'iife', logLevel: 'error' });
const out = process.argv[2], b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1600, height: 900 } });
p.on('console', m => console.log(m.text().slice(0, 600))); p.on('pageerror', e => { console.log('ERR', e.stack.slice(0, 800)); process.exit(1); });
await p.goto('file:///' + path.resolve('tools/dev/human.html').replace(/\\/g, '/')); await p.waitForFunction('window.ready', null, { timeout: 25000 });
console.log(await p.evaluate('[genMs, JSON.stringify(tris)]'));
const S = {
  body: [[{ x: -1.8, kind: 'boy', clip: 'stand' }, { x: -.9, kind: 'girl', clip: 'stand', parts: 0 }, { x: 0, kind: 'man', clip: 'handsback', outfit: 'TEACHER', parts: 1 }, { x: .9, kind: 'woman', clip: 'idle', outfit: 'FLORAL', parts: 0 }, { x: 1.8, kind: 'boy', clip: 'stand', ry: 3.14, seed: .7 }], [0, 1.3, 5.6], [0, .9, 0], 32],
  face: [[{ x: -.45, kind: 'boy', clip: 'stand', parts: 0 }, { x: -.15, kind: 'girl', clip: 'stand', parts: 0, ry: .3 }, { x: .15, kind: 'boy', clip: 'stand', expr: 'TIRED', parts: 1, seed: .8 }, { x: .45, kind: 'man', clip: 'stand', outfit: 'SUIT', expr: 'STERN', parts: 1, ry: -.4 }], [0, 1.6, 1.7], [0, 1.52, 0], 30],
  move: [[{ x: -2, clip: 'walk', ry: 1.2 }, { x: -1, clip: 'run', ry: 1.2, t: .3 }, { x: 0, clip: 'jog', ry: .8, parts: 2 }, { x: 1, clip: 'fist', expr: 'TALK' }, { x: 2, clip: 'patrol', ry: -1, kind: 'man', outfit: 'SUIT' }], [0, 1.4, 6], [0, .9, 0], 32],
  sit: [[{ x: -2, clip: 'sitWrite', parts: 5, ry: .9 }, { x: -1, clip: 'sitListen', ry: .9 }, { x: 0, clip: 'sitDoze', ry: .9 }, { x: 1, clip: 'sitRead', ry: .9, parts: 2, expr: 'TALK' }, { x: 2, clip: 'sitEat', ry: .9 }], [0, 1.5, 5.5], [0, .7, 0], 32],
};
for (const k of (process.argv[3] || 'body,face,move,sit').split(',')) { console.log(k, await p.evaluate(a => shot(...a), S[k])); await p.screenshot({ path: out + '/h_' + k + '.png' }); }
await b.close();
