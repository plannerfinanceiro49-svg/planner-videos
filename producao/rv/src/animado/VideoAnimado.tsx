import React from "react";
import { AbsoluteFill, Freeze, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { COR, FONTE, K, ip } from "./base";
import { CENAS } from "./cenas";
import { CenaDados, Palco } from "./Palco";
import { Capa, CapaDados, fimDaCapa } from "./Capa";
import { Titulo, TituloDados } from "./Titulo";

type Trecho = { t: string; s: number; e: number; w: [number, number][] };
type Cena = { kind: string; startMs: number; endMs: number; soma?: number; trechos: Trecho[]; dados?: CenaDados };
export type DadosAnimado = { durationMs: number; cenas: Cena[]; selo?: string; capa?: CapaDados; titulo?: TituloDados };
const FPS = 30, q = (ms: number) => Math.round((ms / 1000) * FPS);
const TROCA = 8;
const inicio = (cs: Cena[], i: number) => (i === 0 ? 0 : q(cs[i].startMs) - 5);

const Quadro: React.FC<{ cena: Cena; ini: number; dur: number; primeira: boolean; zero?: number }> = ({ cena, ini, dur, primeira, zero }) => {
  const f = useCurrentFrame(); const C = CENAS[cena.kind]; const c = cena.trechos.map((t) => q(t.s) - ini);
  const r = primeira || cena.dados?.seco ? 1300 : ip(f, 0, TROCA, 0, 1250);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <clipPath id={"troca" + ini}><circle cx={540} cy={900} r={r} /></clipPath>
        <g clipPath={r < 1240 ? `url(#troca${ini})` : undefined}>{cena.dados ? <Palco f={f} d={dur} c={c} dados={cena.dados} zero={zero} /> : <C f={f} d={dur} c={c} />}</g>
        {r < 1240 && <circle cx={540} cy={900} r={r} fill="none" stroke={K} strokeWidth={26} />}
      </svg>
    </AbsoluteFill>
  );
};

/** soma das contas, no alto da tela */
const Contador: React.FC<{ cenas: Cena[] }> = ({ cenas }) => {
  const f = useCurrentFrame();
  const com = cenas.map((c, i) => ({ c, i })).filter(({ c }) => c.soma !== undefined);
  if (!com.length) return null;
  const a = inicio(cenas, com[0].i) + TROCA, z = inicio(cenas, com[com.length - 1].i + 1);
  if (f < a || f > z) return null;
  let v = 0, bate = 0;
  com.forEach(({ c }) => { const fr = q(c.trechos[c.trechos.length - 1].s) + 6; if (c.kind !== "total" && f >= fr) { v += (c.soma! - v) * ip(f, fr, fr + 10); bate = fr; } });
  const p = 1 + (f - bate < 14 ? Math.sin(((f - bate) / 14) * Math.PI) * 0.12 : 0);
  const total = cenas.find((c) => c.kind === "total"), g = total ? spring({ frame: f - q(total.trechos[1].s) + 3, fps: FPS, config: { damping: 9 } }) : 0;
  const sai = total ? ip(f, q(total.trechos[2].s) - 10, q(total.trechos[2].s)) : 0; // abre espaço para o aluguel e o mercado caírem
  return (
    <div style={{ position: "absolute", top: 175, left: 0, right: 0, display: "flex", justifyContent: "center", translate: `0px ${ip(f, a, a + 8, -330, 0) - sai * 400}px` }}>
      <div style={{ scale: String(p * (1 + g * 0.16)), background: "#fff", border: `9px solid ${K}`, borderRadius: 34, padding: "10px 40px 14px", textAlign: "center", fontFamily: FONTE, boxShadow: "0 12px 0 rgba(43,27,51,.28)" }}>
        <div style={{ fontWeight: 800, fontSize: 32, color: "#6B5C77" }}>Conta de janeiro (exemplo)</div>
        <div style={{ fontWeight: 900, fontSize: 92, lineHeight: 1, color: COR.vermelho, fontVariantNumeric: "tabular-nums" }}>R$ {Math.round(v).toLocaleString("pt-BR")}</div>
      </div>
    </div>
  );
};

