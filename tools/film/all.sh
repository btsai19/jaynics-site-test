#!/bin/bash
# full render, 4 workers with one thread each: first every 8th picture of every shot, then the ones in between; can be stopped and started again
S=/tmp/claude-0/s/286834798707/scratchpad; cd $S; mkdir -p film/hi
( for s in open_ dive tab wat aud hom brand pack line load; do echo $s:8:0; done; echo dive:1:0; for p in 8:4 4:2 4:1 4:3; do for s in open_ brand pack line load tab wat aud hom; do if [ $s = open_ ]; then n=${p%:*}; o=${p#*:}; echo $s:$((n*2)):$o; echo $s:$((n*2)):$((o+n)); else echo $s:$p; fi; done; done ) | xargs -P 4 -I{} nice -n 12 bash -c 'IFS=: read s n o <<< "{}"; [ $s = dive ] && z="1920 1080 10" || z="1600 900 8"; blend/venv/bin/python -I film/shots.py $s $z 1 $n $o film/hi 2>&1 | grep --line-buffered -E "^OK|Error|line [0-9]" | grep --line-buffered -v CUEW'
