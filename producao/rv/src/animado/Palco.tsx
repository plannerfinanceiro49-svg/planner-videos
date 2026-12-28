import React from "react";
import { Easing } from "remotion";
import { K, Poeira, ip, mola, tremor } from "./base";
import { Humor, Porquinho } from "./Porquinho";
import { Palmeira } from "./objetos";
import { EL } from "./elementos";

/** Cena montada por dados (veja storyboards.py). `em`: trecho da fala em que algo acontece; a parte decimal soma até 1 s. */
export type Item = { e: string; em: number; ate?: number; x: number; y: number; k?: number; r?: number; a?: string; atras?: boolean; p?: any };
export type Pose = { em: number; pose?: string; humor?: Humor; x?: number; y?: number; k?: number };
export type CenaDados = { fundo: [string, ...any[]]; porco?: Pose[]; itens: Item[]; voz?: string; /** corte seco: mesma sala da cena anterior, sem a passagem em círculo */ seco?: boolean };
const L = { stroke: K, strokeWidth: 9, strokeLinejoin: "round" as const };
const Predios = ({ y, c, jan, s = 1 }: any) => <g>{[260, 420, 330, 520, 300, 460, 380, 240, 480].map((h, i) => <g key={i}><rect x={-160 + i * 150} y={y - h * s} width={134} height={h * s + 9} rx={8} fill={c} />{jan && Array.from({ length: Math.floor((h * s) / 80) }).map((_, j) => [22, 78].map((w) => <rect key={w + "" + j} x={-160 + i * 150 + w} y={y - h * s + 28 + j * 76} width={34} height={42} rx={5} fill={jan} opacity={(i + j + w) % 3 ? 0.9 : 0.25} />))}</g>)}</g>;
const Nuv = ({ x, y, s = 1 }: any) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-120 0 q-50 0 -44 -44 q8 -38 52 -32 q14 -56 74 -46 q42 8 50 44 q58 -16 72 30 q8 46 -44 48z" fill="#fff" opacity={0.92} />;
const Chao = ({ y, c, l = true }: any) => <g><rect x={-300} y={y} width={1700} height={1400} fill={c} />{l && <path d={`M-300 ${y} H1400`} {...L} />}</g>;

