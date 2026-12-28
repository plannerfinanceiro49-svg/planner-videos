import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { COR, K, T, ip } from "./base";

/** Título fixo sobre a cena da história: já está inteiro no quadro 0 e fica até `ate` segundos (versão 3, sem cartaz de capa).
 *  Ocupa de y=270 a y=570: dentro da área 3:4 da grade do perfil e acima dos personagens. */
export type TituloDados = { l: string[]; ate: number };
export const Titulo: React.FC<{ d: TituloDados }> = ({ d }) => {
  const f = useCurrentFrame(), fim = Math.round(d.ate * 30); if (f >= fim + 9) return null;
  const tam = d.l.map((t) => Math.min(132, 930 / (t.replace("*", "").length * 0.7))), sai = ip(f, fim, fim + 9, 0, 1, Easing.in(Easing.quad));
  let y = 420 - (tam.reduce((s, t) => s + t * 1.12, 0)) / 2;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(0 ${-sai * 620})`}>
          {d.l.map((t, i) => { const s = tam[i], des = t.startsWith("*"); y += s * 1.12; return <T key={i} x={540} y={y - s * 0.2} t={t.replace("*", "")} s={s} c={des ? COR.amarelo : "#fff"} o={K} ow={s * 0.22} />; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
