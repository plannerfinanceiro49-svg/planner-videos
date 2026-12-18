"""Narração com Chatterbox (voz 1, referência brasileira) + verificação Whisper + dados para o Remotion."""
import json, os, sys, subprocess, torch, torchaudio as ta
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(HERE)
sys.path.insert(0, S); sys.path.insert(0, HERE)
from cb_tts import synth
from scripts_data import VIDEOS
REF = os.path.join(S, "refs", "ref_faber.wav"); GAP = 0.22; LEAD = 0.35

def words_timing(text, start, end):
    ws = text.split(); weights = [max(2, len(w)) for w in ws]; tot = sum(weights); t = start; out = []
    for w, k in zip(ws, weights):
        d = (end - start) * k / tot; out.append({"text": w, "startMs": round(t*1000), "endMs": round((t+d)*1000)}); t += d
    return out

only = sys.argv[1:] or list(VIDEOS)
data = {}
for vid in only:
    lines = VIDEOS[vid]; d = os.path.join(HERE, "public", vid); os.makedirs(d, exist_ok=True)
    sr = 24000; parts = [torch.zeros(1, int(sr*LEAD))]; t = LEAD; scenes = []
    for i, (show, say, kind, params) in enumerate(lines):
        w, r, sr = synth(say, 0.65, 0.5, ref=REF, log=lambda *a: None)
        ld = w.shape[1] / sr
        print(f"{vid} {i+1}/{len(lines)} sim={r:.2f} {ld:.1f}s", flush=True)
        scenes.append({"kind": kind, "params": params, "text": show, "startMs": round(t*1000),
                       "endMs": round((t+ld)*1000), "words": words_timing(show, t, t+ld)})
        parts += [w, torch.zeros(1, int(sr*GAP))]; t += ld + GAP
    raw = os.path.join(d, "voice_raw.wav"); ta.save(raw, torch.cat(parts, 1), sr)
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",raw,"-af","loudnorm=I=-16:TP=-1.5,aresample=44100",os.path.join(d,"voice.wav")],check=True)
    data[vid] = {"durationMs": round((t+0.6)*1000), "scenes": scenes}
    json.dump(data[vid], open(os.path.join(d, "data.json"), "w"), ensure_ascii=False)
# reescreve data.ts com todos os vídeos disponíveis
out = ["// gerado por make_voice_cb.py\n"]
for vid in VIDEOS:
    p = os.path.join(HERE, "public", vid, "data.json")
    out.append(f"export const {vid} = {open(p).read()};\n")
open(os.path.join(HERE, "src", "data.ts"), "w").write("".join(out))
print("ok")
