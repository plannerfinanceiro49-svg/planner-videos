import React from "react";
import {
  AbsoluteFill, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/Montserrat";

const { fontFamily } = loadFont("normal", { weights: ["600", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  bg: "#FBF8F1", dark: "#14532D", green: "#1F7A5C", mint: "#E8F5EF", orange: "#E07A5F",
  red: "#D64545", ink: "#1D2939", grey: "#667085", yellow: "#FFD43B", white: "#FFFFFF",
};
const EMOJI = "'Noto Color Emoji'";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

type Word = { text: string; startMs: number; endMs: number };
type Scene = { kind: string; params: any; text: string; startMs: number; endMs: number; words: Word[] };
export type VideoData = { durationMs: number; scenes: Scene[] };

const useEnter = (delay = 0, damping = 12) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass: 0.6 } });
};
const brl = (n: number) => "R$ " + Math.round(n).toLocaleString("pt-BR");

/* ---------------- fundo vivo ---------------- */
const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 900, height: 900, borderRadius: 450, background: "#D7EFE3",
        left: -300 + Math.sin(f / 50) * 60, top: -250 + Math.cos(f / 60) * 50, filter: "blur(40px)", opacity: 0.8 }} />
      <div style={{ position: "absolute", width: 700, height: 700, borderRadius: 350, background: "#FCE3D9",
        right: -260 + Math.cos(f / 45) * 50, top: 900 + Math.sin(f / 55) * 70, filter: "blur(50px)", opacity: 0.7 }} />
    </AbsoluteFill>
  );
};

const Progress: React.FC<{ total: number }> = ({ total }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top: 0, left: 0, height: 14, background: C.green,
      width: interpolate(f, [0, total], [0, 1080], clamp), borderRadius: 7 }} />
  );
};

const Brand: React.FC = () => (
  <div style={{ position: "absolute", top: 60, left: 60, display: "flex", alignItems: "center", gap: 14,
    background: C.white, borderRadius: 40, padding: "12px 26px", boxShadow: "0 6px 20px rgba(0,0,0,.08)" }}>
    <div style={{ width: 22, height: 22, borderRadius: 11, background: C.green }} />
    <span style={{ fontFamily, fontWeight: 800, fontSize: 30, color: C.dark }}>Planner Financeiro 2027</span>
  </div>
);

