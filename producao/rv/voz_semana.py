"""Narração dos roteiros de src/animado/semana.py: python voz_semana.py <chave> [<chave> ...]   (retoma do que já existe)"""
import json, os, subprocess, sys, torch, torchaudio as ta
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(HERE); sys.path[:0] = [S, HERE, os.path.join(HERE, "src", "animado")]
if os.environ.get("NUCLEOS"): torch.set_num_threads(int(os.environ["NUCLEOS"]))
from cb_tts import synth
from semana import cenas, fala
REF = os.path.join(S, "refs", "ref_faber.wav"); GAP = 0.22; LEAD = 0.35; SR = 24000
for chave in sys.argv[1:]:
    d = os.path.join(HERE, "public", chave); f = os.path.join(d, "frases"); os.makedirs(f, exist_ok=True)
    partes = [torch.zeros(1, int(SR * LEAD))]; t = LEAD; cs = []; notas = []
    for i, tr in enumerate(cenas(chave)):
        arq = os.path.join(f, f"{i}.wav"); txt = fala(tr); ref = os.path.join(f, f"{i}.txt")
        if not (os.path.exists(ref) and open(ref).read() == txt):
            w, nota, sr = synth(txt, 0.65, 0.5, ref=REF, log=lambda *a: None); assert sr == SR
            ta.save(arq, w, SR); open(ref, "w").write(txt); print(f"{chave} {i} nota={nota:.2f} {w.shape[1]/SR:.1f}s", flush=True)
        w, _ = ta.load(arq); dur = w.shape[1] / SR
        cs.append({"startMs": round(t * 1000), "endMs": round((t + dur) * 1000)}); partes += [w, torch.zeros(1, int(SR * GAP))]; t += dur + GAP
    raw = os.path.join(d, "voice_raw.wav"); ta.save(raw, torch.cat(partes, 1), SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af", "loudnorm=I=-16:TP=-1.5,aresample=44100", os.path.join(d, "voice.wav")], check=True)
    json.dump({"durationMs": round((t + 0.6) * 1000), "scenes": cs}, open(os.path.join(d, "data.json"), "w")); print("PRONTO", chave, round(t, 1), flush=True)
