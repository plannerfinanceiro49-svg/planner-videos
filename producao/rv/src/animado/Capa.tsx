import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { COR, K, Moeda, T, ip } from "./base";
import { Humor } from "./Porquinho";
import { Item, POSES, OLHAR, desenhaFixo } from "./Palco";
import { Porquinho } from "./Porquinho";

export type CapaDados = { l: string[]; fundo: string; humor: Humor; pose: string; itens: Item[]; x: number; k: number };
const CORES: Record<string, [string, string]> = { roxo: ["#5B3A96", "#7B5DB5"], azul: ["#1F4F9E", "#3A6CB8"], vermelho: ["#A52A3E", "#C9485C"], verde: ["#14694C", "#268A69"], laranja: ["#D2622A", "#EC8A4C"] };
const SAI = 8;

/** Primeiro quadro = capa do perfil: título e porquinho já inteiros no quadro 0. Depois treme, cresce e abre para a cena.
 *  Tudo o que importa fica entre y=250 e y=1670, a área que a grade do perfil mostra (3:4). */
export const Capa: React.FC<{ d: CapaDados; dur: number; selo?: string }> = ({ d, dur, selo }) => {
  const f = useCurrentFrame(); if (f >= dur) return null;
  const [a, b] = CORES[d.fundo], r = ip(f, dur - SAI, dur, 1250, 0, Easing.in(Easing.quad)), P = POSES[d.pose], bate = Math.exp(-f / 6);
  const cru = d.l.map((t) => Math.min(215, 930 / (t.replace("*", "").length * 0.7))), total = cru.reduce((s, t) => s + t * 1.08, 0);
  const tam = cru.map((t) => t * Math.min(1, 580 / total)), alto = Math.min(580, total); let y = 645 - alto / 2;
  const boca = 0.5 + 0.5 * Math.sin(f / 1.6), pulo = Math.abs(Math.sin(f / 5)) * 34;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <clipPath id="capa"><circle cx={540} cy={900} r={r} /></clipPath>
        <g clipPath={r < 1240 ? "url(#capa)" : undefined}>
          <g transform={`translate(${540 + Math.sin(f * 2.4) * 16 * bate * (f ? 1 : 0)} 960) scale(${1 + f * 0.0018})`}><g transform="translate(-540 -960)">
            <rect x={-300} y={-300} width={1700} height={2600} fill={a} />
            <g transform="translate(540 1050)">{Array.from({ length: 14 }).map((_, i) => <path key={i} transform={`rotate(${i * (360 / 14) + f * 1.1})`} d="M0 0 L-200 -1800 H200Z" fill={b} />)}</g>
            {Array.from({ length: 9 }).map((_, i) => <Moeda key={i} x={(i * 271 + 90) % 1080} y={((i * 463 + f * 26) % 2100) - 90} r={44} giro={Math.max(0.15, Math.abs(Math.cos(f / 5 + i)))} />)}
            <ellipse cx={d.x} cy={1606} rx={330} ry={40} fill={K} opacity={0.3} />
            <Porquinho x={d.x} y={1600 - pulo} s={d.k} f={f} humor={d.humor} olhar={OLHAR[d.pose]} E={P.E} D={P.D} boca={boca} sq={Math.sin(f / 2.5) * 0.02} rot={Math.sin(f / 4) * 3} />
            {d.itens.map((it, i) => desenhaFixo(it, i, f))}
            {d.l.map((t, i) => { const s = tam[i], des = t.startsWith("*"); y += s * 1.08; const e = des ? 1 + Math.abs(Math.sin(f / 5)) * 0.05 : 1; return <g key={i} transform={`translate(540 ${y - s * 0.35}) scale(${e}) rotate(-2)`}><T x={0} y={s * 0.35} t={t.replace("*", "")} s={s} c={des ? COR.amarelo : "#fff"} o={K} ow={s * 0.2} /></g>; })}
          </g></g>
          {selo && <g><rect x={540 - selo.length * 13 - 40} y={262} width={selo.length * 26 + 80} height={70} rx={35} fill={K} /><T x={540} y={311} t={selo} s={38} c={COR.amarelo} /></g>}
        </g>
        {r < 1240 && <circle cx={540} cy={900} r={r} fill="none" stroke={K} strokeWidth={26} />}
      </svg>
    </AbsoluteFill>
  );
};
/** quadro em que a capa termina: junto do segundo trecho da fala, entre 1,1 e 1,7 s */
export const fimDaCapa = (segundoTrecho?: number) => Math.min(51, Math.max(34, segundoTrecho ?? 40));
/** só a capa, em fundo transparente, para colar em um vídeo pronto (capa_em.sh) */
export const CapaSolta: React.FC<{ d: CapaDados; selo?: string }> = ({ d, selo }) => <Capa d={d} dur={40} selo={selo} />;
