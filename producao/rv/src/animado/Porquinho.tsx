import React from "react";
import { COR, K } from "./base";

export type Humor = "feliz" | "susto" | "cansado" | "bravo" | "pensando" | "relax" | "tonto";
type P = {
  x: number; y: number; s?: number; rot?: number; sq?: number; humor?: Humor; f: number;
  olhar?: [number, number]; E?: [number, number]; D?: [number, number]; boca?: number; passo?: number; suor?: boolean; frente?: React.ReactNode;
};

const Braco: React.FC<{ lado: 1 | -1; mao: [number, number] }> = ({ lado, mao }) => {
  const sx = 138 * lado, sy = -190, [hx, hy] = mao;
  const mx = (sx + hx) / 2 + lado * 34, my = (sy + hy) / 2 + 30;
  const d = `M${sx} ${sy} Q${mx} ${my} ${hx} ${hy}`;
  return <g strokeLinecap="round" fill="none">
    <path d={d} stroke={K} strokeWidth={54} /><circle cx={hx} cy={hy} r={33} fill={K} />
    <path d={d} stroke={COR.rosa} strokeWidth={36} /><circle cx={hx} cy={hy} r={24} fill={COR.rosaClaro} />
  </g>;
};

/** Mascote original: um cofrinho de barro rosado com short verde. A origem (0,0) fica entre os pés. */
export const Porquinho: React.FC<P> = ({ x, y, s = 1, rot = 0, sq = 0, humor = "feliz", f, olhar = [0, 0], E = [-205, -95], D = [205, -95], passo = 0, boca, suor, frente }) => {
  const pisca = f % 78 > 73 ? 0.12 : 1;
  const susto = humor === "susto", cans = humor === "cansado", tonto = humor === "tonto";
  const p1 = Math.sin(passo) * 26, l1 = Math.max(0, Math.cos(passo)) * 22, l2 = Math.max(0, -Math.cos(passo)) * 22;
  const [ox, oy] = olhar;
  const sobr = { feliz: [-6, 0], susto: [-14, -26], cansado: [-16, 4], bravo: [20, 14], pensando: [6, -10], relax: [0, 0], tonto: [-10, 0] }[humor];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot} 0 -200) scale(${s * (1 + sq)} ${s * (1 - sq)})`} strokeLinejoin="round">
      <path d={`M160 -230 q50 -10 44 -48 q-8 -30 -32 -14 q-16 22 20 34 q30 6 44 -14`} fill="none" stroke={K} strokeWidth={22} strokeLinecap="round" />
      <path d={`M160 -230 q50 -10 44 -48 q-8 -30 -32 -14 q-16 22 20 34 q30 6 44 -14`} fill="none" stroke={COR.rosaEsc} strokeWidth={9} strokeLinecap="round" />
      {([[-68, p1, l1], [68, -p1, l2]] as const).map(([lx, dx, up], i) => (
        <g key={i} transform={`translate(${lx + dx} ${-up})`}>
          <rect x={-36} y={-92} width={72} height={92} rx={24} fill={COR.rosa} stroke={K} strokeWidth={9} />
          <path d="M-33 -26 h66 v4 q0 20 -20 20 h-26 q-20 0 -20 -20 z" fill="#8A3F45" />
        </g>
      ))}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 104} -326) scale(${l} 1) rotate(${susto ? -14 : Math.sin(f / 11) * 4})`}>
          <path d="M-34 14 Q-18 -76 58 -66 Q66 0 26 46 Z" fill={COR.rosa} stroke={K} strokeWidth={9} />
          <path d="M-8 6 Q2 -42 42 -44 Q44 -4 20 24 Z" fill={COR.rosaEsc} />
        </g>
      ))}
      <ellipse cx={0} cy={-210} rx={168} ry={156} fill={COR.rosa} />
      <clipPath id="porco-corpo"><ellipse cx={0} cy={-210} rx={168} ry={156} /></clipPath>
      <g clipPath="url(#porco-corpo)">
        <ellipse cx={-60} cy={-320} rx={90} ry={44} fill={COR.rosaClaro} opacity={0.75} transform="rotate(-24 -60 -320)" />
        <path d="M60 -40 Q190 -110 170 -300 L240 -300 L240 -20 Z" fill={COR.rosaEsc} opacity={0.45} />
        <path d="M-200 -118 Q0 -88 200 -118 V0 H-200 Z" fill={COR.verde} stroke={K} strokeWidth={8} />
        <path d="M-200 -100 Q0 -70 200 -100" fill="none" stroke={COR.branco} strokeWidth={8} opacity={0.85} />
      </g>
      <ellipse cx={0} cy={-210} rx={168} ry={156} fill="none" stroke={K} strokeWidth={10} />
      <rect x={-50} y={-358} width={100} height={18} rx={9} fill={K} />
      {/* rosto */}
      <ellipse cx={-112} cy={-205} rx={26} ry={17} fill={COR.rosaEsc} opacity={0.75} />
      <ellipse cx={112} cy={-205} rx={26} ry={17} fill={COR.rosaEsc} opacity={0.75} />
      {humor === "relax" ? (
        <g><path d="M-110 -282 H110" stroke={K} strokeWidth={12} />
          {[-58, 58].map((c) => <g key={c}><rect x={c - 48} y={-288} width={96} height={64} rx={24} fill="#30223C" stroke={K} strokeWidth={8} /><path d={`M${c - 24} -274 l26 0`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} /></g>)}
        </g>
      ) : [-56, 56].map((c, i) => (
        <g key={c} transform={`translate(${c} -258)`}>
          <g transform={`scale(1 ${tonto || susto ? 1 : pisca})`}>
            <ellipse rx={susto ? 42 : 34} ry={susto ? 50 : 40} fill="#fff" stroke={K} strokeWidth={8} />
            {tonto ? <path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke={K} strokeWidth={9} strokeLinecap="round" />
              : <g transform={`translate(${ox * 14} ${oy * 16})`}><circle r={susto ? 10 : 18} fill={K} /><circle cx={-6} cy={-7} r={susto ? 3 : 6} fill="#fff" /></g>}
            {cans && <path d="M-34 -6 A34 40 0 0 1 34 -6 Z" fill={COR.rosaEsc} stroke={K} strokeWidth={7} />}
          </g>
          <path d={`M-30 ${-58 + (i ? sobr[0] : sobr[1])} Q0 ${-72 + (sobr[0] + sobr[1]) / 2 - 6} 30 ${-58 + (i ? (humor === "pensando" ? -16 : sobr[1]) : sobr[0])}`}
            fill="none" stroke={K} strokeWidth={11} strokeLinecap="round" />
        </g>
      ))}
      {boca !== undefined ? <ellipse cx={0} cy={-134} rx={36} ry={7 + 27 * boca} fill="#7A2436" stroke={K} strokeWidth={8} />
        : susto ? <ellipse cx={0} cy={-138} rx={30} ry={24} fill="#7A2436" stroke={K} strokeWidth={8} />
        : humor === "feliz" || humor === "relax" ? <path d="M-46 -158 Q0 -92 46 -158 Q0 -140 -46 -158 Z" fill="#7A2436" stroke={K} strokeWidth={8} />
          : humor === "pensando" ? <path d="M-24 -138 Q6 -150 34 -140" fill="none" stroke={K} strokeWidth={10} strokeLinecap="round" />
            : <path d="M-40 -132 Q-20 -152 0 -138 T40 -136" fill="none" stroke={K} strokeWidth={10} strokeLinecap="round" />}
      <ellipse cx={0} cy={-196} rx={60} ry={40} fill={COR.rosaClaro} stroke={K} strokeWidth={9} />
      <ellipse cx={-20} cy={-196} rx={9} ry={14} fill={K} /><ellipse cx={20} cy={-196} rx={9} ry={14} fill={K} />
      {suor && [0, 1, 2].map((i) => {
        const p = ((f + i * 9) % 27) / 27, l = i % 2 ? 1 : -1;
        return <path key={i} transform={`translate(${l * (150 + p * 70)} ${-330 + i * 30 + p * p * 130}) scale(${1 - p * 0.4})`} opacity={1 - p * p}
          d="M0 -24 Q18 4 0 12 Q-18 4 0 -24Z" fill="#8FD3F7" stroke={K} strokeWidth={5} />;
      })}
      {frente}
      <Braco lado={-1} mao={E} /><Braco lado={1} mao={D} />
    </g>
  );
};
