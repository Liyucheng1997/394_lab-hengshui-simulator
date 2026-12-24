#!/bin/bash
# pt.sh out 组1 组2 ... ：每组一个浏览器进程并行；单组超时 60s
o=$1; shift; mkdir -p $o; rm -f $o/log_*.txt; for g in "$@"; do timeout 60 node tools/playtest.mjs "$o" $g > "$o/log_${g%%,*}.txt" 2>&1 & done; wait; cat $o/log_*.txt | cut -c1-${W:-420}
