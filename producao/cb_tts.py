"""Chatterbox pt-BR com verificação por Whisper: gera frase a frase, confere o texto e corta alucinações."""
import os, re, sys, tempfile, difflib, unicodedata, torch, torchaudio as ta
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
from num2words import num2words
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel

_tts = None; _asr = None; _letras = None

# Siglas: como escrever para a voz soletrar, e o que o leitor de letras precisa ouvir.
# Dica: termine a sigla com pausa (vírgula ou ponto) para a última letra não grudar na palavra seguinte.
SIGLAS = {
    "IPVA": ("i-pê-vê-á", "ipe?ve?i?a"), "IPTU": ("i-pê-tê-ú", "ipe?te?u"),
    "CET": ("cê-é-tê", "[cs]e?ete?"), "INSS": ("i-ene-esse-esse", "ie?ne?es+e?es+e?"),
}

def siglas_erradas(texto, wav, sr):
    """Quantas siglas do texto não foram ouvidas letra por letra (o Whisper adivinha a sigla; este modelo escreve só o som)."""
    pend = [v[1] for k, v in SIGLAS.items() if re.search(rf"\b{k}\b", texto)]
    if not pend: return 0
    global _letras
    if _letras is None:
        from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor
        nome = "jonatasgrosman/wav2vec2-large-xlsr-53-portuguese"
        _letras = (Wav2Vec2Processor.from_pretrained(nome), Wav2Vec2ForCTC.from_pretrained(nome).eval())
    proc, mod = _letras
    with torch.no_grad():
        lg = mod(proc(ta.functional.resample(wav[0], sr, 16000).numpy(), sampling_rate=16000, return_tensors="pt").input_values).logits
    som = re.sub(r"[^a-z]", "", unicodedata.normalize("NFKD", proc.batch_decode(lg.argmax(-1))[0]).encode("ascii", "ignore").decode())
    print("   som ouvido:", som, flush=True)
    return sum(not re.search(p, som) for p in pend)
def models():
    global _tts, _asr
    if _tts is None:
        _tts = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
        # limita o tamanho da geração (evita alucinação longa) sem alterar a biblioteca
        _inf = _tts.t3.inference
        def _capped(*a, **k):
            k["max_new_tokens"] = getattr(_tts, "max_tokens", 1000)
            return _inf(*a, **k)
        _tts.t3.inference = _capped
        _asr = WhisperModel("small", device="cpu", compute_type="int8")
    return _tts, _asr

def por_extenso():
    """Símbolos que o Whisper fica proibido de escrever: sem algarismo, % e $ ele escreve os números por extenso, como no texto falado."""
    tk = _asr.hf_tokenizer
    return [-1] + [i for t, i in tk.get_vocab().items() if i < tk.token_to_id("<|endoftext|>") and re.search(r"[\d%$]|Rp$", t)]

def norm(s):
    s = re.sub(r"R\$\s*([\d.,]+)", r"\1 reais", s)
    s = re.sub(r"(\d),00\b", r"\1", s.replace("%", " por cento"))
    s = re.sub(r"\d+(?:[.,]\d+)?", lambda m: num2words(int(re.sub(r"\D", "", m.group())), lang="pt_BR") if m.group().replace('.','').replace(',','').isdigit() else m.group(), s.lower())
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.findall(r"[a-z]+", s)

