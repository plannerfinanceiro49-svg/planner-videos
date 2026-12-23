"""Narração dos roteiros de src/animado/semana.py: python voz_semana.py <chave> [<chave> ...]   (retoma do que já existe)"""
import glob, hashlib, json, os, subprocess, sys, torch, torchaudio as ta
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(HERE); sys.path[:0] = [S, HERE, os.path.join(HERE, "src", "animado")]
if os.environ.get("NUCLEOS"): torch.set_num_threads(int(os.environ["NUCLEOS"]))
from cb_tts import synth
import versao2
from semana import cenas, fala
from storyboards import BOARDS
REF = os.path.join(S, "refs", "ref_faber.wav"); GAP = 0.12; LEAD = 0.05; SR = 24000
RITMO = 1.08; TOM = {"porco": 1.33, "boleto": 0.8}  # o boleto é a mesma voz, mais grave; narração um pouco mais viva; o porquinho é a mesma voz, mais aguda
def pronta(txt):
    """frase já gravada em qualquer vídeo (as cenas mudam de ordem entre versões)"""
    for r in glob.glob(os.path.join(HERE, "public", "*", "frases", "*.txt")):
        if open(r).read() == txt and os.path.exists(r[:-3] + "wav"): return ta.load(r[:-3] + "wav")[0]
def estilo(w, quem):
    """acelera sem mudar o tom; na fala do porquinho, sobe o tom"""
    a, b = f"/tmp/_estilo{os.getpid()}a.wav", f"/tmp/_estilo{os.getpid()}b.wav"; ta.save(a, w, SR)
    filtro = f"rubberband=pitch={TOM[quem]}:tempo={1.05 if quem == 'porco' else 1.12}" if quem else f"rubberband=tempo={RITMO}"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a, "-af", filtro + f",aresample={SR}", b], check=True); return ta.load(b)[0]
so_frases = "--so-frases" in sys.argv
for chave in [a for a in sys.argv[1:] if a[0] != "-"]:
    d = os.path.join(HERE, "public", chave); f = os.path.join(d, "frases"); os.makedirs(f, exist_ok=True)
    partes = [torch.zeros(1, int(SR * LEAD))]; t = LEAD; cs = []; notas = []
    for i, tr in enumerate(cenas(chave)):
        txt = fala(tr); w = pronta(txt)
        if w is None:
            nome = hashlib.md5(txt.encode()).hexdigest()[:10]; arq = os.path.join(f, nome + ".wav"); ref = os.path.join(f, nome + ".txt")
            w, nota, sr = synth(txt, 0.65, 0.5, ref=REF, log=print); assert sr == SR
            ta.save(arq, w, SR); open(ref, "w").write(txt); print(f"{chave} {i} nota={nota:.2f} {w.shape[1]/SR:.1f}s", flush=True)
        if so_frases: continue
        w = estilo(w, BOARDS[chave][i].get("voz")); dur = w.shape[1] / SR
        cs.append({"startMs": round(t * 1000), "endMs": round((t + dur) * 1000)}); partes += [w, torch.zeros(1, int(SR * GAP))]; t += dur + GAP
    if so_frases: continue
    raw = os.path.join(d, "voice_raw.wav"); ta.save(raw, torch.cat(partes, 1), SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af", "loudnorm=I=-16:TP=-1.5,aresample=44100", os.path.join(d, "voice.wav")], check=True)
    json.dump({"durationMs": round((t + 0.6) * 1000), "scenes": cs}, open(os.path.join(d, "data.json"), "w")); print("PRONTO", chave, round(t, 1), flush=True)
