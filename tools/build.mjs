import * as esbuild from 'esbuild';
const opt = {
  entryPoints: { game: 'src/main.js' }, outdir: 'dist', bundle: true, format: 'iife', target: 'es2022',
  minify: !process.argv.includes('--dev'), legalComments: 'none', charset: 'utf8', loader: { '.css': 'css' }, logLevel: 'info',
};
if (process.argv.includes('--watch')) { const c = await esbuild.context({ ...opt, minify: false }); await c.watch(); }
else await esbuild.build(opt);