/* ---------------- legendas palavra a palavra ---------------- */
const Captions: React.FC<{ scenes: Scene[] }> = ({ scenes }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const ms = (f / fps) * 1000;
  const pages: Word[][] = [];
  scenes.forEach((s) => {
    let cur: Word[] = [];
    s.words.forEach((w, i) => {
      cur.push(w);
      const punct = /[.,?!:]$/.test(w.text);
      if (cur.length === 3 || punct || i === s.words.length - 1) { pages.push(cur); cur = []; }
    });
  });
  const page = pages.find((p, i) => ms >= p[0].startMs && ms < (pages[i + 1] ? Math.min(pages[i + 1][0].startMs, p[p.length - 1].endMs + 400) : p[p.length - 1].endMs + 600));
  if (!page) return null;
  const pf = ((page[0].startMs / 1000) * fps);
  const pop = spring({ frame: f - pf, fps, config: { damping: 14, mass: 0.5 } });
  return (
    <div style={{ position: "absolute", top: 1215, left: 90, right: 90, display: "flex", flexWrap: "wrap",
      justifyContent: "center", gap: "10px 46px", scale: String(interpolate(pop, [0, 1], [0.85, 1])) }}>
      {page.map((w, i) => {
        const active = ms >= w.startMs && ms < w.endMs + 80;
        return (
          <span key={i} style={{ fontFamily, fontWeight: 900, fontSize: 84, lineHeight: 1.12, textTransform: "uppercase",
            color: active ? C.yellow : C.white, WebkitTextStroke: "14px #111", paintOrder: "stroke fill",
            scale: active ? "1.08" : "1", textShadow: "0 8px 0 rgba(0,0,0,.25)" }}>
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

/* ---------------- cenas ---------------- */
const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const enter = useEnter(0, 15);
  return (
    <AbsoluteFill style={{ top: 170, height: 1010, alignItems: "center", justifyContent: "center",
      opacity: enter, translate: `0px ${interpolate(enter, [0, 1], [60, 0])}px`,
      scale: String(1 + f * 0.0007) }}>
      {children}
    </AbsoluteFill>
  );
};

const Hook: React.FC<{ p: any }> = ({ p }) => {
  const f = useCurrentFrame();
  const e = useEnter(0, 8); const t = useEnter(5, 10);
  const shake = f < 18 ? Math.sin(f * 2.2) * (18 - f) * 0.8 : 0;
  return (
    <Stage>
      <div style={{ fontFamily: EMOJI, fontSize: 260, scale: String(e), rotate: `${Math.sin(f / 6) * 8}deg` }}>{p.emoji}</div>
      <div style={{ fontFamily, fontWeight: 900, fontSize: 170, color: C.ink, letterSpacing: -4, scale: String(t),
        translate: `${shake}px 0px`, textAlign: "center" }}>{p.title}</div>
      <div style={{ fontFamily, fontWeight: 800, fontSize: 64, color: C.white, background: C.orange, padding: "10px 34px",
        borderRadius: 20, rotate: "-2deg", opacity: t }}>{p.sub}</div>
    </Stage>
  );
};

const Stat: React.FC<{ p: any }> = ({ p }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const v = interpolate(f, [4, 1.2 * fps], [0, p.value], { ...clamp, easing: Easing.out(Easing.cubic) });
  const done = f > 1.2 * fps;
  return (
    <Stage>
      <div style={{ background: C.white, borderRadius: 50, padding: "60px 70px", width: 880, textAlign: "center",
        boxShadow: "0 30px 60px rgba(0,0,0,.10)", borderTop: `16px solid ${p.bad ? C.red : C.green}` }}>
        <div style={{ fontFamily, fontWeight: 900, fontSize: (p.prefix ? 160 : 230), whiteSpace: "nowrap", color: p.bad ? C.red : C.green, letterSpacing: -6,
          scale: done ? String(1 + Math.sin((f - 1.2 * fps) / 3) * 0.02) : "1" }}>
          {(p.prefix || "") + Math.round(v).toLocaleString("pt-BR") + (p.suffix || "")}
        </div>
        <div style={{ fontFamily, fontWeight: 800, fontSize: 52, color: C.ink, lineHeight: 1.2 }}>{p.label}</div>
        <div style={{ fontFamily, fontWeight: 600, fontSize: 28, color: C.grey, marginTop: 24 }}>{p.calc ? "" : "Fonte: "}{p.source}</div>
      </div>
    </Stage>
  );
};

const Question: React.FC<{ p: any }> = ({ p }) => {
  const f = useCurrentFrame(); const e = useEnter(0, 9); const e2 = useEnter(8, 10);
  return (
    <Stage>
      <div style={{ fontFamily: EMOJI, fontSize: 230, scale: String(e), translate: `0px ${Math.sin(f / 7) * 12}px` }}>{p.emoji}</div>
      <div style={{ position: "relative", background: C.dark, color: C.white, fontFamily, fontWeight: 900, fontSize: 92,
        padding: "40px 60px", borderRadius: 50, textAlign: "center", width: 860, scale: String(e2), marginTop: 30 }}>
        {p.text}
      </div>
    </Stage>
  );
};

const BARS = [["🏠 Moradia", 1100], ["🛒 Mercado", 708], ["💡 Contas", 247], ["🍔 Delivery", 199], ["🚗 Transporte", 180], ["📺 Assinaturas", 45]] as const;
const Bars: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const badge = spring({ frame: f - 2.2 * fps, fps, config: { damping: 9 } });
  return (
    <Stage>
      <div style={{ background: C.white, borderRadius: 44, padding: "50px 56px", width: 920, boxShadow: "0 30px 60px rgba(0,0,0,.10)", position: "relative" }}>
        <div style={{ fontFamily, fontWeight: 900, fontSize: 48, color: C.dark, marginBottom: 26 }}>Gastos de janeiro</div>
        {BARS.map(([k, v], i) => {
          const hot = k.includes("Delivery") || k.includes("Assinaturas");
          const w = interpolate(f, [6 + i * 5, 26 + i * 5], [0, (v / 1100) * 560], { ...clamp, easing: Easing.out(Easing.cubic) });
          return (
            <div key={k} style={{ marginBottom: 20 }}>
              <div style={{ fontFamily, fontWeight: 800, fontSize: 36, color: C.ink }}>{k}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ height: 40, width: w, background: hot ? C.orange : "#7FC8A9", borderRadius: 14 }} />
                <span style={{ fontFamily, fontWeight: 800, fontSize: 36, color: hot ? C.orange : C.ink, opacity: w > 5 ? 1 : 0 }}>{brl(v)}</span>
              </div>
            </div>
          );
        })}
        <div style={{ position: "absolute", right: -30, bottom: -60, background: C.red, color: C.white, fontFamily, fontWeight: 900,
          fontSize: 44, padding: "22px 30px", borderRadius: 26, rotate: "-4deg", scale: String(badge), boxShadow: "0 16px 30px rgba(0,0,0,.2)", textAlign: "center" }}>
          Delivery: R$ 199/mês<br />= R$ 2.388 por ano <span style={{ fontFamily: EMOJI }}>😱</span>
        </div>
      </div>
    </Stage>
  );
};

const Phone: React.FC<{ p?: any }> = ({ p = {} }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  const pan = interpolate(f, [0.6 * fps, 3.2 * fps], [0, p.panX ?? -760], ease);
  const panY = interpolate(f, [0.6 * fps, 3.2 * fps], [0, p.panY ?? 0], ease);
  const tap = spring({ frame: f - 0.3 * fps, fps, config: { damping: 10 } });
  return (
    <Stage>
      <div style={{ width: 640, height: 1000, borderRadius: 70, background: "#111", padding: 22, boxShadow: "0 40px 80px rgba(0,0,0,.25)", rotate: "-3deg" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 52, overflow: "hidden", background: C.white, position: "relative" }}>
          <Img src={staticFile(p.img ?? "dashboard.png")} style={{ ...(p.imgW ? { width: p.imgW } : { height: 956 }), position: "absolute", left: pan, top: panY }} />
        </div>
      </div>
      <div style={{ position: "absolute", fontFamily: EMOJI, fontSize: 150, left: 640, top: 540, scale: String(interpolate(tap, [0, 1], [1.4, 1])), opacity: tap }}>👆</div>
    </Stage>
  );
};

const Comment: React.FC<{ p: any }> = ({ p }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = useEnter(0, 11);
  const chars = Math.floor(interpolate(f, [0.5 * fps, 1.6 * fps], [0, p.text.length], clamp));
  const likes = Math.floor(interpolate(f, [1.6 * fps, 3 * fps], [0, 248], clamp));
  return (
    <Stage>
      <div style={{ fontFamily, fontWeight: 900, fontSize: 90, color: C.dark, marginBottom: 50, scale: String(e) }}>
        COMENTA AÍ <span style={{ fontFamily: EMOJI }}>👇</span>
      </div>
      <div style={{ background: C.white, borderRadius: 40, padding: "36px 40px", width: 880, display: "flex", gap: 28,
        boxShadow: "0 30px 60px rgba(0,0,0,.12)", translate: `0px ${interpolate(e, [0, 1], [80, 0])}px` }}>
        <div style={{ width: 110, height: 110, borderRadius: 55, background: C.orange, flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily, fontWeight: 800, fontSize: 36, color: C.grey }}>@{p.user}</div>
          <div style={{ fontFamily: `${fontFamily}, ${EMOJI}`, fontWeight: 800, fontSize: 54, color: C.ink, minHeight: 70 }}>
            {Array.from(p.text).slice(0, chars).join("")}<span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: C.green }}>|</span>
          </div>
        </div>
        <div style={{ textAlign: "center", fontFamily, fontWeight: 800, fontSize: 30, color: C.grey }}>
          <div style={{ fontFamily: EMOJI, fontSize: 56 }}>❤️</div>{likes}
        </div>
      </div>
    </Stage>
  );
};

