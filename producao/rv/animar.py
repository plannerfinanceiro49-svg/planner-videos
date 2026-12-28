"""Prepara um vídeo animado: python animar.py <chave>  (rode depois de make_voice_cb.py <chave>)
1) acha na narração o instante real de cada palavra (Whisper); 2) grava public/<chave>/animado.json;
3) sintetiza efeitos e trilha própria em public/<chave>/trilha.wav (sem áudio de terceiros)."""
import difflib, json, os, re, sys, unicodedata, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "src", "animado"))
from roteiros import ANIMADOS, PAUSAS
from semana import SEMANA, cenas as falas
from storyboards import BOARDS, SELOS
from versao2 import CAPAS
from historias import TITULOS
from num2words import num2words
SR = 44100

def norm(s):
    s = re.sub(r"R\$\s*([\d.]+)", r"\1 reais", s.lower().replace("r$", "R$")); s = re.sub(r"(\d+)h\b", r"\1 horas", s)
    s = re.sub(r"\d[\d.]*", lambda m: num2words(int(re.sub(r"\D", "", m.group())), lang="pt_BR"), s)
    return re.findall(r"[a-z]+", unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode())

def ouvir(wav):
    from faster_whisper import WhisperModel
    segs, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(wav, language="pt", word_timestamps=True)
    juntas = []
    for w in (w for s in segs for w in s.words):
        t = w.word.strip()
        if juntas and (re.match(r"^[.,]\d|^\$", t) or (juntas[-1][0].endswith("$") and t[:1].isdigit())): juntas[-1] = [juntas[-1][0] + t, juntas[-1][1], w.end]
        else: juntas.append([t, w.start, w.end])
    out = []
    for t, a, b in juntas:
        ws = norm(t) or []
        for i, x in enumerate(ws): out.append((x, a + (b - a) * i / len(ws), a + (b - a) * (i + 1) / len(ws)))
    return out

def pausar(chave, dados):
    """copia a narração para voz_animada.wav, com silêncio extra depois das cenas pedidas em PAUSAS"""
    d = os.path.join(HERE, "public", chave)
    with wave.open(os.path.join(d, "voice.wav")) as w: par = w.getparams(); x = np.frombuffer(w.readframes(par.nframes), "<i2").reshape(-1, par.nchannels)
    partes = []; de = 0; soma = 0; cs = dados["cenas"]
    for i, c in enumerate(cs):
        corte = (c["endMs"] + (cs[i+1]["startMs"] if i + 1 < len(cs) else c["endMs"])) // 2  # valor original, antes de somar
        for t in c["trechos"]: t["s"] += soma; t["e"] += soma; t["w"] = [[a + soma, b + soma] for a, b in t["w"]]
        c["startMs"] += soma; c["endMs"] += soma
        p = int(PAUSAS.get(chave, {}).get(c["kind"], 0) * 1000)
        if p: k = corte * par.framerate // 1000; partes += [x[de:k], np.zeros((p * par.framerate // 1000, par.nchannels), "<i2")]; de = k; soma += p
    with wave.open(os.path.join(d, "voz_animada.wav"), "wb") as w: w.setparams(par); w.writeframes(np.concatenate(partes + [x[de:]]).tobytes())
    dados["durationMs"] += soma

def roteiro(chave):
    if chave in ANIMADOS: return ANIMADOS[chave]
    return [("palco", None, tr) for tr in falas(chave)]

def alinhar(chave):
    d = os.path.join(HERE, "public", chave); voz = json.load(open(os.path.join(d, "data.json")))
    ouv = ouvir(os.path.join(d, "voice.wav")); print("ouvido:", " ".join(o[0] for o in ouv))
    cenas = []
    for (kind, soma, trechos), sv in zip(roteiro(chave), voz["scenes"]):
        ini, fim = sv["startMs"], sv["endMs"]
        alvo = [(i, w) for i, (_, fala) in enumerate(trechos) for w in norm(fala)]
        o = [x for x in ouv if ini - 150 <= (x[1] + x[2]) * 500 <= fim + 150]
        tot = sum(len(w) + 1 for _, w in alvo); acc = 0; tp = []
        for _, w in alvo: tp.append([ini + (fim - ini) * acc / tot, ini + (fim - ini) * (acc + len(w)) / tot]); acc += len(w) + 1
        certo = {}
        for a, b, n in difflib.SequenceMatcher(None, [w for _, w in alvo], [x[0] for x in o], autojunk=False).get_matching_blocks():
            for k in range(n): certo[a + k] = (o[b + k][1] * 1000, o[b + k][2] * 1000)
        ks = [-1] + sorted(certo) + [len(alvo)]  # o que o Whisper não reconheceu é interpolado entre vizinhos certos
        for a, b in zip(ks, ks[1:]):
            t0 = certo[a][1] if a >= 0 else ini; t1 = certo[b][0] if b < len(alvo) else fim
            for j, k in enumerate(range(a + 1, b)): n = b - a - 1; tp[k] = [t0 + (t1 - t0) * j / n, t0 + (t1 - t0) * (j + 1) / n]
        for k, v in certo.items(): tp[k] = list(v)
        out = []
        for i, (show, _) in enumerate(trechos):
            ws = [tp[k] for k, (j, _) in enumerate(alvo) if j == i]
            out.append({"t": show, "s": round(ws[0][0]), "e": round(ws[-1][1]), "w": [[round(a), round(b)] for a, b in ws]})
        out[0]["s"] = min(out[0]["s"], max(ini, out[0]["s"])); print(f"{kind:10} {len(certo)}/{len(alvo)} palavras", [(t["t"], t["s"]) for t in out])
        c = {"kind": kind, "startMs": ini, "endMs": fim, "trechos": out}
        if soma is not None: c["soma"] = soma
        cenas.append(c)
    if chave in BOARDS:
        for c, b in zip(cenas, BOARDS[chave]): c["dados"] = b
    return {"durationMs": voz["durationMs"] + 900, "cenas": cenas, **({"selo": SELOS[chave]} if chave in SELOS else {}), **({"capa": CAPAS[chave]} if chave in CAPAS else {}), **({"titulo": TITULOS[chave]} if chave in TITULOS else {})}

