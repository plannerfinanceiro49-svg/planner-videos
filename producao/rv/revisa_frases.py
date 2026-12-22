"""Reouve as frases já gravadas (public/<chave>/frases) e aponta as ruins (com --apaga, voz_semana.py regrava essas): python revisa_frases.py [chave ...]"""
import glob, os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.dirname(HERE)]
from cb_tts import norm, nota_texto
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("NUCLEOS", 2)))
for t in sorted(glob.glob(os.path.join(HERE, "public", "*", "frases", "*.txt"))):
    k = t.split(os.sep)[-3]
    if [a for a in sys.argv[1:] if a[0] != '-'] and k not in sys.argv[1:]: continue
    alvo = open(t).read(); ouv = " ".join(s.text.strip() for s in m.transcribe(t[:-3] + "wav", language="pt")[0])
    n = nota_texto(norm(alvo), norm(re.sub(r"(?<=\d)[ ,](?=\d{3}\b)", ".", ouv)))
    if n < 0.9:
        print(f"{k} {os.path.basename(t)} {n:.2f}\n   era:    {alvo}\n   ouvido: {ouv}", flush=True)
        if '--apaga' in sys.argv: os.remove(t)
