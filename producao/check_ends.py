"""Para cada frase: volume nos 60 ms antes do corte comparado à fala. Alto = frase cortada."""
import json, sys, torchaudio as ta
import os; R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "rv", "public")
for vid in sys.argv[1:]:
    w, sr = ta.load(f"{R}/{vid}/voice_raw.wav"); x = w[0].abs()
    d = json.load(open(f"{R}/{vid}/data.json"))
    for i, s in enumerate(d["scenes"]):
        a, b = int(s["startMs"]/1000*sr), int(s["endMs"]/1000*sr)
        speech = x[a:b].mean().item(); tail = x[b-int(.12*sr):b-int(.06*sr)].mean().item()
        flag = "CORTADA?" if tail > 0.25 * speech else "ok"
        print(f"{vid} {i+1}: fim/fala = {tail/speech:.2f} {flag}")