# ---------- sons ----------
rng = np.random.default_rng(7)
tt = lambda s: np.arange(int(s * SR)) / SR
def lp(x, k): return np.convolve(x, np.ones(k) / k, "same")
def baque(): t = tt(.4); return (np.sin(2*np.pi*(45*t + 90*(1-np.exp(-t*22))/22)) * np.exp(-t*11) + lp(rng.normal(size=t.size), 25) * np.exp(-t*30) * 1.6)
def vento(s=.28): t = tt(s); return lp(rng.normal(size=t.size), 9) * np.sin(np.pi*t/s)**2 * .8
def pop(f=520): t = tt(.12); return np.sin(2*np.pi*(f*t + 1800*t*t)) * np.exp(-t*32)
def mola_(): t = tt(.42); return np.sin(2*np.pi*(190*t + 210*t*t) + 5*np.sin(2*np.pi*17*t)) * np.exp(-t*6) * .7
def sino(f=1318.5): t = tt(.9); return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for m, a, k in ((1,1,5),(2.76,.4,9),(5.4,.2,14)))
def caixa(): return np.concatenate([sino(1568)[:3500], sino(2093)])
def freio(): t = tt(.36); return np.sign(np.sin(2*np.pi*(1150*t-500*t*t)+3*np.sin(2*np.pi*55*t)))*np.sin(np.pi*t/.36)*.25
def motor(s): t = tt(s); return lp(np.sign(np.sin(2*np.pi*62*t+1.5*np.sin(2*np.pi*4*t))), 40)*np.minimum(1, np.minimum(t*8, (s-t)*8))*.6
def papel(): t = tt(.3); return rng.normal(size=t.size)*(np.sin(2*np.pi*23*t)**2)*np.exp(-t*5)*.35
def toc(): t = tt(.06); return np.sin(2*np.pi*1900*t)*np.exp(-t*90)
def desce(): t = tt(.7); return np.sin(2*np.pi*(700*t-360*t*t)+4*np.sin(2*np.pi*6*t))*np.exp(-t*1.5)*.5
def corda(f, s=.5): t = tt(s); return sum(np.sin(2*np.pi*f*m*t)*np.exp(-t*(7+3*m))/m**1.3 for m in (1,2,3,4))*np.minimum(1, t*400)

def sons_janeiro(dados, por):
    c = {x["kind"]: x for x in dados["cenas"]}; s = lambda k, i: c[k]["trechos"][i]["s"]; Q = 1000/30
    por(vento(.25), 20, .5); por(baque(), 9*Q, 1.0); por(papel(), s("gancho",2), .8); por(mola_(), s("gancho",3)-4*Q, .5); por(desce(), s("gancho",4), .3)
    a = c["ipva"]["startMs"]; por(motor((s("ipva",4)-a)/1000), a, .28); por(pop(), s("ipva",2), .5); por(freio(), s("ipva",4)-6*Q, .6); por(baque(), s("ipva",4)+5*Q, 1.0)
    a = c["material"]["startMs"]; por(baque(), a+3*Q, .9); [por(toc(), a+(14+i*4)*Q, .25) for i in range(9)]; por(pop(600), s("material",1), .6)
    a = c["matricula"]["startMs"]; por(papel(), a+4*Q, 1); por(papel(), a+10*Q, 1); por(mola_(), a+6*Q, .35); por(pop(660), s("matricula",1), .6)
    a = s("iptu",1); por(mola_(), a-2*Q, .5); por(baque(), a+5*Q, .7); por(pop(720), s("iptu",2), .6)
    por(caixa(), s("total",1), .3); por(baque(), s("total",2)+6*Q, .7); por(baque(), s("total",3)+7*Q, 1.1); por(desce(), s("total",3)+18*Q, .35)
    a = c["planilha"]["startMs"]; por(pop(), a+6*Q, .5); por(vento(), s("planilha",2)-3*Q, .4); [por(papel()[:5000], s("planilha",2)+(6+i*6)*Q, .7) for i in range(4)]; por(sino(), s("planilha",3)+13*Q, .3)
    a = c["escolha"]["startMs"]; [por(toc(), a+i*4*Q, .3) for i in range(1, 9)]; por(pop(480), s("escolha",2), .5); por(pop(560), s("escolha",4), .6); por(pop(700), s("escolha",5), .6)
    a = s("seguir",0); por(toc(), a+16*Q, .8); por(caixa(), a+18*Q, .35); por(pop(760), s("seguir",2), .6)

