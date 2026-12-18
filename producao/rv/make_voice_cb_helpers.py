def words_timing(text, start, end):
    ws = text.split(); weights = [max(2, len(w)) for w in ws]; tot = sum(weights); t = start; out = []
    for w, k in zip(ws, weights):
        d = (end - start) * k / tot; out.append({"text": w, "startMs": round(t*1000), "endMs": round((t+d)*1000)}); t += d
    return out