const CTA: React.FC<{ p?: any }> = ({ p = {} }) => {
  const f = useCurrentFrame(); const e = useEnter(0, 9); const e2 = useEnter(8, 10);
  return (
    <Stage>
      <Img src={staticFile("capa.png")} style={{ height: 640, borderRadius: 24, rotate: `${-6 + Math.sin(f / 15) * 2}deg`,
        scale: String(e), boxShadow: "0 40px 80px rgba(0,0,0,.3)" }} />
      <div style={{ position: "absolute", top: 70, right: 120, background: C.yellow, borderRadius: 150, width: 300, height: 300,
        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", rotate: "12deg", scale: String(e2),
        fontFamily, fontWeight: 900, color: C.ink, boxShadow: "0 14px 30px rgba(0,0,0,.2)" }}>
        <span style={{ fontSize: 30 }}>SÓ</span><span style={{ fontSize: 60, whiteSpace: "nowrap" }}>R$ 14,90</span>
      </div>
      <div style={{ fontFamily, fontWeight: 900, fontSize: p.label ? 70 : 84, color: C.white, background: C.green, borderRadius: 70,
        padding: p.label ? "20px 48px" : "22px 60px", marginTop: 40, scale: String(e2) }}>
        {p.label ?? "LINK NA BIO"} <span style={{ fontFamily: EMOJI, display: "inline-block", translate: `0px ${Math.abs(Math.sin(f / 5)) * -14}px` }}>{p.icon ?? "👆"}</span>
      </div>
      {p.sub && <div style={{ fontFamily, fontWeight: 800, fontSize: 54, color: C.ink, background: C.white, borderRadius: 40,
        padding: "14px 40px", marginTop: 26, scale: String(e2) }}>{p.sub}</div>}
    </Stage>
  );
};

