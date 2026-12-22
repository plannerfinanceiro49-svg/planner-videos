import React from "react";
import { Easing, staticFile } from "remotion";
import { COR, Etiqueta, K, Moeda, Poeira, T, ip, mola, tremor } from "./base";
import { Porquinho } from "./Porquinho";
import { Caderno, Caixa, Carrinho, Carro, Casa, Chave, Envelope, Escola, Lapis, Mochila, Palmeira } from "./objetos";

/** f: quadro dentro da cena; d: duração; c[i]: quadro em que começa o i-ésimo trecho da fala */
export type CenaP = { f: number; d: number; c: number[] };
const L = { stroke: K, strokeWidth: 9, strokeLinejoin: "round" as const };
const cai = (f: number, d: number, dur = 8, de = -1300) => ip(f, d, d + dur, de, 0, Easing.in(Easing.quad));
/** amassa ao bater no chão e volta */
const quique = (f: number, d: number, k = 0.22) => (f < d ? 0 : Math.exp(-(f - d) / 5) * Math.cos((f - d) / 2.2) * k);
const Camera: React.FC<{ z?: number; cx?: number; cy?: number; t?: number[]; r?: number; children: React.ReactNode }> =
  ({ z = 1, cx = 540, cy = 900, t = [0, 0], r = 0, children }) => (
    <g transform={`translate(${540 + t[0]} ${900 + t[1]}) rotate(${r}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
  );
const Nuvem: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-120 0 q-50 0 -44 -44 q8 -38 52 -32 q14 -56 74 -46 q42 8 50 44 q58 -16 72 30 q8 46 -44 48z" fill="#fff" opacity={0.92} />
);

/* 1. gancho: praia, réveillon, e a conta cai do céu */
export const Gancho: React.FC<CenaP> = ({ f, d, c }) => {
  const bate = 9, vira = c[2], chacoalha = c[3];
  const t = tremor(f, bate, 34, 16);
  const pulo = f < bate ? 0 : Math.max(0, Math.sin(ip(f, bate, bate + 16, 0, Math.PI, Easing.linear))) * 210;
  const deitado = f < bate;
  const invert = ip(f, chacoalha - 4, chacoalha + 5);
  const treme = f > chacoalha + 5 && f < d - 6 ? Math.sin(f * 1.5) * 12 : 0;
  const z = ip(f, bate, vira, 1, 1.05, Easing.linear) + ip(f, vira - 6, vira + 4, 0, 0.05);
  const susto = f > bate + 18 && f < chacoalha - 6 ? Math.sin(f * 1.9) * 5 : 0, pulsa = f > bate + 14 ? Math.max(0, Math.sin((f - bate) / 3.6)) * 0.035 : 0;
  const mar = Math.sin(f / 14) * 10;
  const folha = ip(f, vira, vira + 11, 0, 1, Easing.in(Easing.quad));
  const mosca = ip(f, chacoalha + 14, d + 10, 0, 1, Easing.linear);
  return (
    <Camera z={z} cx={540} cy={940} t={t}>
      <rect x={-200} y={-200} width={1500} height={1300} fill="#FFB65C" /><rect x={-200} y={360} width={1500} height={300} fill="#FFCF7A" />
      <circle cx={330} cy={640} r={150} fill="#FFF0B0" />
      <Nuvem x={820 - f * 0.6} y={430} s={1.1} /><Nuvem x={200 + f * 0.4} y={300} s={0.8} />
      <rect x={-200} y={720} width={1500} height={260} fill="#2FA7B8" />
      {[760, 820, 880].map((y, i) => <path key={y} d={`M-200 ${y + mar * (i % 2 ? 1 : -1)} q60 -22 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0`} fill="none" stroke="#9BE3E6" strokeWidth={8} />)}
      <path d={`M-200 ${960 + mar} Q200 920 560 ${965 - mar} T1300 950 V2200 H-200Z`} fill="#FFE2A6" />
      <path d="M-200 1330 Q300 1270 1300 1360 V2200 H-200Z" fill="#F5CC82" />
      <Palmeira x={930} y={1180} f={f} s={1.15} />
      {/* calendário */}
      <g transform={`translate(790 690) rotate(${Math.sin(f / 9) * 2 + (f > bate ? tremor(f, bate, 8, 20)[0] : 0)})`}>
        <path d="M0 -190 L-90 -130 M0 -190 L90 -130" {...L} />
        <rect x={-140} y={-130} width={280} height={290} rx={22} fill="#fff" {...L} /><rect x={-140} y={-130} width={280} height={80} rx={22} fill={COR.vermelho} {...L} />
        <T x={0} y={-72} t="JAN" s={56} c="#fff" /><T x={0} y={102} t="1" s={160} />
        {folha < 1 && <g transform={`translate(${-folha * 460} ${-Math.sin(folha * 2.6) * 170 + folha * 330}) rotate(${-folha * 150}) scale(${1 - folha * 0.3})`}>
          <rect x={-140} y={-130} width={280} height={290} rx={22} fill="#fff" {...L} /><rect x={-140} y={-130} width={280} height={80} rx={22} fill={COR.verde} {...L} />
          <T x={0} y={-72} t="DEZ" s={56} c="#fff" /><T x={0} y={92} t="31" s={136} /></g>}
      </g>
      {/* espreguiçadeira */}
      <g transform={`translate(${ip(f, bate, bate + 14, 330, -700, Easing.out(Easing.quad))} 1230) rotate(${ip(f, bate, bate + 14, 0, -200)})`}>
        <path d="M-190 0 L-150 -110 M150 0 L120 -110" {...L} strokeWidth={24} /><path d="M-280 -300 L-160 -110 H230" fill="none" stroke={K} strokeWidth={50} strokeLinecap="round" /><path d="M-280 -300 L-160 -110 H230" fill="none" stroke="#fff" strokeWidth={32} strokeLinecap="round" strokeDasharray="60 60" /><path d="M-280 -300 L-160 -110 H230" fill="none" stroke={COR.verdeClaro} strokeWidth={32} strokeDasharray="60 60" strokeDashoffset={60} />
      </g>
      <Poeira x={680} y={1270} f={f} d={bate} larg={440} n={10} />
      <ellipse cx={730} cy={1262} rx={ip(f, 0, bate, 60, 290)} ry={26} fill={K} opacity={0.25} />
      <Envelope x={760} y={1260 + cai(f, 0, bate, -1050)} r={ip(f, 0, bate, -22, 3)} s={0.98 * (1 + quique(f, bate, 0.1) + pulsa)} t="R$ 3.200" />
      <Porquinho x={ip(f, bate, bate + 14, 330, 282) + susto} y={(deitado ? 1150 : 1270) - pulo + ip(f, chacoalha - 4, chacoalha + 5, 0, -40)} f={f}
        s={0.98} rot={deitado ? -30 : invert * 180 + treme} sq={deitado ? Math.sin(f / 6) * 0.02 : quique(f, bate + 16, 0.16)}
        humor={deitado ? "relax" : f > d - 14 ? "tonto" : "susto"} olhar={f > vira && f < chacoalha ? [1, -0.9] : f > bate + 24 && f < bate + 34 ? [0, 0] : [0.9, 0.1]}
        E={deitado ? [-175, -330] : invert > 0.5 ? [-215, -120 + treme * 2] : [-190, -330]} D={deitado ? [175, -330] : invert > 0.5 ? [215, -120 - treme * 2] : [190, -330]} />
      {/* do cofrinho vazio só sai uma traça */}
      {mosca > 0 && <g transform={`translate(${280 + mosca * 150 + Math.sin(f / 3) * 24} ${1180 - mosca * 330}) scale(1.15)`}>
        <ellipse cx={-26} cy={-8} rx={30} ry={20 * Math.abs(Math.sin(f * 1.3)) + 6} fill="#D8C7E6" {...L} strokeWidth={6} /><ellipse cx={26} cy={-8} rx={30} ry={20 * Math.abs(Math.sin(f * 1.3)) + 6} fill="#D8C7E6" {...L} strokeWidth={6} /><ellipse rx={10} ry={26} fill="#7D6A8C" {...L} strokeWidth={6} /></g>}
    </Camera>
  );
};

/* 2. IPVA */
const Predios: React.FC<{ dx: number; cor: string; y: number; seed: number; jan?: string }> = ({ dx, cor, y, seed, jan }) => (
  <g transform={`translate(${-(dx % 1200)} 0)`}>{Array.from({ length: 16 }).map((_, i) => {
    const h = 260 + ((((i % 8) * 73 + seed * 31) % 9) * 48), x = -60 + i * 150;
    return <g key={i}><rect x={x} y={y - h} width={134} height={h + 10} rx={8} fill={cor} />
      {jan && Array.from({ length: Math.floor(h / 80) }).map((_, j) => [22, 78].map((w) => <rect key={w + "-" + j} x={x + w} y={y - h + 28 + j * 76} width={34} height={42} rx={5} fill={jan} opacity={(i % 8 + j + w) % 3 ? 0.9 : 0.25} />))}</g>;
  })}</g>
);
export const Ipva: React.FC<CenaP> = ({ f, c }) => {
  const freia = c[4] - 5, bate = c[4] + 5;
  const v = f < freia ? f : freia + ip(f, freia, freia + 9, 0, 5, Easing.out(Easing.quad)), dx = v * 17;
  const t = tremor(f, bate, 30), par = f > freia;
  const quica = par ? 0 : Math.abs(Math.sin(f / 2.6)) * 9;
  const chega = ip(f, 0, 14, -760, 0, Easing.out(Easing.cubic));
  const etq = mola(f, c[2], 9), xPlaca = 1000 + (c[3] - 6 - v) * 17;
  return (
    <Camera t={t} z={ip(f, freia, bate + 3, 1, 1.09)} cx={520} cy={1000}>
      <rect x={-300} y={-200} width={1700} height={1500} fill="#8FD6F2" /><circle cx={860} cy={420} r={90} fill="#FFE27A" />
      <Nuvem x={300 - v} y={470} /><Nuvem x={900 - v * 1.4} y={600} s={0.7} />
      <Predios dx={dx * 0.12} cor="#79BFE0" y={1130} seed={2} /><Predios dx={dx * 0.34} cor="#4E86B8" y={1130} seed={5} jan="#FFE9A8" />
      <rect x={-300} y={1110} width={1700} height={70} fill="#C9C2D3" /><rect x={-300} y={1175} width={1700} height={1000} fill="#54465F" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-300 + i * 220 - (dx % 220)} y={1310} width={120} height={20} rx={8} fill="#FFE27A" />)}
      <g transform={`translate(${xPlaca} 1140)`}><rect x={-12} y={-400} width={24} height={400} fill="#9C93A8" {...L} /><rect x={-215} y={-540} width={430} height={170} rx={22} fill={COR.verde} {...L} /><T x={0} y={-432} t="SÃO PAULO" s={64} c="#fff" /></g>
      <g transform={`translate(${470 + chega} ${1290 - quica}) rotate(${par ? quique(f, freia, 6) : Math.sin(f / 5) * 0.8} )`}>
        <Carro s={1.12} roda={dx * 0.8} dentro={
          <g><clipPath id="vidro"><path d="M-190 -200 L-130 -350 Q-122 -372 -96 -372 H96 Q122 -372 134 -350 L206 -200 Z" /></clipPath>
            <g clipPath="url(#vidro)"><Porquinho x={-10} y={-62} s={0.66} f={f} humor={f > bate ? "susto" : "feliz"} olhar={f > bate ? [0, -1] : [0.8, 0]} E={[-60, -110]} D={[130, -140]} /></g></g>} />
        {/* etiqueta do valor do carro */}
        <g transform={`translate(300 -290) rotate(${Math.sin(f / 5) * 9 + 6}) scale(${etq * (1 - ip(f, freia, freia + 6))})`}>
          <path d="M-165 0 L-115 -62 H195 V62 H-115Z" fill={COR.amarelo} {...L} /><circle cx={-118} r={11} fill="#fff" stroke={K} strokeWidth={6} /><T x={44} y={18} t="R$ 50 mil" s={50} /></g>
        {!par && f % 6 < 4 && <g fill="#fff" stroke={K} strokeWidth={5}><circle cx={-450 - (f % 6) * 12} cy={-90} r={20 + (f % 6) * 3} /><circle cx={-510 - (f % 6) * 16} cy={-112} r={14} /></g>}
      </g>
      {/* carimbo */}
      <Poeira x={500} y={1000} f={f} d={bate} larg={420} />
      {f > freia + 2 && <Etiqueta x={500} y={735} nome="IPVA" valor="R$ 2.000" k={ip(f, freia + 2, bate, 3.2, 1.25, Easing.in(Easing.quad)) + quique(f, bate, 0.12)} />}
    </Camera>
  );
};

/* 3. Material escolar */
export const Material: React.FC<CenaP> = ({ f, c }) => {
  const bate = 8, itens = Array.from({ length: 9 });
  const t = tremor(f, bate, 24);
  return (
    <Camera t={t} z={ip(f, 0, 70, 1, 1.07, Easing.linear)}>
      <rect x={-200} y={-200} width={1500} height={1400} fill="#BFE8D0" />
      <rect x={90} y={400} width={900} height={440} rx={20} fill="#2A5D4B" stroke="#A9683E" strokeWidth={28} /><rect x={76} y={386} width={928} height={468} rx={26} fill="none" stroke={K} strokeWidth={7} />
      <T x={300} y={520} t="2 + 2 = R$" s={64} c="#D9F2E4" /><T x={760} y={760} t="A B C" s={80} c="#D9F2E4" r={-5} />
      <rect x={-200} y={1130} width={1500} height={1100} fill="#D99B62" /><path d="M-200 1130 H1300" stroke={K} strokeWidth={9} />
      {[1210, 1330, 1480].map((y) => <path key={y} d={`M-200 ${y} H1300`} stroke="#B9793F" strokeWidth={6} />)}
      <Porquinho x={540} y={1290} s={1.12} f={f} humor={f < bate ? "feliz" : "cansado"} olhar={[0, -0.8]} suor={f > bate + 4}
        sq={f < bate ? 0 : 0.14 + quique(f, bate, 0.2) + Math.sin(f / 2) * 0.008} E={[-150, -392]} D={[150, -392]} />
      <Mochila x={540 + (f > bate ? Math.sin(f / 4) * 10 : 0)} y={930 + (f > bate ? 42 : 0) + cai(f, 0, bate)} s={1.05 + quique(f, bate, 0.12)} r={f > bate ? Math.sin(f / 4) * 3 : 0} />
      {itens.map((_, i) => {
        const d = 10 + i * 4, p = f - d; if (p < 0) return null;
        const x0 = 90 + ((i * 397) % 900), y = Math.min(-150 + p * p * 2.2, 1380 + (i % 3) * 30), chao = y >= 1380, lado = i % 2 ? 1 : -1;
        const x = Math.abs(x0 - 540) < 250 ? 540 + lado * (290 + i * 14) : x0;
        const r = chao ? lado * 82 : p * 11 * lado;
        return i % 3 === 0 ? <Caderno key={i} x={x} y={y} r={r} s={0.85} c={[COR.azul, COR.verdeClaro, COR.vermelho][(i / 3) % 3]} /> : <Lapis key={i} x={x} y={y} r={r} s={1.1} c={[COR.amarelo, COR.vermelho, COR.azul][i % 3]} />;
      })}
      <Etiqueta x={540} y={690} nome="Material escolar" valor="R$ 600" k={mola(f, c[1] - 2, 9) * 1.15} cor={COR.laranja} />
    </Camera>
  );
};

/* 4. Matrícula: a escola "cospe" o boleto */
export const Matricula: React.FC<CenaP> = ({ f, c }) => {
  const abre = ip(f, 5, 11), rolo = ip(f, 9, 22, 0, 1, Easing.out(Easing.cubic));
  const recuo = ip(f, 12, 20, 0, 110, Easing.out(Easing.quad));
  return (
    <Camera z={ip(f, 0, 60, 1.02, 1.1, Easing.linear)} cy={930}>
      <rect x={-200} y={-200} width={1500} height={1400} fill="#FFD9A0" /><circle cx={190} cy={420} r={90} fill="#FFF3C4" />
      <Nuvem x={300 + f} y={530} s={0.9} /><Nuvem x={900 - f} y={410} />
      <rect x={-200} y={1080} width={1500} height={1200} fill="#7CC47F" /><path d="M-200 1080 H1300" stroke={K} strokeWidth={9} />
      <path d="M455 1090 L625 1090 L860 1700 H220 Z" fill="#EAD9BD" {...L} />
      <Escola x={540} y={1090} s={1.12 * (1 + quique(f, 9, 0.04))} porta={abre} />
      {rolo > 0 && <g><path d={`M470 1040 L610 1040 L${ip(rolo, 0, 1, 610, 720)} ${1040 + rolo * 285} L${ip(rolo, 0, 1, 470, 360)} ${1040 + rolo * 285} Z`} fill="#fff" {...L} />
        {[0.25, 0.45, 0.65, 0.83].map((k) => rolo > k && <path key={k} d={`M${490 - 95 * k} ${1040 + k * 285} H${590 + 95 * k}`} stroke="#B9AFC4" strokeWidth={10 + k * 6} />)}
        <ellipse cx={540} cy={1040 + rolo * 285} rx={70 + rolo * 118} ry={24} fill="#EFEAF4" {...L} /></g>}
      <Porquinho x={795 + recuo * 0.35} y={1360 - (f > 10 && f < 22 ? Math.sin(((f - 10) / 12) * Math.PI) * 90 : 0)} s={0.86} f={f} humor={f < 11 ? "feliz" : "susto"} olhar={[-1, 0.2]} E={f < 11 ? [-205, -95] : [-190, -330]} D={f < 11 ? [205, -95] : [190, -330]} />
      <Etiqueta x={500} y={760} nome="Matrícula" valor="R$ 450" k={mola(f, c[1] - 2, 9) * 1.15} cor={COR.azul} rot={4} />
    </Camera>
  );
};

/* 5. IPTU: a caixa de correio atira a cartinha */
export const Iptu: React.FC<CenaP> = ({ f, c }) => {
  const tiro = c[1] - 2, hit = tiro + 7, p = ip(f, tiro, hit, 0, 1, Easing.linear);
  const incha = ip(f, tiro - 14, tiro, 0, 0.18) * (f < tiro ? 1 : 0);
  return (
    <Camera t={tremor(f, hit, 24)} z={ip(f, 0, 80, 1, 1.08, Easing.linear)}>
      <rect x={-200} y={-200} width={1500} height={1500} fill="#A9DDF5" /><Nuvem x={820 - f} y={430} /><Nuvem x={180 + f * 0.7} y={560} s={0.8} />
      <path d="M-200 1090 Q300 1010 700 1080 T1300 1060 V2200 H-200Z" fill="#79C684" {...L} /><path d="M-200 1330 H1300 V2200 H-200Z" fill="#5FAE6E" />
      <Casa x={390} y={1120} s={1.12} />
      <g transform={`translate(${790 + (f < tiro ? Math.sin(f * 2) * incha * 40 : 0)} 1340) scale(${1.15 * (1 + incha + quique(f, tiro, 0.15))} ${1.15 * (1 + incha - quique(f, tiro, 0.15))})`}><Caixa abre={ip(f, tiro - 1, tiro + 3)} /></g>
      <Porquinho x={345 - ip(f, hit, hit + 10, 0, 40)} y={1380} s={1.02} f={f} rot={f < hit ? 0 : -14 * Math.exp(-(f - hit) / 14) * Math.cos((f - hit) / 5) - 3} humor={f < tiro - 10 ? "feliz" : f < hit ? "susto" : "tonto"} olhar={[1, -0.3]}
        E={[-200, f > hit ? -290 : -95]} D={[200, f > hit ? -300 : -95]} />
      {p > 0 && <Envelope x={ip(p, 0, 1, 690, 335, Easing.linear)} y={ip(p, 0, 1, 1130, 1262, Easing.linear) - Math.sin(p * Math.PI) * 60 + ip(f, hit + 9, hit + 26, 0, 150, Easing.in(Easing.quad))} s={0.5 * ip(p, 0, 1, 0.4, 1)} r={p < 1 ? f * 40 : -8 + ip(f, hit + 9, hit + 26, 0, -30)} />}
      <Etiqueta x={560} y={650} nome="IPTU (1ª parcela)" valor="R$ 150" k={mola(f, c[2] - 2, 9) * 1.15} cor={COR.verde} />
    </Camera>
  );
};

/* 6. Total: tudo empilhado, e ainda faltava aluguel e mercado */
export const Total: React.FC<CenaP> = ({ f, d, c }) => {
  const a1 = c[2] + 6, a2 = c[3] + 7, tomba = a2 + 2;
  const bal = Math.sin(f / 7) * (3 + ip(f, a1, a2, 0, 3)), k = ip(f, tomba, tomba + 10, 0, 1, Easing.in(Easing.quad));
  const chao = 1370, base = chao - 372 + ip(f, a1, a1 + 3, 0, 20) + k * 235;
  const T1 = tremor(f, a1, 20), T2 = tremor(f, a2, 40, 18);
  const pilha = (i: number, h: number, el: React.ReactNode, d0: number, sx = 0) => (
    <g transform={`translate(${540 + sx + Math.sin(f / 7 - i * 0.5) * i * 7} ${base - h + cai(f, d0, 7, -900)}) rotate(${bal * 0.5 * (i % 2 ? 1 : -1)})`}>{el}</g>
  );
  return (
    <Camera t={[T1[0] + T2[0], T1[1] + T2[1]]} z={ip(f, a1 - 14, a1 - 4, 1, 0.8)} cy={ip(f, a1 - 14, a1 - 4, 900, 785)}>
      <rect x={-500} y={-600} width={2100} height={3200} fill="#6C4FA3" />
      <g transform="translate(540 1000)">{Array.from({ length: 14 }).map((_, i) => <path key={i} transform={`rotate(${i * (360 / 14) + f * 0.35})`} d="M0 0 L-216 -1900 H216Z" fill="#7B5DB5" />)}</g>
      <ellipse cx={540} cy={1385} rx={560} ry={90} fill="#54398A" /><ellipse cx={540} cy={1376} rx={260} ry={30} fill={K} opacity={0.35} />
      <Porquinho x={540} y={chao} s={1.05} f={f} humor={k > 0.6 ? "tonto" : "cansado"} suor={k < 0.5} olhar={[0, -1]} sq={0.05 + ip(f, a1, a1 + 3, 0, 0.06) + k * 0.42 + Math.sin(f / 1.7) * 0.006}
        E={[-140 - k * 80, -380 + k * 300]} D={[140 + k * 80, -380 + k * 300]} passo={0} />
      {pilha(1, 0, <Carro s={0.62} />, -10)}
      {pilha(2, 222, <Mochila s={0.42} />, -10, -90)}
      {pilha(2, 222, <Casa s={0.36} />, -10, 95)}
      {pilha(3, 425, <Escola s={0.4} />, -10)}
      {f > a1 - 7 && pilha(4, 640, <g><Chave s={1.05} /><T x={300} y={-40} t="ALUGUEL" s={54} c="#fff" o={K} /></g>, a1 - 7)}
      {f > a2 - 7 && pilha(5, 766, <g><Carrinho s={0.8} /><T x={315} y={-90} t="MERCADO" s={54} c="#fff" o={K} /></g>, a2 - 7)}
      <Poeira x={540} y={1390} f={f} d={tomba + 6} larg={470} n={11} />
      {k > 0.9 && f < d + 20 && [0, 1, 2, 3].map((i) => { const a = f / 5 + i * 1.57; return <path key={i} transform={`translate(${540 + Math.cos(a) * 270} ${1130 + Math.sin(a) * 46}) scale(1.5)`} d="M0 -18 L5 -5 L18 -5 L8 4 L12 17 L0 9 L-12 17 L-8 4 L-18 -5 L-5 -5Z" fill={COR.amarelo} stroke={K} strokeWidth={5} />; })}
    </Camera>
  );
};

/* 7. Planilha ou papel */
const LISTA = [["IPVA", "2.000"], ["Material", "600"], ["Matrícula", "450"], ["IPTU", "150"]];
export const Planilha: React.FC<CenaP> = ({ f, c }) => {
  const papel = mola(f, c[2] - 3, 13), chega = c[3], note = mola(f, 2, 13);
  const env = ip(f, chega - 2, chega + 12, 0, 1, Easing.out(Easing.quad));
  return (
    <Camera z={ip(f, 0, 120, 1, 1.05, Easing.linear)}>
      <rect x={-200} y={-200} width={1500} height={1500} fill="#FFE9C9" />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-120 + i * 160} y={-200} width={70} height={1400} fill="#FFDFB0" />)}
      <rect x={-200} y={1130} width={1500} height={1100} fill="#C98552" /><path d="M-200 1130 H1300" stroke={K} strokeWidth={9} />
      {/* notebook com a planilha de verdade */}
      <g transform={`translate(${470 - papel * 30} ${1010 - (1 - note) * 900}) rotate(${-2 - papel * 2}) scale(0.92)`}>
        <rect x={-400} y={-560} width={800} height={530} rx={30} fill="#3B2F45" {...L} />
        <clipPath id="tela"><rect x={-372} y={-534} width={744} height={476} rx={10} /></clipPath>
        <g clipPath="url(#tela)"><image href={staticFile("dashboard.png")} x={-372} y={-534 - ip(f, c[1], c[2] + 20, 0, 90)} width={ip(f, c[1], c[2] + 10, 760, 1000)} /></g>
        <path d="M-470 -30 H470 L510 24 Q512 40 490 40 H-490 Q-512 40 -510 24Z" fill="#DAD3E0" {...L} /><rect x={-80} y={-30} width={160} height={18} rx={8} fill="#A79DB3" />
      </g>
      {/* papel */}
      <g transform={`translate(${1500 - papel * 740} ${1120 - Math.sin(papel * 3) * 30}) rotate(${6 + (1 - papel) * 30}) scale(1.1)`}>
        <rect x={-190} y={-480} width={380} height={480} rx={18} fill="#fff" {...L} /><path d="M-190 -385 H190" stroke={COR.vermelho} strokeWidth={6} /><T x={0} y={-412} t="JANEIRO" s={48} c={COR.verdeEsc} />
        <rect x={-60} y={-506} width={120} height={46} rx={14} fill={COR.amarelo} {...L} />
        {LISTA.map(([n, v], i) => { const k = ip(f, c[2] + 6 + i * 6, c[2] + 13 + i * 6); return <g key={n} opacity={k > 0 ? 1 : 0}><clipPath id={"l" + i}><rect x={-180} y={-370 + i * 88} width={k * 370} height={80} /></clipPath><g clipPath={`url(#l${i})`}><T x={-165} y={-312 + i * 88} t={n} s={37} a="start" /><T x={118} y={-312 + i * 88} t={v} s={37} a="end" c={COR.vermelho} /></g>
          {k >= 1 && <path d={`M128 ${-326 + i * 88} l14 15 l28 -36`} fill="none" stroke={COR.verde} strokeWidth={12} strokeLinecap="round" />}</g>; })}
      </g>
      <Porquinho x={250} y={1400} s={0.94} f={f} humor="feliz" olhar={env > 0.2 ? [1, 0] : papel > 0.4 ? [1, -0.7] : [0.4, -1]} sq={quique(f, chega + 12, 0.08)}
        E={env > 0.5 ? [-170, -60] : [-195, -95]} D={papel > 0.3 && env < 0.3 ? [225 + Math.sin(f / 2) * 16, -250 + Math.cos(f / 2) * 10] : [205, -320 + Math.sin(f / 5) * 14]}
        frente={papel > 0.3 && env < 0.3 ? <Lapis x={225 + Math.sin(f / 2) * 16} y={-235 + Math.cos(f / 2) * 10} r={50} s={0.8} /> : null} />
      {/* a conta chega, mas agora é pequena */}
      {env > 0 && <g><Envelope x={1250 - env * 610} y={1395 - Math.abs(Math.sin(env * 7)) * 80 * (1 - env)} s={0.6} r={(1 - env) * 40} />
        <g transform={`translate(690 1190) scale(${mola(f, chega + 13, 8) * 1.1})`}><circle r={62} fill={COR.verde} {...L} /><path d="M-28 2 L-8 24 L32 -24" fill="none" stroke="#fff" strokeWidth={17} strokeLinecap="round" /></g></g>}
    </Camera>
  );
};