MOEDAS = {"moeda", "pilha", "pote"}
def sons_palco(dados, por):
    """efeitos a partir do storyboard: queda e carimbo batem, moeda tilinta, o resto estala"""
    Q = 1000/30; zero = 0
    if "capa" in dados:  # pancada no primeiro quadro e passagem da capa para a cena (mesma conta de fimDaCapa em Capa.tsx)
        zero = min(51, max(34, round(dados["cenas"][0]["trechos"][1]["s"]/Q)))*Q; por(baque(), 0, .8); por(caixa(), 60, .3); por(vento(), zero - 8*Q, .6); zero -= 8*Q
    elif "titulo" in dados: por(baque(), 0, .7)  # versão 3: sem capa, a cena já começa em andamento
    for x in dados["cenas"]:
        if x["dados"].get("voz"): por(mola_(), x["startMs"] - 5*Q, .45)
        t0 = x["startMs"] - 5*Q if x is not dados["cenas"][0] else 0; tr = x["trechos"]; usados = []
        q = lambda n: max(zero, t0 if n < 0 else tr[int(n)]["s"] - 4*Q + (n % 1)*1000)
        for it in x["dados"]["itens"]:
            t = q(it["em"]); e = it["e"]; a = it["a"]
            if "em" in it["p"] and isinstance(it["p"]["em"], list):
                for i, n in enumerate(it["p"]["em"]):
                    if n >= 0: por(pop(480 + 60*i), q(n), .4)
            if any(abs(t - u) < 70 for u in usados): continue
            usados.append(t)
            if a in ("cai", "carimbo"): por(vento(.2), t - 40, .35); por(baque(), t + (8 if a == "cai" else 7)*Q, .75)
            elif e == "seguir": por(pop(600), t, .5); por(toc(), t + 17*Q, .8); por(caixa(), t + 19*Q, .35)
            elif e in MOEDAS: por(sino(1568 + 90*(len(usados) % 4)), t, .22)
            elif e == "xis": por(mola_(), t, .4)
            elif e == "check": por(sino(), t, .3)
            elif a in ("esq", "dir", "sobe"): por(vento(), t, .45)
            elif a == "pop": por(pop(440 + 70*(len(usados) % 5)), t, .45)

def trilha(dados, dest):
    n = int(dados["durationMs"]/1000*SR) + SR; m = np.zeros(n); fx = np.zeros(n)
    def por(x, ms, v, b=None):
        b = fx if b is None else b; i = max(0, int(ms/1000*SR)); x = x[:max(0, n-i)]; b[i:i+x.size] += x*v
    Q = 1000/30
    for x in dados["cenas"][1:]: por(vento(), x["startMs"] - 5*Q, .5) if not x.get("dados", {}).get("seco") else None
    (sons_palco if "dados" in dados["cenas"][0] else sons_janeiro)(dados, por)
    # trilha: acordes em pizzicato, 112 bpm, sai de leve na cena do total
    b = 60/112; nota = lambda k: 261.63*2**(k/12); acordes = [(0,4,7),(9,12,16),(5,9,12),(7,11,14)]; mel = [12,None,16,14,None,12,9,None]
    for i in range(int(n/SR/b*2)):
        t = i*b/2*1000; ac = acordes[(i//8) % 4]
        if i % 4 == 0: por(corda(nota(ac[0]-12), .6), t, .55, m)
        if i % 2 == 1: [por(corda(nota(k), .3), t, .2, m) for k in ac]
        k = mel[(i + 3*(i//16)) % 8]
        if k is not None and (i//16) % 2: por(corda(nota(k), .4), t, .22, m)
    vol = np.ones(n); c = {x["kind"]: x for x in dados["cenas"]}
    if "total" in c: vol[int((c["total"]["trechos"][3]["s"]+200)/1000*SR):int(c["planilha"]["startMs"]/1000*SR)] = .1; vol = lp(vol, 4000)
    x = fx*.5 + m*vol*.115; f = min(n, int(.7*SR)); x[-f-SR:-SR] *= np.linspace(1, 0, f); x[-SR:] = 0
    x = np.tanh(x*.9); x = x[:int(dados["durationMs"]/1000*SR)]
    with wave.open(dest, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32000).astype("<i2").tobytes())

if __name__ == "__main__":
    for k in sys.argv[1:]:
        d = os.path.join(HERE, "public", k); dados = alinhar(k); pausar(k, dados)
        json.dump(dados, open(os.path.join(d, "animado.json"), "w"), ensure_ascii=False); trilha(dados, os.path.join(d, "trilha.wav")); print("ok")
