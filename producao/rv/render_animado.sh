#!/bin/bash
# uso: ./render_animado.sh <IdDaComposicao> <saida.mp4>   (renderiza e nivela o som para -14 LUFS)
#      ./render_animado.sh pasta:<chave> <saida.mp4>      (vídeos feitos com storyboards.py)
set -e; t=$(mktemp -d); trap 'rm -rf $t' EXIT
B=/opt/pw-browsers/chromium; [ -e $B ] && B="--browser-executable=$B" || B=
id=$1; X=(); case $1 in pasta:*) id=Animado; X=("--props={\"pasta\":\"${1#pasta:}\"}");; esac
npx remotion render src/index.ts "$id" $t/v.mp4 "${X[@]}" --codec=h264 --crf=20 --concurrency=${CONC:-4} $B --log=error
ffmpeg -y -loglevel error -i $t/v.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=7,aresample=48000" -c:a aac -b:a 192k -movflags +faststart "$2"
