#!/bin/bash
# shots.sh out sheet1=a,b,c,d sheet2=... ：构建一次，每张拼图一个进程并行（最多 4 个）
o=$1; shift
node -e "require('esbuild').buildSync({entryPoints:{dev_world:'tools/dev/world.js'},outdir:'dist',bundle:true,format:'iife',logLevel:'error'})" || exit 1
for a in "$@"; do ( n=${a%%=*}; l=${a#*=}; timeout 45 node tools/dev/shot_world.mjs "$o" $l --nobuild && ffmpeg -y -loglevel error $(for i in ${l//,/ }; do echo -i $o/w_$i.png; done) -filter_complex "[0]scale=960:-1[a];[1]scale=960:-1[b];[2]scale=960:-1[c];[3]scale=960:-1[d];[a][b]hstack[x];[c][d]hstack[y];[x][y]vstack" -frames:v 1 $o/$n.jpg ) & done; wait