const Legenda: React.FC<{ cenas: Cena[]; zero: number }> = ({ cenas, zero }) => {
  const f = useCurrentFrame(), ms = (f / FPS) * 1000; if (f < zero - 4) return null;
  const todos = cenas.flatMap((c) => c.trechos), i = todos.findIndex((t, k) => ms >= t.s - 40 && ms < Math.min(t.e + 350, (todos[k + 1]?.s ?? 1e9) - 40));
  if (i < 0) return null;
  const quem = cenas.find((c) => c.trechos.includes(todos[i]))?.dados?.voz;
  const t = todos[i], valor = t.t.includes("R$"), pals = t.t.replace(/R\$ (?=\d|\?)/g, "R$\u00a0").split(" ");
  const pop = spring({ frame: f - q(t.s - 40), fps: FPS, config: { damping: 13, mass: 0.4 } });
  return (
    <div style={{ position: "absolute", top: 1440, left: 80, right: 80, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 24px", scale: String(interpolate(pop, [0, 1], [0.75, 1])) }}>
      {pals.map((w, k) => {
        const on = valor || /\d/.test(t.t) || (t.w.length === pals.length && ms >= t.w[k][0] - 30);
        return <span key={k} style={{ fontFamily: FONTE, fontWeight: 900, fontSize: valor ? 104 : 82, lineHeight: 1.12, color: on ? (quem === "porco" ? "#FFB3D1" : quem === "boleto" ? "#9BE3FF" : COR.amarelo) : "#fff", WebkitTextStroke: `16px ${K}`, paintOrder: "stroke fill" }}>{w}</span>;
      })}
    </div>
  );
};

const Selo: React.FC<{ t: string }> = ({ t }) => (
  <div style={{ position: "absolute", top: 178, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ background: K, borderRadius: 40, padding: "12px 34px", fontFamily: FONTE, fontWeight: 900, fontSize: 38, color: COR.amarelo }}>{t}</div>
  </div>
);

export const VideoAnimado: React.FC<{ data: DadosAnimado; pasta: string; mudo?: boolean }> = ({ data, pasta, mudo }) => {
  const durationInFrames = Math.ceil((data.durationMs / 1000) * FPS), cs = data.cenas, zero = data.capa ? fimDaCapa(cs[0].trechos[1] && q(cs[0].trechos[1].s)) : 0;
  return (
    <AbsoluteFill style={{ background: K }}>
      {cs.map((c, i) => {
        const ini = inicio(cs, i), fim = i < cs.length - 1 ? inicio(cs, i + 1) : durationInFrames;
        return <Sequence key={i} from={ini} durationInFrames={fim - ini + (i < cs.length - 1 ? TROCA : 0)} name={c.kind}><Quadro cena={c} ini={ini} dur={fim - ini} primeira={i === 0} zero={i === 0 && zero ? zero - 8 : 0} /></Sequence>;
      })}
      <Contador cenas={cs} />
      <Legenda cenas={cs} zero={zero} />
      {data.selo && <Selo t={data.selo} />}
      {data.capa && <Capa d={data.capa} dur={zero} selo={data.selo} />}
      {data.titulo && <Titulo d={data.titulo} />}
      {!mudo && <Audio src={staticFile(`${pasta}/voz_animada.wav`)} />}
      {!mudo && <Audio src={staticFile(`${pasta}/trilha.wav`)} />}
    </AbsoluteFill>
  );
};

/** folha de conferência: cada quadro mostra um instante de um vídeo */
export const Folha: React.FC<{ videos: Record<string, DadosAnimado>; pontos: [string, number][] }> = ({ videos, pontos }) => {
  const [k, t] = pontos[useCurrentFrame()] ?? ["", 0];
  return k ? <Freeze key={k + t} frame={t}><VideoAnimado data={videos[k]} pasta={k} mudo /></Freeze> : null;
};
