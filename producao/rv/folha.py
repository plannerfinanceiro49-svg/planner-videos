"""Folha de conferência: python folha.py <chave> ... [--mock]  -> /tmp/folha/<chave>.jpg (dois instantes por cena)"""
import json, os, subprocess, sys, glob
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "src", "animado"))
from semana import cenas, fala
from storyboards import BOARDS, SELOS
from versao2 import CAPAS
from historias import TITULOS
D = os.environ.get("FOLHA", "/tmp/folha")
mock = "--mock" in sys.argv; ks = [a for a in sys.argv[1:] if a[0] != "-"] or list(BOARDS)
def falso(k):
    t = 350; cs = []
    for tr, b in zip(cenas(k), BOARDS[k]):
        ini = t; ts = []
        for s, fl in tr: d = len(fl) * 66; n = len(s.split()); ts.append({"t": s, "s": t, "e": t + d, "w": [[t + d * i // n, t + d * (i + 1) // n] for i in range(n)]}); t += d
        cs.append({"kind": "palco", "startMs": ini, "endMs": t, "trechos": ts, "dados": b}); t += 220
    return {"durationMs": t + 1500, "cenas": cs, **({"selo": SELOS[k]} if k in SELOS else {}), **({"capa": CAPAS[k]} if k in CAPAS else {}), **({"titulo": TITULOS[k]} if k in TITULOS else {})}
V = {k: falso(k) if mock else json.load(open(os.path.join(HERE, "public", k, "animado.json"))) for k in ks}
P = [[k, 9 if k in TITULOS else 0] for k in ks] if "--capas" in sys.argv else [[k, round((c["startMs"] + (c["endMs"] - c["startMs"]) * x) / 1000 * 30)] for k in ks for c in V[k]["cenas"] for x in (.45, .97)]
os.makedirs(D + "/q", exist_ok=True); [os.remove(f) for f in glob.glob(D + "/q/*")]
json.dump({"videos": V, "pontos": P}, open(D + "/p.json", "w"))
subprocess.run(["npx", "remotion", "render", "src/index.ts", "Folha", D + "/q", "--sequence", f"--frames=0-{len(P)-1}", "--image-format=jpeg", "--scale=0.24", "--props=" + D + "/p.json", "--log=error", "--concurrency=" + os.environ.get("CONC", "4"), "--browser-executable=/opt/pw-browsers/chromium"], check=True, cwd=HERE)
fs = sorted(glob.glob(D + "/q/*.jp*g")); i = 0
if "--capas" in sys.argv:
    ims = [Image.open(f) for f in fs]; w, h = ims[0].size; o = Image.new("RGB", (w * 9, h * -(-len(ims) // 9)))
    for j, im in enumerate(ims): o.paste(im, (j % 9 * w, j // 9 * h))
    o.save(D + "/capas.jpg", quality=88); sys.exit()
for k in ks:
    n = len(V[k]["cenas"]) * 2; ims = [Image.open(f) for f in fs[i:i + n]]; i += n; w, h = ims[0].size
    o = Image.new("RGB", (w * n // 2, h * 2))
    for j, im in enumerate(ims): o.paste(im, (j // 2 * w, j % 2 * h))
    o.save(D + f"/{k}.jpg", quality=85)
fs = [D + f"/{k}.jpg" for k in ks]
for g in range(0, len(fs), 2):
    I = [Image.open(x) for x in fs[g:g + 2]]; o = Image.new("RGB", (max(i.width for i in I), sum(i.height + 8 for i in I))); y = 0
    for i in I: o.paste(i, (0, y)); y += i.height + 8
    o.save(D + f"/G{g // 2}.jpeg", quality=85)
print(ks)