const Stack: React.FC<{ p: any }> = ({ p }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <Stage>
      {p.items.map(([a, b]: [string, string], i: number) => {
        const s = spring({ frame: f - i * 0.6 * fps, fps, config: { damping: 11 } });
        return (
          <div key={a} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: 860, background: C.white,
            borderRadius: 34, padding: "34px 46px", marginBottom: 30, boxShadow: "0 20px 40px rgba(0,0,0,.10)",
            translate: `${interpolate(s, [0, 1], [i % 2 ? 900 : -900, 0])}px 0px`, rotate: `${(i - 1) * 2}deg` }}>
            <span style={{ fontFamily: `${fontFamily}, ${EMOJI}`, fontWeight: 900, fontSize: 60, color: C.ink }}>{a}</span>
            <span style={{ fontFamily, fontWeight: 900, fontSize: 52, color: C.orange }}>{b}</span>
          </div>
        );
      })}
    </Stage>
  );
};

const MES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const Months: React.FC<{ p: any }> = ({ p }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <Stage>
      <div style={{ fontFamily, fontWeight: 900, fontSize: 56, color: C.dark, marginBottom: 30 }}>Fatura já comprometida</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 210px)", gap: 22 }}>
        {p.values.map((v: number, i: number) => {
          const g = interpolate(f, [4 + i * 3, 22 + i * 3], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
          const hot = i === 1 || i === 2;
          const pulse = hot && f > 1.4 * fps ? 1 + Math.sin(f / 4) * 0.04 : 1;
          return (
            <div key={i} style={{ height: 200, background: C.white, borderRadius: 28, position: "relative", overflow: "hidden",
              boxShadow: "0 10px 24px rgba(0,0,0,.08)", scale: String(pulse), outline: hot && f > 1.4 * fps ? `8px solid ${C.red}` : "none" }}>
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${(v / 577) * 100 * g}%`, background: hot ? "#F5B7A5" : "#FBD9CC" }} />
              <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily, fontWeight: 800, fontSize: 38, color: C.grey }}>{MES[i]}</div>
              <div style={{ position: "absolute", bottom: 24, width: "100%", textAlign: "center", fontFamily, fontWeight: 900, fontSize: 40, color: v ? C.ink : C.grey }}>
                {v ? brl(v * g) : "–"}
              </div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

const Check: React.FC<{ p: any }> = ({ p }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const stamp = spring({ frame: f - 1.1 * fps, fps, config: { damping: 8 } });
  return (
    <Stage>
      <div style={{ fontWeight: 900, fontSize: 96, color: C.ink, marginBottom: 40, maxWidth: 940, textAlign: "center", lineHeight: 1.1, fontFamily: `${fontFamily}, ${EMOJI}` }}>{p.text}</div>
      <div style={{ width: 380, height: 380, borderRadius: 190, background: C.green, display: "flex", alignItems: "center", justifyContent: "center",
        scale: String(interpolate(stamp, [0, 1], [2.2, 1])), opacity: stamp, rotate: "-8deg", boxShadow: "0 30px 60px rgba(31,122,92,.4)" }}>
        <span style={{ fontSize: 230, color: C.white, fontFamily, fontWeight: 900 }}>✓</span>
      </div>
      <div style={{ fontFamily: `${fontFamily}, ${EMOJI}`, fontWeight: 800, fontSize: 60, color: C.green, marginTop: 40, opacity: stamp }}>{p.ok}</div>
    </Stage>
  );
};

const Debt: React.FC<{ p: any }> = ({ p }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const v = interpolate(f, [0.3 * fps, 3.2 * fps], [p.from, p.to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const months = Math.round(interpolate(f, [0.3 * fps, 3.2 * fps], [0, 12], clamp));
  return (
    <Stage>
      <div style={{ fontFamily, fontWeight: 800, fontSize: 48, color: C.grey }}>Você deve</div>
      <div style={{ fontFamily, fontWeight: 900, fontSize: 90, color: C.ink, textDecoration: f > 0.5 * fps ? "line-through" : "none" }}>{brl(p.from)}</div>
      <div style={{ fontFamily, fontWeight: 800, fontSize: 48, color: C.grey, marginTop: 30 }}>Você vai pagar</div>
      <div style={{ fontFamily, fontWeight: 900, fontSize: 200, color: C.red, letterSpacing: -5, translate: `${f > 3.2 * fps ? Math.sin(f) * 3 : 0}px 0px` }}>{brl(v)}</div>
      <div style={{ display: "flex", gap: 10, marginTop: 30 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} style={{ width: 56, height: 56, borderRadius: 14, background: i < months ? C.red : "#E4E7EC" }} />
        ))}
      </div>
      <div style={{ fontFamily, fontWeight: 800, fontSize: 40, color: C.grey, marginTop: 16 }}>quase 12 meses pagando R$ 300</div>
    </Stage>
  );
};

const Rank: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const swap = spring({ frame: f - 1.0 * fps, fps, config: { damping: 12 } });
  const card = (title: string, rate: string, tag: string, color: string, y: number) => (
    <div style={{ position: "absolute", top: y, left: 100, width: 880, background: C.white, borderRadius: 36, padding: "36px 44px",
      boxShadow: "0 20px 40px rgba(0,0,0,.12)", display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: `18px solid ${color}` }}>
      <div>
        <div style={{ fontFamily, fontWeight: 900, fontSize: 52, color: C.ink }}>{title}</div>
        <div style={{ fontFamily, fontWeight: 800, fontSize: 40, color }}>{rate}</div>
      </div>
      <div style={{ fontFamily: `${fontFamily}, ${EMOJI}`, fontWeight: 900, fontSize: 44, color: C.ink }}>{tag}</div>
    </div>
  );
  return (
    <Stage>
      <div style={{ position: "relative", width: 1080, height: 620 }}>
        {card("Empréstimo", "4% ao mês", "2º", C.orange, interpolate(swap, [0, 1], [80, 360]))}
        {card("Rotativo do cartão", "12% ao mês", "🥇 1º", C.red, interpolate(swap, [0, 1], [360, 80]))}
      </div>
    </Stage>
  );
};

const SceneView: React.FC<{ s: Scene }> = ({ s }) => {
  switch (s.kind) {
    case "hook": return <Hook p={s.params} />;
    case "stat": return <Stat p={s.params} />;
    case "question": return <Question p={s.params} />;
    case "bars": return <Bars />;
    case "phone": return <Phone p={s.params} />;
    case "comment": return <Comment p={s.params} />;
    case "cta": return <CTA p={s.params} />;
    case "stack": return <Stack p={s.params} />;
    case "months": return <Months p={s.params} />;
    case "check": return <Check p={s.params} />;
    case "debt": return <Debt p={s.params} />;
    case "rank": return <Rank />;
    default: return null;
  }
};

export const PlannerVideo: React.FC<{ data: VideoData; voice: string }> = ({ data, voice }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const fr = (ms: number) => Math.round((ms / 1000) * fps);
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Background />
      {data.scenes.map((s, i) => {
        const from = i === 0 ? 0 : fr(s.startMs) - 4;
        const to = i < data.scenes.length - 1 ? fr(data.scenes[i + 1].startMs) - 4 : durationInFrames;
        return (
          <Sequence key={i} from={from} durationInFrames={to - from} name={`${i + 1}. ${s.kind}`}>
            <SceneView s={s} />
            {i > 0 && <Audio src={staticFile("sfx/whoosh.wav")} volume={0.35} />}
            {s.kind === "cta" && <Sequence from={8}><Audio src={staticFile("sfx/ding.wav")} volume={0.5} /></Sequence>}
            {s.kind === "stack" && [0, 1, 2].map((k) => (
              <Sequence key={k} from={Math.round(k * 0.6 * fps) + 4}><Audio src={staticFile("sfx/pop.wav")} volume={0.5} /></Sequence>
            ))}
          </Sequence>
        );
      })}
      <Brand />
      <Captions scenes={data.scenes} />
      <Progress total={durationInFrames} />
      <Audio src={staticFile(voice)} />
    </AbsoluteFill>
  );
};
