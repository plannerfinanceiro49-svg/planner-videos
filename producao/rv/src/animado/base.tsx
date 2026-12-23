import React from "react";
import { Easing, interpolate, spring } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";

export const { fontFamily: FONTE } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin", "latin-ext"] });
export const K = "#2B1B33"; // contorno
export const COR = {
  rosa: "#FF9E8F", rosaEsc: "#F27C72", rosaClaro: "#FFC4B5", verde: "#1F7A5C", verdeClaro: "#4DB88C", verdeEsc: "#14532D",
  amarelo: "#FFD43B", laranja: "#F28C4B", vermelho: "#D93F3F", creme: "#FFF7E6", branco: "#FFFFFF", azul: "#3B7DD8",
};
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** interpola de a até b entre os quadros f0 e f1 */
export const ip = (f: number, f0: number, f1: number, a = 0, b = 1, e: (n: number) => number = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [f0, Math.max(f1, f0 + 0.01)], [a, b], { ...cl, easing: e });
/** mola que começa no quadro d */
export const mola = (f: number, d = 0, damping = 11, mass = 0.6) => spring({ frame: f - d, fps: 30, config: { damping, mass } });
/** tremor que some em `dur` quadros depois do impacto */
export const tremor = (f: number, d: number, forca = 22, dur = 14) =>
  f < d || f > d + dur ? [0, 0] : [Math.sin((f - d) * 2.6) * forca * (1 - (f - d) / dur), Math.cos((f - d) * 3.1) * forca * (1 - (f - d) / dur)];

export const T: React.FC<{ x: number; y: number; t: string; s: number; c?: string; o?: string; ow?: number; a?: "middle" | "start" | "end"; r?: number }> =
  ({ x, y, t, s, c = K, o, ow = 14, a = "middle", r = 0 }) => (
    <text x={x} y={y} fontFamily={FONTE} fontWeight={900} fontSize={s} fill={c} textAnchor={a} stroke={o} strokeWidth={o ? ow : 0}
      paintOrder="stroke" strokeLinejoin="round" transform={r ? `rotate(${r} ${x} ${y})` : undefined}>{t}</text>
  );

/** etiqueta de preço que salta na tela */
export const Etiqueta: React.FC<{ x: number; y: number; nome?: string; valor: string; k: number; cor?: string; rot?: number }> =
  ({ x, y, nome, valor, k, cor = COR.vermelho, rot = -5 }) => k <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-265} y={nome ? -120 : -75} width={530} height={nome ? 230 : 150} rx={34} fill={K} opacity={0.25} transform="translate(8 16)" />
      <rect x={-265} y={nome ? -120 : -75} width={530} height={nome ? 230 : 150} rx={34} fill={cor} stroke={K} strokeWidth={10} />
      {nome && <T x={0} y={-52} t={nome} s={46} c={COR.branco} />}
      <T x={0} y={nome ? 66 : 38} t={valor} s={valor.length > 8 ? 88 : valor.length > 6 ? 100 : 112} c={COR.branco} />
    </g>
  );

export const Moeda: React.FC<{ x: number; y: number; r?: number; giro?: number }> = ({ x, y, r = 46, giro = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${giro} 1)`}>
    <circle r={r} fill={COR.amarelo} stroke={K} strokeWidth={8} />
    <circle r={r * 0.68} fill="none" stroke="#D99A14" strokeWidth={5} />
    <T x={0} y={r * 0.3} t="R$" s={r * 0.78} c="#9A6506" />
  </g>
);

export const Poeira: React.FC<{ x: number; y: number; f: number; d: number; n?: number; larg?: number }> = ({ x, y, f, d, n = 8, larg = 330 }) => {
  if (f < d || f > d + 16) return null;
  const p = (f - d) / 16;
  return <g opacity={1 - p}>{Array.from({ length: n }).map((_, i) => {
    const l = (i / (n - 1)) * 2 - 1;
    return <circle key={i} cx={x + l * larg * (0.5 + p * 0.8)} cy={y - (1 - Math.abs(l)) * 40 - p * 60} r={(34 - Math.abs(l) * 10) * (0.6 + p)} fill="#FFF3DC" stroke={K} strokeWidth={5} />;
  })}</g>;
};
