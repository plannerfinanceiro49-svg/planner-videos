import React from "react";
import { COR, K, T } from "./base";
type G = { x?: number; y?: number; s?: number; r?: number };
const tr = ({ x = 0, y = 0, s = 1, r = 0 }: G) => `translate(${x} ${y}) rotate(${r}) scale(${s})`;
const L = { stroke: K, strokeWidth: 9, strokeLinejoin: "round" as const };

/** envelope; origem no centro da base */
export const Envelope: React.FC<G & { t?: string }> = (p) => (
  <g transform={tr(p)}>
    <rect x={-240} y={-320} width={480} height={320} rx={22} fill={COR.creme} {...L} />
    <path d="M-236 -6 L-60 -160 M236 -6 L60 -160" fill="none" {...L} strokeWidth={6} />
    <path d="M-236 -312 L0 -128 L236 -312 Z" fill="#FFE3B0" {...L} />
    <g transform="translate(0 -128)"><circle r={42} fill={COR.vermelho} {...L} /><T x={0} y={24} t="!" s={66} c="#fff" /></g>
    {p.t && <g transform="translate(0 -30) rotate(-4)"><rect x={-222} y={-70} width={444} height={116} rx={18} fill={COR.vermelho} {...L} /><T x={0} y={22} t={p.t} s={94} c="#fff" /></g>}
  </g>
);

/** carro; origem no chão, no meio */
export const Carro: React.FC<G & { roda?: number; dentro?: React.ReactNode }> = ({ roda = 0, dentro, ...g }) => (
  <g transform={tr(g)}>
    <path d="M-190 -200 L-130 -350 Q-122 -372 -96 -372 H96 Q122 -372 134 -350 L206 -200 Z" fill="#CDEBFA" {...L} />
    {dentro}
    <path d="M-4 -372 V-200" {...L} />
    <path d="M-360 -70 V-160 Q-356 -196 -316 -202 H300 Q366 -192 372 -130 V-70 Z" fill={COR.azul} {...L} />
    <path d="M-356 -126 H370" stroke="#fff" strokeWidth={9} opacity={0.6} />
    <rect x={-60} y={-176} width={44} height={14} rx={7} fill={K} />
    <circle cx={346} cy={-150} r={18} fill={COR.amarelo} {...L} strokeWidth={6} />
    <rect x={-374} y={-92} width={750} height={28} rx={14} fill="#54465F" {...L} />
    {[-210, 220].map((c) => <g key={c} transform={`translate(${c} -58) rotate(${roda})`}>
      <circle r={66} fill="#3B2F45" {...L} /><circle r={34} fill="#DAD3E0" {...L} strokeWidth={6} />
      <path d="M-30 0 H30 M0 -30 V30" stroke={K} strokeWidth={7} /></g>)}
  </g>
);