/* 8. À vista ou parcelado? */
export const Escolha: React.FC<CenaP> = ({ f, c }) => {
  const e = mola(f, c[4] - 3, 10), r = mola(f, c[5] - 3, 10), rel = mola(f, 2, 10) * (1 - ip(f, c[3] - 5, c[3] + 2)), car = mola(f, c[2] - 2, 10);
  const lado = f < c[4] ? 0 : f < c[5] + 8 ? -1 : Math.sin((f - c[5]) / 6) > 0 ? 1 : -1;
  return (
    <Camera z={ip(f, 0, 160, 1, 1.05, Easing.linear)}>
      <rect x={-200} y={-200} width={1500} height={2400} fill="#23395B" />
      <path d={`M-200 -200 H${-200 + e * 830} L${-300 + e * 760} 2200 H-200Z`} fill={COR.verdeClaro} /><path d={`M1300 -200 H${1300 - r * 670} L${1300 - r * 840} 2200 H1300Z`} fill={COR.laranja} />
      {/* relógio 19h */}
      <g transform={`translate(540 640) rotate(${f > c[0] + 26 ? Math.sin(f * 1.3) * 5 * Math.max(0, Math.sin((f - c[0] - 26) / 9)) : 0}) scale(${rel * 1.25})`}><circle r={190} fill="#fff" stroke={K} strokeWidth={14} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -168 V-146" stroke={K} strokeWidth={11} strokeLinecap="round" />)}
        <path transform={`rotate(${ip(f, 2, c[0] + 26, 0, 210)})`} d="M0 0 V-86" stroke={K} strokeWidth={20} strokeLinecap="round" /><path transform={`rotate(${ip(f, 2, c[0] + 26, 0, 1080)})`} d="M0 0 V-132" stroke={COR.vermelho} strokeWidth={13} strokeLinecap="round" /><circle r={15} fill={K} />
        <g transform="translate(0 225)"><rect x={-155} y={-55} width={310} height={104} rx={30} fill={COR.amarelo} {...L} /><T x={0} y={22} t="19h" s={78} /></g></g>
      <ellipse cx={540} cy={1395} rx={400} ry={48} fill={K} opacity={0.28} />
      <g transform={`translate(540 ${ip(f, c[3] - 5, c[3] + 6, 1010, 640)}) scale(${car * ip(f, c[3] - 5, c[3] + 6, 0.001, 0.8)})`}><Carro roda={f * 6} /><T x={0} y={-410} t="IPVA" s={150} c={COR.amarelo} o={K} ow={26} /></g>
      <g transform={`translate(245 940) scale(${e}) rotate(-4)`}><rect x={-195} y={-170} width={390} height={340} rx={34} fill="#fff" {...L} /><T x={0} y={-88} t="À VISTA" s={66} c={COR.verde} />
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(0 ${118 - i * 26})`}><ellipse rx={78} ry={25} fill={COR.amarelo} stroke={K} strokeWidth={7} /></g>)}</g>
      <g transform={`translate(835 940) scale(${r}) rotate(4)`}><rect x={-200} y={-170} width={400} height={340} rx={34} fill="#fff" {...L} /><T x={0} y={-88} t="PARCELADO" s={54} c="#C65A17" />
        {[0, 1, 2, 3, 4].map((i) => <Moeda key={i} x={-116 + (i % 3) * 116 + (i > 2 ? 58 : 0)} y={i > 2 ? 104 : 8} r={42} giro={Math.cos(f / 9 + i) * 0.25 + 0.75} />)}</g>
      <Porquinho x={540} y={1400} s={0.98} f={f} humor={f < c[4] ? "feliz" : "pensando"} olhar={[lado, -0.7]} rot={lado * 4} D={f < c[4] ? [195, -320] : [92, -118]} E={f < c[4] ? [-205, -95] : lado < 0 ? [-225, -260] : [-205, -95]} />
      {r > 0.2 && <T x={540} y={1000 + Math.sin(f / 5) * 12} t="?" s={210 * r} c={COR.amarelo} o={K} ow={26} r={Math.sin(f / 6) * 12} />}
    </Camera>
  );
};

/* 9. Seguir */
export const Seguir: React.FC<CenaP> = ({ f, c }) => {
  const toque = c[0] + 16, foi = f > toque + 3, k = mola(f, 1, 9), p2 = mola(f, c[2] - 3, 8);
  const pul = foi ? Math.abs(Math.sin((f - toque) / 5)) * 90 : 0;
  return (
    <Camera>
      <rect x={-200} y={-200} width={1500} height={2400} fill={COR.verde} />{Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={540} cy={900} r={1150 - i * 220 + ((f * 3) % 220)} fill={i % 2 ? "#268A69" : COR.verde} />)}
      <circle cx={540} cy={900} r={(f * 3) % 220 + 20} fill="#268A69" />
      <ellipse cx={540} cy={1385} rx={260 - pul} ry={34} fill={K} opacity={0.3} />
      <Porquinho x={540} y={1375 - pul} s={1.12} f={f} humor="feliz" sq={pul < 12 && foi ? 0.07 : -0.01} olhar={[0, foi ? 0 : -1]} E={foi ? [-200, -340] : [-205, -95]} D={foi ? [200, -340] : [150, -372]} />
      <g transform={`translate(540 ${745 - 190 * p2}) scale(${k * (1 - quique(f, toque, 0.14))})`}>
        <rect x={-300} y={-84} width={600} height={176} rx={88} fill={K} opacity={0.35} transform="translate(8 14)" /><rect x={-300} y={-88} width={600} height={176} rx={88} fill={foi ? COR.branco : COR.vermelho} {...L} strokeWidth={11} />
        <T x={foi ? -42 : 0} y={30} t={foi ? "Seguindo" : "+ Seguir"} s={foi ? 80 : 92} c={foi ? COR.verdeEsc : "#fff"} />{foi && <path d="M196 4 l18 20 l36 -46" fill="none" stroke={COR.verde} strokeWidth={19} strokeLinecap="round" />}</g>
      <g transform={`translate(540 775) rotate(-3) scale(${p2})`}><rect x={-370} y={-110} width={740} height={210} rx={40} fill={COR.amarelo} {...L} strokeWidth={11} /><T x={0} y={2} t="PARTE 2" s={112} /><T x={0} y={72} t="hoje, às 19h" s={56} /></g>
      {foi && Array.from({ length: 34 }).map((_, i) => { const p = (f - toque - 3) / 30, a = (i * 137.5 * Math.PI) / 180, R = 260 + (i % 7) * 75; const q = 1 - Math.pow(1 - Math.min(p, 1), 3);
        return <rect key={i} x={-15} y={-9} width={30} height={18} rx={4} fill={[COR.amarelo, COR.laranja, COR.rosaClaro, "#8FD3F7", "#fff"][i % 5]} transform={`translate(${540 + Math.cos(a) * R * q} ${790 + Math.sin(a) * R * q + p * p * 90}) rotate(${i * 40 + f * 9})`} />; })}
    </Camera>
  );
};
export const CENAS: Record<string, React.FC<CenaP>> = { gancho: Gancho, ipva: Ipva, material: Material, matricula: Matricula, iptu: Iptu, total: Total, planilha: Planilha, escolha: Escolha, seguir: Seguir };