const Fundo: React.FC<{ d: [string, ...any[]]; f: number }> = ({ d: [t, a, b], f }) => {
  const W = (c: string) => <rect x={-300} y={-300} width={1700} height={2600} fill={c} />;
  switch (t) {
    case "raios": return <g>{W(a)}<g transform="translate(540 960)">{Array.from({ length: 14 }).map((_, i) => <path key={i} transform={`rotate(${i * (360 / 14) + f * 0.35})`} d="M0 0 L-190 -1700 H190Z" fill={b} />)}</g><ellipse cx={540} cy={1385} rx={620} ry={90} fill={a} opacity={0.8} /></g>;
    case "ondas": return <g>{W(a)}{[5, 4, 3, 2, 1, 0].map((i) => <circle key={i} cx={540} cy={900} r={i * 220 + ((f * 3) % 440) * 0.5 + 20} fill={i % 2 ? b : a} />)}<ellipse cx={540} cy={1385} rx={270} ry={34} fill={K} opacity={0.28} /></g>;
    case "rua": return <g>{W(a ?? "#8FD6F2")}<circle cx={870} cy={420} r={90} fill="#FFE27A" /><Nuv x={260 + f * 0.5} y={470} /><Nuv x={800 - f * 0.4} y={600} s={0.7} /><Predios y={1130} c="#79BFE0" s={1.25} /><Predios y={1130} c="#4E86B8" jan="#FFE9A8" s={0.9} /><rect x={-300} y={1110} width={1700} height={150} fill="#C9C2D3" /><path d="M-300 1110 H1400" {...L} /><Chao y={1250} c="#A99EB6" /></g>;
    case "sala": return <g>{W(a ?? "#FFE9C9")}{Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-280 + i * 160} y={-300} width={70} height={1500} fill={b ?? "#FFDFB0"} />)}<Chao y={1130} c="#C98552" /><path d="M-300 1100 H1400" stroke="#fff" strokeWidth={24} opacity={0.7} /></g>;
    case "noite": return <g>{W("#1E2A55")}{Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={(i * 397) % 1080} cy={(i * 211) % 820} r={3 + (i % 3) * 2} fill="#FFF3C4" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 12 + i))} />)}<circle cx={870} cy={400} r={80} fill="#FFF3C4" /><Predios y={1140} c="#2F3E78" jan="#FFD76B" /><Chao y={1130} c="#3C4A86" /></g>;
    case "fogos": return <g>{W("#241A4D")}{[[230, 480, 0], [830, 420, 17], [560, 640, 34], [160, 760, 26], [920, 740, 8]].map(([x, y, o], i) => { const p = ((f + o) % 50) / 50, R = 210 * (1 - (1 - p) ** 3); return <g key={i} opacity={1 - p * p}>{Array.from({ length: 14 }).map((_, j) => { const g = (j / 14) * 6.283; return <path key={j} d={`M${x + Math.cos(g) * R * 0.6} ${y + Math.sin(g) * R * 0.6} L${x + Math.cos(g) * R} ${y + Math.sin(g) * R + p * 26}`} stroke={["#FFD43B", "#FF7E6B", "#7FE0C0", "#8FD3F7", "#E9A6FF"][i]} strokeWidth={10} strokeLinecap="round" />; })}</g>; })}<Predios y={1140} c="#3B2C73" jan="#FFD76B" /><Chao y={1130} c="#4B3A8A" /></g>;
    case "campo": return <g>{W(a ?? "#A9DDF5")}<circle cx={190} cy={420} r={90} fill="#FFF3A8" /><Nuv x={820 - f * 0.6} y={440} /><Nuv x={300 + f * 0.4} y={620} s={0.7} /><path d="M-300 1090 Q200 960 600 1070 T1400 1010 V2300 H-300Z" fill="#79C684" {...L} /><path d="M-300 1270 Q400 1200 1400 1290 V2300 H-300Z" fill="#5FAE6E" /></g>;
    case "praia": return <g>{W("#FFB65C")}<rect x={-300} y={360} width={1700} height={400} fill="#FFCF7A" /><circle cx={330} cy={640} r={150} fill="#FFF0B0" /><Nuv x={820 - f * 0.5} y={430} /><rect x={-300} y={720} width={1700} height={300} fill="#2FA7B8" /><path d={`M-300 ${960 + Math.sin(f / 14) * 10} Q200 920 560 960 T1400 950 V2300 H-300Z`} fill="#FFE2A6" /><Palmeira x={960} y={1180} f={f} s={1.1} /></g>;
    case "banco": return <g>{W(a ?? "#CFE0F5")}{[60, 330, 690, 960].map((x) => <g key={x}><rect x={x - 45} y={330} width={90} height={810} fill="#E9F1FB" /><rect x={x - 62} y={300} width={124} height={44} rx={10} fill="#B9CDE8" /></g>)}<Chao y={1130} c="#8FA9CC" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-100 + i * 260} 2000 L${240 + i * 120} 1134`} stroke="#7F9ABF" strokeWidth={6} />)}</g>;
    case "mercado": return <g>{W("#FFE3D1")}{[430, 660, 890].map((y, r) => <g key={y}>{Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-30 + i * 106} y={y - 110 - ((i * 7 + r * 5) % 4) * 14} width={74} height={112 + ((i * 7 + r * 5) % 4) * 14} rx={i % 3 ? 10 : 34} fill={["#F3B08A", "#A9D6B4", "#F6D782", "#9CC7E8", "#E9A6B4"][(i + r * 2) % 5]} />)}<rect x={-300} y={y} width={1700} height={26} fill="#B9793F" /></g>)}<Chao y={1130} c="#D8C4B4" /></g>;
    default: return W(a ?? "#23395B");
  }
};

type B = { E: [number, number]; D: [number, number]; rot?: number };
export const POSES: Record<string, B> = {
  neutro: { E: [-205, -95], D: [205, -95] }, aponta: { E: [-205, -95], D: [215, -330] }, apontaE: { E: [-215, -330], D: [205, -95] }, lado: { E: [-205, -95], D: [265, -215] }, ladoE: { E: [-265, -215], D: [205, -95] },
  cima: { E: [-190, -340], D: [190, -340] }, pensa: { E: [-205, -95], D: [92, -118] }, segura: { E: [-150, -395], D: [150, -395] }, cintura: { E: [-150, -110], D: [150, -110] }, festa: { E: [-200, -340], D: [200, -340] }, treme: { E: [-185, -330], D: [185, -330] }, cai: { E: [-230, -120], D: [230, -120], rot: -90 },
};
export const OLHAR: Record<string, [number, number]> = { neutro: [0, 0], aponta: [0.8, -0.9], apontaE: [-0.8, -0.9], lado: [1, 0], ladoE: [-1, 0], cima: [0, -1], pensa: [0.5, -0.9], segura: [0, -1], cintura: [0, 0], festa: [0, 0], treme: [0.3, -0.6], cai: [0, 0] };

const Porco: React.FC<{ ps: Pose[]; f: number; q: (n: number) => number; boca?: number }> = ({ ps, f, q, boca }) => {
  let i = 0; ps.forEach((p, k) => { if (f >= q(p.em)) i = k; });
  const cheio = (k: number) => ps.slice(0, k + 1).reduce((a, p) => ({ ...a, ...p }), { x: 540, y: 1385, k: 1, pose: "neutro", humor: "feliz" } as any);
  const a = cheio(Math.max(0, i - 1)), b = cheio(i), ini = q(ps[i].em), t = i ? ip(f, ini, ini + 7) : 1, u = f - ini;
  const m = (x: number, y: number) => x + (y - x) * t, A = POSES[a.pose], C = POSES[b.pose], mao = (l: "E" | "D"): [number, number] => [m(A[l][0], C[l][0]), m(A[l][1], C[l][1]) + (b.pose.startsWith("aponta") || b.pose.startsWith("lado") ? Math.sin(f / 5) * 9 : 0)];
  const anda = a.x !== b.x, dur = 16, tx = i && anda ? ip(f, ini, ini + dur) : 1;
  const x = a.x + (b.x - a.x) * tx + (b.pose === "treme" ? Math.sin(f * 1.9) * 6 : 0), pulo = b.pose === "festa" ? Math.abs(Math.sin(u / 5)) * 80 : anda && tx < 1 ? Math.abs(Math.sin(u / 2.4)) * 16 : i ? Math.max(0, Math.sin(Math.min(1, u / 9) * Math.PI)) * 34 : 0;
  return <g><ellipse cx={x} cy={b.y + 6} rx={190 * b.k * (1 - pulo / 400)} ry={24} fill={K} opacity={0.24} /><Porquinho x={x} y={a.y + (b.y - a.y) * tx - pulo} s={b.k} f={f} humor={b.humor} olhar={OLHAR[b.pose]} E={mao("E")} D={mao("D")} rot={m(A.rot ?? 0, C.rot ?? 0) + (b.pose === "pensa" ? Math.sin(f / 12) * 4 : 0)} suor={b.humor === "cansado"} boca={boca} passo={anda && tx < 1 ? u / 2 : 0} sq={Math.sin(f / 9) * 0.012 + (i && u < 14 ? Math.exp(-u / 4) * 0.1 : 0)} /></g>;
};

/** entrada: devolve deslocamento, escala e giro do elemento u quadros depois de aparecer */
const entra = (a: string, u: number) => {
  const m = mola(u, 0, 10), amassa = (d: number) => (u < d ? 0 : Math.exp(-(u - d) / 5) * Math.cos((u - d) / 2.2) * 0.14);
  switch (a) {
    case "cai": return { x: 0, y: ip(u, 0, 8, -1300, 0, Easing.in(Easing.quad)), sx: 1 + amassa(8), sy: 1 - amassa(8), r: ip(u, 0, 8, -14, 0) };
    case "carimbo": { const k = ip(u, 0, 7, 3.2, 1, Easing.in(Easing.quad)) + amassa(7); return { x: 0, y: 0, sx: k, sy: k, r: 0 }; }
    case "esq": return { x: (1 - mola(u, 0, 14)) * -1200, y: 0, sx: 1, sy: 1, r: (1 - m) * -20 };
    case "dir": return { x: (1 - mola(u, 0, 14)) * 1200, y: 0, sx: 1, sy: 1, r: (1 - m) * 20 };
    case "sobe": return { x: 0, y: (1 - mola(u, 0, 13)) * 900, sx: 1, sy: 1, r: 0 };
    case "fixo": return { x: 0, y: 0, sx: 1, sy: 1, r: 0 };
    default: return { x: 0, y: 0, sx: m, sy: m, r: (1 - m) * -16 };
  }
};
export const IMPACTO: Record<string, number> = { cai: 8, carimbo: 7 };

export const Palco: React.FC<{ f: number; d: number; c: number[]; dados: CenaDados; zero?: number }> = ({ f, d, c, dados, zero = 0 }) => {
  const q = (n: number) => Math.max(zero, n < 0 ? 0 : c[Math.min(Math.floor(n), c.length - 1)] - 4 + Math.round((n % 1) * 30)); // zero: quando a capa sai
  const mexe = dados.voz && f > c[0] - 3 && f < d - 5 ? 0.5 + 0.5 * Math.sin(f / 1.5) : undefined, boca = dados.voz === "porco" ? mexe : undefined;
  let tx = 0, ty = 0;
  dados.itens.forEach((it) => { const h = IMPACTO[it.a ?? ""]; if (h) { const [a, b] = tremor(f, q(it.em) + h, 20, 12); tx += a; ty += b; } });
  const desenha = (it: Item, i: number) => {
    const u = f - q(it.em); if (u < 0 || (it.ate !== undefined && f > q(it.ate) + 7)) return null;
    const E = EL[it.e]; if (!E) throw new Error("elemento desconhecido: " + it.e);
    const n = entra(it.a ?? "pop", u), sai = it.ate !== undefined ? 1 - ip(f, q(it.ate), q(it.ate) + 7) : 1, k = (it.k ?? 1) * sai;
    return <React.Fragment key={i}><g transform={`translate(${it.x + n.x} ${it.y + n.y + Math.sin((f + i * 23) / 13) * (it.a === "fixo" || it.a === "cai" ? 0 : 5)}) rotate(${(it.r ?? 0) + n.r}) scale(${k * n.sx} ${k * n.sy})`}><E f={u} g={f} at={(m) => f - q(m)} p={it.p ?? {}} fala={dados.voz === "boleto" && it.p?.fala !== false ? mexe : undefined} /></g>{it.a === "cai" && <Poeira x={it.x} y={it.y + 6} f={f} d={q(it.em) + 8} larg={230 * (it.k ?? 1)} />}</React.Fragment>;
  };
  return (
    <g transform={`translate(${540 + tx} ${900 + ty}) scale(${ip(f, 0, Math.max(d, 60), 1, 1.05, Easing.linear)}) translate(-540 -900)`}>
      <Fundo d={dados.fundo} f={f} />
      {dados.itens.map((it, i) => (it.atras ? desenha(it, i) : null))}
      {dados.porco && <Porco ps={dados.porco} f={f} q={q} boca={boca} />}
      {dados.itens.map((it, i) => (it.atras ? null : desenha(it, i)))}
    </g>
  );
};
/** elemento já parado em cena (capa) */
export const desenhaFixo = (it: Item, i: number, f: number) => { const E = EL[it.e]; return <g key={i} transform={`translate(${it.x} ${it.y - Math.abs(Math.sin(f / 5 + 1)) * 24}) rotate(${(it.r ?? 0) + Math.sin(f / 4) * 5}) scale(${it.k ?? 1})`}><E f={60 + f} g={f} at={() => 60 + f} p={it.p ?? {}} /></g>; };