export const Lapis: React.FC<G & { c?: string }> = ({ c = COR.amarelo, ...g }) => (
  <g transform={tr(g)}><rect x={-18} y={-150} width={36} height={150} fill={c} {...L} strokeWidth={7} />
    <path d="M-18 -150 L0 -200 L18 -150 Z" fill="#FFE0B8" {...L} strokeWidth={7} /><path d="M-7 -180 L0 -200 L7 -180Z" fill={K} />
    <rect x={-18} y={-8} width={36} height={28} rx={8} fill={COR.rosaEsc} {...L} strokeWidth={7} /></g>
);
export const Caderno: React.FC<G & { c?: string }> = ({ c = COR.verdeClaro, ...g }) => (
  <g transform={tr(g)}><rect x={-75} y={-190} width={150} height={190} rx={12} fill={c} {...L} />
    <rect x={-34} y={-150} width={84} height={44} rx={6} fill="#fff" {...L} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-75} cy={-168 + i * 37} r={9} fill="#fff" stroke={K} strokeWidth={6} />)}</g>
);
export const Mochila: React.FC<G> = (g) => (
  <g transform={tr(g)}>
    <path d="M-60 -400 Q0 -480 60 -400" fill="none" stroke={K} strokeWidth={34} /><path d="M-60 -400 Q0 -480 60 -400" fill="none" stroke={COR.laranja} strokeWidth={17} />
    <path d="M-180 -20 V-250 Q-176 -410 0 -410 Q176 -410 180 -250 V-20 Q178 0 156 0 H-156 Q-178 0 -180 -20Z" fill={COR.laranja} {...L} />
    <path d="M-172 -268 Q0 -200 172 -268" fill="none" {...L} />
    <rect x={-122} y={-172} width={244} height={140} rx={26} fill="#FFB36B" {...L} /><path d="M-122 -128 H122" {...L} />
    <rect x={-13} y={-140} width={26} height={40} rx={8} fill={COR.amarelo} {...L} strokeWidth={6} />
  </g>
);
export const Escola: React.FC<G & { porta?: number }> = ({ porta = 0, ...g }) => (
  <g transform={tr(g)}>
    <rect x={-400} y={-400} width={800} height={400} fill="#F6C667" {...L} />
    <path d="M-190 -400 L0 -560 L190 -400 Z" fill={COR.vermelho} {...L} />
    <rect x={-150} y={-402} width={300} height={402} fill="#FFDD94" {...L} />
    <circle cy={-452} r={36} fill="#fff" {...L} strokeWidth={7} /><path d="M0 -474 V-452 H16" fill="none" {...L} strokeWidth={6} />
    <rect x={-128} y={-376} width={256} height={74} rx={12} fill={COR.verdeEsc} {...L} strokeWidth={7} /><T x={0} y={-322} t="ESCOLA" s={52} c="#fff" />
    {[-335, -235, 180, 280].map((x) => [-340, -190].map((y) => <g key={x + "" + y}><rect x={x} y={y} width={62} height={92} rx={8} fill="#BFE6F7" {...L} strokeWidth={7} /><path d={`M${x + 31} ${y} v92`} stroke={K} strokeWidth={5} /></g>))}
    <rect x={-85} y={-230} width={170} height={230} fill="#3A2844" {...L} />
    <rect x={-85} y={-230} width={85 * (1 - porta) + 6} height={230} fill="#B5653F" {...L} />
    <rect x={porta * 85 - 6} y={-230} width={85 * (1 - porta) + 6} height={230} fill="#B5653F" {...L} />
  </g>
);
export const Casa: React.FC<G> = (g) => (
  <g transform={tr(g)}>
    <rect x={150} y={-560} width={70} height={150} fill="#B5653F" {...L} />
    <rect x={-270} y={-340} width={540} height={340} fill="#FFF0D2" {...L} />
    <path d="M-330 -330 L0 -590 L330 -330 Z" fill={COR.verdeClaro} {...L} />
    <circle cy={-425} r={44} fill="#BFE6F7" {...L} />
    <rect x={-60} y={-210} width={130} height={210} rx={14} fill="#B5653F" {...L} /><circle cx={46} cy={-105} r={9} fill={COR.amarelo} stroke={K} strokeWidth={5} />
    {[-220, 120].map((x) => <g key={x}><rect x={x} y={-250} width={105} height={105} rx={10} fill="#BFE6F7" {...L} /><path d={`M${x + 52} -250 v105 M${x} -198 h105`} stroke={K} strokeWidth={6} /></g>)}
  </g>
);
export const Caixa: React.FC<G & { abre?: number }> = ({ abre = 0, ...g }) => (
  <g transform={tr(g)}><rect x={-16} y={-230} width={32} height={230} fill="#9A5B3C" {...L} />
    <path d="M-110 -220 V-310 Q-108 -368 -50 -368 H110 V-220 Z" fill={COR.vermelho} {...L} />
    <path d="M-110 -220 V-310 Q-108 -368 -50 -368 Q8 -368 10 -310 V-220 Z" fill="#7E2230" {...L} />
    <g transform={`translate(-110 -220) rotate(${-105 * abre})`}><path d="M0 0 V-90 Q2 -148 60 -148 Q118 -148 120 -90 V0Z" fill="#F26A5E" {...L} transform={`scale(${1 - abre * 0.35} 1)`} /></g>
  </g>
);
export const Carrinho: React.FC<G> = (g) => (
  <g transform={tr(g)}>
    <circle cx={-70} cy={-120 - 120} r={42} fill="#E2574C" {...L} /><rect x={-20} y={-320} width={60} height={120} rx={10} fill="#7FC8F0" {...L} /><path d="M70 -200 Q80 -330 130 -310 Q150 -260 110 -200Z" fill="#6CBF5A" {...L} />
    <path d="M-220 -270 H-160 L-120 -90 H130 L165 -215 H-146" fill="#E9E4F0" {...L} />
    <path d="M-134 -152 H146 M-60 -215 L-40 -90 M20 -215 V-90 M100 -215 L82 -90" stroke={K} strokeWidth={6} />
    {[-80, 95].map((c) => <circle key={c} cx={c} cy={-34} r={30} fill="#54465F" {...L} />)}
  </g>
);
export const Chave: React.FC<G> = (g) => (
  <g transform={tr(g)}><rect x={-150} y={-120} width={300} height={120} rx={24} fill="#A78BDB" {...L} />
    <circle cx={-90} cy={-60} r={30} fill={COR.amarelo} {...L} /><path d="M-60 -60 H100 M60 -60 V-28 M92 -60 V-28" stroke={K} strokeWidth={28} /><path d="M-60 -60 H100 M60 -60 V-30 M92 -60 V-30" stroke={COR.amarelo} strokeWidth={12} /><circle cx={-90} cy={-60} r={10} fill={K} />
  </g>
);
export const Palmeira: React.FC<G & { f: number }> = ({ f, ...g }) => (
  <g transform={tr(g)}><path d="M-26 0 Q30 -300 -10 -560 L34 -560 Q86 -300 40 0 Z" fill="#B87A4B" {...L} />
    {[-160, -115, -65, -20, 25].map((a, i) => <path key={a} transform={`translate(12 -560) rotate(${a + Math.sin(f / 16 + i) * 3})`} d="M0 0 Q130 -90 270 10 Q140 -10 0 26Z" fill={i % 2 ? "#3FA66B" : "#2F8A5B"} {...L} />)}
  </g>
);
