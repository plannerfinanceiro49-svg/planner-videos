import { Composition, staticFile } from "remotion";
import { PlannerVideo } from "./Video";
import { VideoAnimado, Folha, DadosAnimado } from "./animado/VideoAnimado";
import { CapaSolta, CapaDados } from "./animado/Capa";
import janeiroAnimado from "../public/janeiro/animado.json";
import { salario, parcelas, rotativo, desafio, orcamento, decimo, natal } from "./data";

const FPS = 30;
const vids = [
  { id: "Salario", data: salario, voice: "salario/voice.wav" },
  { id: "Parcelas", data: parcelas, voice: "parcelas/voice.wav" },
  { id: "Rotativo", data: rotativo, voice: "rotativo/voice.wav" },
  { id: "Desafio", data: desafio, voice: "desafio/voice.wav" },
  { id: "Orcamento", data: orcamento, voice: "orcamento/voice.wav" },
  { id: "Decimo", data: decimo, voice: "decimo/voice.wav" },
  { id: "Natal", data: natal, voice: "natal/voice.wav" },
];

const animados = [{ id: "JaneiroAnimado", data: janeiroAnimado as unknown as DadosAnimado, pasta: "janeiro" }];

export const RemotionRoot: React.FC = () => (
  <>
    {vids.map((v) => (
      <Composition key={v.id} id={v.id} component={PlannerVideo} fps={FPS} width={1080} height={1920}
        durationInFrames={Math.ceil((v.data.durationMs / 1000) * FPS)} defaultProps={{ data: v.data, voice: v.voice }} />
    ))}
    {animados.map((v) => (
      <Composition key={v.id} id={v.id} component={VideoAnimado} fps={FPS} width={1080} height={1920}
        durationInFrames={Math.ceil((v.data.durationMs / 1000) * FPS)} defaultProps={{ data: v.data, pasta: v.pasta }} />
    ))}
    <Composition id="Animado" component={VideoAnimado} fps={FPS} width={1080} height={1920} durationInFrames={30}
      defaultProps={{ data: { durationMs: 1000, cenas: [] } as DadosAnimado, pasta: "janeiro" }}
      calculateMetadata={async ({ props }) => {
        const data: DadosAnimado = await (await fetch(staticFile(`${props.pasta}/animado.json`))).json();
        return { props: { ...props, data }, durationInFrames: Math.ceil((data.durationMs / 1000) * FPS) };
      }} />
    <Composition id="CapaSolta" component={CapaSolta} fps={FPS} width={1080} height={1920} durationInFrames={40}
      defaultProps={{ d: { l: ["TÍTULO"], fundo: "roxo", humor: "feliz", pose: "cima", itens: [], x: 540, k: 1.7 } as CapaDados, selo: undefined as string | undefined }} />
    <Composition id="Folha" component={Folha} fps={FPS} width={1080} height={1920} durationInFrames={9000}
      defaultProps={{ videos: {} as Record<string, DadosAnimado>, pontos: [] as [string, number][] }} />
  </>
);
