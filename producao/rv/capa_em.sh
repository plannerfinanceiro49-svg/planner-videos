#!/bin/bash
# uso: ./capa_em.sh <chave em versao2.SOLTAS> <video.mp4> <saida.mp4> [corte]   (troca a abertura de um vídeo pronto pela capa animada)
set -e; cd "$(dirname "$0")"; t=$(mktemp -d); trap 'rm -rf $t' EXIT; c=${4:-0.3}
python3 -c "import sys,json;sys.path.insert(0,'src/animado');from versao2 import SOLTAS;json.dump({'d':SOLTAS['$1']},open('$t/p.json','w'))"
B=/opt/pw-browsers/chromium; [ -e $B ] && B="--browser-executable=$B" || B=
npx remotion render src/index.ts CapaSolta $t/c.mov --props=$t/p.json --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png --concurrency=${CONC:-3} $B --log=error
../.venv/bin/python - $t <<'P'
import sys,wave,json; sys.argv=[sys.argv[0],sys.argv[1]]; import numpy as np; sys.path.insert(0,'.'); import animar as a
x=np.zeros(int(1.6*a.SR))
def por(s,ms,v): i=int(ms/1000*a.SR); s=s[:x.size-i]; x[i:i+s.size]+=s*v
por(a.baque(),0,.8); por(a.caixa(),60,.3); por(a.vento(),1060,.6)
with wave.open(sys.argv[1]+'/s.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(a.SR); w.writeframes((np.tanh(x*.45)*32000).astype('<i2').tobytes())
P
ffmpeg -y -loglevel error -ss $c -i "$2" -i $t/c.mov -i $t/s.wav -filter_complex "[0:v]setpts=PTS-STARTPTS[v];[v][1:v]overlay=eof_action=pass,format=yuv420p[o];[0:a]asetpts=PTS-STARTPTS[a];[2:a]aresample=48000[s];[a][s]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=7,aresample=48000[m]" -map "[o]" -map "[m]" -r 30 -c:v libx264 -crf 19 -preset medium -c:a aac -b:a 192k -movflags +faststart "$3"
