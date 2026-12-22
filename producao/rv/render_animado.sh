#!/bin/bash
# uso: ./render_animado.sh <IdDaComposicao> <saida.mp4>   (renderiza e nivela o som para -14 LUFS)
set -e; t=$(mktemp -d)
B=/opt/pw-browsers/chromium; [ -e $B ] && B="--browser-executable=$B" || B=
npx remotion render src/index.ts "$1" $t/v.mp4 --codec=h264 --crf=20 --concurrency=4 $B --log=error
ffmpeg -y -loglevel error -i $t/v.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=7,aresample=48000" -c:a aac -b:a 192k -movflags +faststart "$2"
