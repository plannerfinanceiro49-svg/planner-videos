import React from "react";
import { K, T, COR } from "./base";
import type { El } from "./elementos";

/** Vilão das historinhas: um boleto folgado, de chinelo. Origem (0,0) entre os pés.
 *  p.h humor e p.pose; p.hs muda os dois no meio da cena: [[trecho, humor, pose], ...]. p.t: valor no peito; p.n: nome no topo; p.c: cor do papel; p.acc: mala | bigode | gorro */
type M = [number, number];
const MAOS: Record<string, [M, M]> = {
  neutro: [[-190, -120], [190, -120]], cintura: [[-150, -130], [150, -130]], aponta: [[-190, -120], [230, -300]], apontaE: [[-230, -300], [190, -120]],
  festa: [[-205, -420], [205, -420]], tchau: [[-150, -130], [215, -430]], pede: [[-240, -200], [150, -130]], boca: [[-60, -232], [190, -120]], treme: [[-200, -390], [200, -390]],
};
const Membro = ({ a, m, b, w = 40, c }: { a: M; m: M; b: M; w?: number; c: string }) => { const d = `M${a} Q${m} ${b}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke={K} strokeWidth={w} /><path d={d} stroke={c} strokeWidth={w - 18} /></g>; };

export const Boleto: React.FC<El & { fala?: number }> = ({ p, f, g, at, fala }) => {
  let h = p.h ?? "folgado", pose = p.pose ?? "cintura"; (p.hs ?? []).forEach(([e, a, b]: any[]) => { if (at(e) >= 0) { h = a; pose = b ?? pose; } });
  const pap = p.c ?? "#FFF9E8", esc = p.ce ?? "#E8DDBD", bate = Math.sin(g / 6), [E, D] = MAOS[pose], susto = h === "susto", dorme = h === "dorme";
  const mex = pose === "tchau" || pose === "pede" ? Math.sin(g / 3) * 22 : bate * 5, tr = pose === "treme" ? Math.sin(g * 1.9) * 6 : 0, pulo = pose === "festa" ? Math.abs(Math.sin(g / 5)) * 50 : 0;
  const abre = fala, pisca = g % 90 > 85 ? 0.1 : 1;
  return <g transform={`translate(${tr} ${-pulo}) rotate(${bate * 1.6})`} strokeLinejoin="round">
    <ellipse cx={0} cy={6 + pulo} rx={150} ry={20} fill={K} opacity={0.24} />
    {[-1, 1].map((l) => <g key={l}><Membro a={[l * 58, -120]} m={[l * 62, -70]} b={[l * 64, -26]} c={pap} /><rect x={l * 70 - 52} y={-22} width={104} height={24} rx={12} fill={p.cs ?? COR.azul} stroke={K} strokeWidth={8} /><ellipse cx={l * 68} cy={-28} rx={34} ry={18} fill={pap} stroke={K} strokeWidth={8} /><path d={`M${l * 68 - 18} -20 L${l * 68} -44 L${l * 68 + 18} -20`} fill="none" stroke={COR.vermelho} strokeWidth={9} /></g>)}
    {p.acc === "mala" && <g transform="translate(-225 0)"><path d="M-34 -150 v-46 h68 v46" fill="none" stroke={K} strokeWidth={16} /><rect x={-80} y={-150} width={160} height={146} rx={20} fill={COR.laranja} stroke={K} strokeWidth={9} /><path d="M-80 -78 H80 M-36 -150 V-4 M36 -150 V-4" stroke={K} strokeWidth={6} opacity={0.5} /></g>}
    {/* papel com a borda de baixo picotada */}
    <path d={`M-140 -470 H96 L142 -424 V-104 ${Array.from({ length: 7 }).map((_, i) => `l-20 ${i % 2 ? -18 : 18} l-20 ${i % 2 ? 18 : -18}`).join(" ")} L-140 -104Z`} fill={pap} stroke={K} strokeWidth={10} />
    <path d="M96 -470 V-424 H142Z" fill={esc} stroke={K} strokeWidth={8} />
    <rect x={-116} y={-452} width={198} height={44} rx={8} fill={p.cn ?? COR.vermelho} /><T x={-17} y={-418} t={p.n ?? "BOLETO"} s={(p.n ?? "").length > 8 ? 26 : 36} c="#fff" />
    {/* rosto */}
    {[-50, 50].map((x) => <g key={x} transform={`translate(${x} -340)`}>
      {dorme ? <path d="M-30 0 Q0 24 30 0" fill="none" stroke={K} strokeWidth={10} strokeLinecap="round" /> : <g transform={`scale(1 ${susto ? 1 : pisca})`}>
        <ellipse rx={susto ? 42 : 36} ry={susto ? 48 : 38} fill="#fff" stroke={K} strokeWidth={8} /><circle cx={susto ? 0 : p.olha === "d" ? 12 : -12} cy={susto ? 0 : 8} r={susto ? 9 : 14} fill={K} />
        {!susto && <path d={h === "bravo" ? (x < 0 ? "M-40 -34 L36 0 V-44 H-40Z" : "M40 -34 L-36 0 V-44 H40Z") : "M-37 2 A37 39 0 0 1 37 2 Z"} fill={esc} stroke={K} strokeWidth={7} />}</g>}
      {h === "riso" && <path d="M-30 -58 Q0 -78 30 -58" fill="none" stroke={K} strokeWidth={10} strokeLinecap="round" />}
    </g>)}
    {p.acc === "bigode" && <g><g transform="translate(0 0)"><path d="M0 -282 Q-40 -312 -92 -270 Q-50 -262 0 -266 Q50 -262 92 -270 Q40 -312 0 -282Z" fill="#54331F" stroke={K} strokeWidth={7} /></g><g transform="translate(0 -20)"><path d="M-190 -462 Q0 -500 190 -462 Q150 -436 0 -440 Q-150 -436 -190 -462Z" fill="#7A4FC4" stroke={K} strokeWidth={9} /><path d="M-100 -470 Q-96 -590 0 -590 Q96 -590 100 -470 Q0 -492 -100 -470Z" fill="#7A4FC4" stroke={K} strokeWidth={9} /><path d="M-100 -486 Q0 -510 100 -486" fill="none" stroke={COR.amarelo} strokeWidth={18} /></g></g>}
    {p.acc === "gorro" && <g><path d="M-146 -462 Q-120 -590 40 -580 Q150 -570 200 -470 Q120 -500 140 -462Z" fill={COR.azul} stroke={K} strokeWidth={9} /><circle cx={204} cy={-460} r={26} fill="#fff" stroke={K} strokeWidth={8} /><rect x={-154} y={-486} width={300} height={42} rx={21} fill="#fff" stroke={K} strokeWidth={8} /></g>}
    {abre !== undefined ? <ellipse cx={8} cy={-246} rx={38} ry={6 + 26 * abre} fill="#7A2436" stroke={K} strokeWidth={8} />
      : susto ? <ellipse cx={0} cy={-242} rx={26} ry={24} fill="#7A2436" stroke={K} strokeWidth={8} />
      : h === "riso" ? <path d="M-52 -270 Q0 -262 60 -276 Q46 -206 0 -210 Q-44 -212 -52 -270Z" fill="#7A2436" stroke={K} strokeWidth={8} />
      : h === "bravo" ? <path d="M-40 -232 Q0 -266 40 -232" fill="none" stroke={K} strokeWidth={10} strokeLinecap="round" />
      : <path d="M-36 -250 Q10 -228 52 -266" fill="none" stroke={K} strokeWidth={10} strokeLinecap="round" />}
    {/* valor e código de barras */}
    {p.t && <T x={0} y={-168} t={p.t} s={Math.min(56, 250 / (p.t.length * 0.62))} c={COR.vermelho} />}
    {Array.from({ length: 21 }).map((_, i) => <rect key={i} x={-108 + i * 10.4} y={p.t ? -152 : -196} width={[3, 6, 4, 8, 3][(i * 7) % 5]} height={p.t ? 34 : 78} fill={K} />)}
    {[[-1, E], [1, D]].map(([l, m]: any) => { const e = m[1] + (pose === "tchau" ? (l > 0 ? 0 : 0) : bate * 5), x = m[0] + (pose === "tchau" && l > 0 ? mex : pose === "pede" && l < 0 ? mex : 0); return <g key={l}><Membro a={[l * 140, -265]} m={[l * 205, (-265 + e) / 2 + 20]} b={[x, e]} c={pap} /><circle cx={x} cy={e} r={27} fill={pap} stroke={K} strokeWidth={9} /></g>; })}
    {dorme && [0, 1, 2].map((i) => { const q = ((g + i * 20) % 60) / 60; return <g key={i} opacity={1 - q}><T x={150 + q * 90} y={-440 - q * 170} t="Z" s={50 + q * 50} c="#fff" o={K} /></g>; })}
  </g>;
};
