import { Composition } from "remotion";
import { PlannerVideo } from "./Video";
import { VideoAnimado, DadosAnimado } from "./animado/VideoAnimado";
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
  </>
);
