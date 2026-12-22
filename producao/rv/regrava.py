"""Regrava algumas frases de um vídeo e refaz os tempos: python regrava.py <chave> 1,4,7"""
import json, os, subprocess, sys, torch, torchaudio as ta
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(HERE); sys.path[:0] = [S, HERE]
from cb_tts import synth
from scripts_data import VIDEOS
from make_voice_cb_helpers import words_timing
vid, quais = sys.argv[1], [int(x) for x in sys.argv[2].split(",")]
d = os.path.join(HERE, "public", vid); data = json.load(open(os.path.join(d, "data.json"))); raw, sr = ta.load(os.path.join(d, "voice_raw.wav"))
partes = []; fim = 0; desvio = 0
for i, sc in enumerate(data["scenes"]):
    show, say, kind, params = VIDEOS[vid][i]
    a, b = round(sc["startMs"] / 1000 * sr), round(sc["endMs"] / 1000 * sr)
    clip = raw[:, a:b]
    if i in quais: clip, nota, _ = synth(say, 0.65, 0.5, ref=os.path.join(S, "refs", "ref_faber.wav")); print("frase", i, "nota", round(nota, 2), flush=True)
    partes += [raw[:, fim:a], clip]; fim = b
    ini = sc["startMs"] + desvio; dur = round(clip.shape[1] / sr * 1000); desvio += dur - (sc["endMs"] - sc["startMs"])
    sc.update(text=show, kind=kind, params=params, startMs=ini, endMs=ini + dur, words=words_timing(show, ini / 1000, (ini + dur) / 1000))
data["durationMs"] += desvio; partes.append(raw[:, fim:])
ta.save(os.path.join(d, "voice_raw.wav"), torch.cat(partes, 1), sr)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(d, "voice_raw.wav"), "-af", "loudnorm=I=-16:TP=-1.5,aresample=44100", os.path.join(d, "voice.wav")], check=True)
json.dump(data, open(os.path.join(d, "data.json"), "w"), ensure_ascii=False)
print("ok")
