"""Chatterbox pt-BR com verificação por Whisper: gera frase a frase, confere o texto e corta alucinações."""
import os, re, sys, tempfile, difflib, unicodedata, torch, torchaudio as ta
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
from num2words import num2words
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel

_tts = None; _asr = None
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

def norm(s):
    s = re.sub(r"R\$\s*([\d.,]+)", r"\1 reais", s)
    s = s.replace("%", " por cento")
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

def synth(text, exaggeration=0.5, cfg=0.5, temperature=0.6, tries=4, log=print, ref=None):
    tts, asr = models()
    target = norm(text)
    best = None
    for k in range(tries):
        torch.manual_seed(1234 + k)
        tts.max_tokens = int(25 * (len(text) / 11.0) * 1.8) + 40
        wav = tts.generate(text, language_id="pt", audio_prompt_path=ref, exaggeration=exaggeration, cfg_weight=cfg, temperature=temperature)
        tmp = os.path.join(tempfile.gettempdir(), "_cb_tmp.wav"); ta.save(tmp, wav, tts.sr)
        segs, _ = asr.transcribe(tmp, language="pt", word_timestamps=True)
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
        best_r, cut_i = 0, len(got)
        for i in range(max(1, min(len(got), len(target) - 3)), min(len(got), len(target) + 4) + 1):
            r = difflib.SequenceMatcher(None, target, got[:i]).ratio()
            if r > best_r: best_r, cut_i = r, i
        extra = len(got) - cut_i
        clip = trim_end(wav, tts.sr, ends[cut_i - 1] if got else None, starts[cut_i] if extra > 0 else None)
        log(f"   tentativa {k+1}: similaridade {best_r:.2f}, palavras extras cortadas {extra}")
        if best is None or best_r > best[0]: best = (best_r, clip)
        if best_r >= 0.9: break
    return best[1], best[0], tts.sr