def trim_end(wav, sr, last_end, next_start):
    """Corta só depois que a voz silencia de verdade (o fim de palavra do Whisper costuma vir cedo)."""
    x = wav[0].abs(); total = x.shape[0]; hop = int(0.01 * sr)
    env = torch.nn.functional.avg_pool1d(x[None, None], int(0.03 * sr), hop, ceil_mode=True)[0, 0]
    thr = max(env.max().item() * 0.03, 1e-4)
    limit = total if next_start is None else int(next_start * sr)
    start = 0 if last_end is None else int(last_end * sr)
    # último trecho com voz antes do limite (frase seguinte alucinada ou fim do arquivo)
    voiced = [i for i in range(start // hop, min(len(env), limit // hop)) if env[i] > thr]
    end = (voiced[-1] + 1) * hop if voiced else start
    if last_end is not None:  # para no primeiro silêncio de 150 ms após a última palavra (descarta ruído/lixo depois)
        limit = min(limit, int((last_end + 0.6) * sr)); end = min(end, limit)
        quiet = 0
        for i in range(start // hop, min(len(env), limit // hop)):
            quiet = quiet + 1 if env[i] <= thr else 0
            if quiet >= 15: end = (i - 14) * hop; break
    end = min(total, end + int(0.08 * sr))
    clip = wav[:, :end].clone(); f = min(int(0.04 * sr), end)
    clip[:, end - f:] *= torch.linspace(1, 0, f)
    return clip

def nota_texto(alvo, ouvido):
    """Semelhança entre as palavras; perde 0,3 quando a última palavra não aparece no fim (final engolido)."""
    fim = max([difflib.SequenceMatcher(None, alvo[-1], w).ratio() for w in ouvido[-3:]] + [0])
    return difflib.SequenceMatcher(None, alvo, ouvido).ratio() - (0.3 if fim < 0.6 else 0)

def nota_do_audio(wav, sr, alvo):
    """Transcreve o áudio já cortado e compara com o texto que ele deveria dizer."""
    tmp = os.path.join(tempfile.gettempdir(), "_cb_corte.wav"); ta.save(tmp, wav, sr)
    melhor = 0
    for sup in ([-1], por_extenso()):  # a segunda escuta (números por extenso) só roda se a primeira reprovar
        ouvido = norm(re.sub(r"(?<=\d)[ ,](?=\d{3}\b)", ".", " ".join(x.text for x in _asr.transcribe(tmp, language="pt", suppress_tokens=sup, **({} if len(sup) == 1 else {"temperature": 0, "max_new_tokens": 150, "condition_on_previous_text": False}))[0])))
        melhor = max(melhor, nota_texto(alvo, ouvido))
        if melhor >= 0.9: break
    return melhor

def synth(text, exaggeration=0.5, cfg=0.5, temperature=0.6, tries=4, log=print, ref=None):
    tts, asr = models()
    target = norm(text)
    falado = text
    for k, (fala, _) in SIGLAS.items(): falado = re.sub(rf"\b{k}\b", fala, falado)
    best = None
    for k in range(tries):
        torch.manual_seed(1234 + k)
        tts.max_tokens = int(25 * (len(falado) / 11.0) * 1.8) + 40
        wav = tts.generate(falado, language_id="pt", audio_prompt_path=ref, exaggeration=exaggeration, cfg_weight=cfg, temperature=temperature)
        tmp = os.path.join(tempfile.gettempdir(), "_cb_tmp.wav"); ta.save(tmp, wav, tts.sr)
        escutas = []
        for sup in ([-1], por_extenso()):  # a segunda escuta (números por extenso) só roda se a primeira reprovar
            segs, _ = asr.transcribe(tmp, language="pt", word_timestamps=True, suppress_tokens=sup, **({} if len(sup) == 1 else {"temperature": 0, "max_new_tokens": 150, "condition_on_previous_text": False}))
            words = []  # junta "R" "$" "6" ".890" num só token para a normalização entender
            for w in (w for s in segs for w in (s.words or [])):
                t = w.word.strip()
                if words and (re.match(r"^[.,]?\d", t) and re.search(r"(\$|\d)$", words[-1][0]) or t.startswith("$") or re.match(r"^[.,]\d", t)):
                    words[-1] = (words[-1][0] + ("" if re.match(r"^[.,$]", t) else " ") + t, words[-1][1], w.end)
                else: words.append((t, w.start, w.end))
            words = [type("W", (), {"word": a, "start": b, "end": c}) for a, b, c in words]
            got = []; ends = []; starts = []
            for w in words:
                for t in norm(w.word): got.append(t); ends.append(w.end); starts.append(w.start)
            # melhor prefixo do transcrito que bate com o alvo
            r1, c1 = 0, len(got)
            for i in range(max(1, min(len(got), len(target) - 3)), min(len(got), len(target) + 4) + 1):
                r = difflib.SequenceMatcher(None, target, got[:i]).ratio()
                if r > r1: r1, c1 = r, i
            while 0 < c1 < len(got) and starts[c1] == starts[c1 - 1]: c1 += 1  # "1.940 reais" é um só pedaço: não corta no meio
            escutas.append((r1, c1, got, ends, starts))
            if r1 >= 0.9: break
        best_r, cut_i, got, ends, starts = max(escutas, key=lambda e: e[0])
        extra = len(got) - cut_i
        clip = trim_end(wav, tts.sr, ends[cut_i - 1] if got else None, starts[cut_i] if extra > 0 else None)
        log(f"   tentativa {k+1}: similaridade {best_r:.2f}, palavras extras cortadas {extra}" + ("" if best_r >= 0.9 else "  ouvido: " + " ".join(got)))
        # o corte também é conferido: às vezes o Whisper marca o fim cedo demais e a última palavra some
        cortado = nota_do_audio(clip, tts.sr, target)
        if cortado < best_r - 0.03:
            inteiro = trim_end(wav, tts.sr, None, starts[cut_i] if extra > 0 else None); n2 = nota_do_audio(inteiro, tts.sr, target)
            log(f"   corte comeu o final ({cortado:.2f}); sem o corte: {n2:.2f}")
            if n2 > cortado: clip, cortado = inteiro, n2
        erradas = siglas_erradas(text, clip, tts.sr); nota = min(best_r, cortado) - erradas
        if best is None or nota > best[0]: best = (nota, clip)
        if nota >= 0.9: break
    return best[1], best[0], tts.sr
