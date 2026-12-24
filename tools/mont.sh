#!/bin/bash
# mont.sh dir out a b c d
cd "$1"; o=$2; shift 2; ffmpeg -y -loglevel error $(for i in "$@"; do echo -i $i.png; done) -filter_complex "[0]scale=960:-1[a];[1]scale=960:-1[b];[2]scale=960:-1[c];[3]scale=960:-1[d];[a][b]hstack[x];[c][d]hstack[y];[x][y]vstack" -frames:v 1 $o.jpg
