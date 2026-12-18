"""Regenera uma frase de um vídeo e encaixa no áudio existente."""
import json, os, sys, subprocess, tempfile, torch, torchaudio as ta
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(HERE)
sys.path.insert(0, S); sys.path.insert(0, HERE)
from cb_tts import synth
from scripts_data import VIDEOS
from make_voice_cb_helpers import words_timing
vid, idx, must = sys.argv[1], int(sys.argv[2]), sys.argv[3]
REF = os.path.join(S, "refs", "ref_faber.wav")
d = os.path.join(HERE, "public", vid); data = json.load(open(os.path.join(d, "data.json")))
raw, sr = ta.load(os.path.join(d, "voice_raw.wav"))
show, say, kind, params = VIDEOS[vid][idx]
wm = WhisperModel("small", device="cpu", compute_type="int8")
for k in range(6):
    w, r, sr2 = synth(say, 0.65, 0.5, ref=REF, log=lambda *a: None); assert sr2 == sr
    ta.save(os.path.join(tempfile.gettempdir(), "_line.wav"), w, sr)
    txt = " ".join(s.text for s in wm.transcribe(os.path.join(tempfile.gettempdir(), "_line.wav"), language="pt")[0]).lower()
    print(k, r, txt, flush=True)
    if must in txt: break
sc = data["scenes"][idx]; a = round(sc["startMs"]/1000*sr); b = round(sc["endMs"]/1000*sr)
new = torch.cat([raw[:, :a], w, raw[:, b:]], 1); shift = w.shape[1]/sr - (b-a)/sr
ld = w.shape[1]/sr; t = sc["startMs"]/1000
sc.update(text=show, params=params, endMs=round((t+ld)*1000), words=words_timing(show, t, t+ld))
for s in data["scenes"][idx+1:]:
    s["startMs"] += round(shift*1000); s["endMs"] += round(shift*1000)
    for x in s["words"]: x["startMs"] += round(shift*1000); x["endMs"] += round(shift*1000)
data["durationMs"] += round(shift*1000)
ta.save(os.path.join(d, "voice_raw.wav"), new, sr)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",os.path.join(d,"voice_raw.wav"),"-af","loudnorm=I=-16:TP=-1.5,aresample=44100",os.path.join(d,"voice.wav")],check=True)
json.dump(data, open(os.path.join(d, "data.json"), "w"), ensure_ascii=False)
out = ["// gerado por make_voice_cb.py\n"] + [f"export const {v} = {open(os.path.join(HERE,'public',v,'data.json')).read()};\n" for v in VIDEOS]
open(os.path.join(HERE, "src", "data.ts"), "w").write("".join(out)); print("ok", shift)
