# Operação do Planner Financeiro 2027

Produto: Planner Financeiro 2027 (planilha + PDF), R$ 14,90 na Kiwify (checkout https://pay.kiwify.com.br/y6PR0N3).
Venda pelo TikTok com vídeos curtos narrados. Os donos falam português: responda sempre em português do Brasil.

## Onde está cada coisa
- `videos/` — MP4 finais. O repositório é **público** porque a Metricool baixa os vídeos pelo link raw:
  `https://raw.githubusercontent.com/plannerfinanceiro49-svg/planner-videos/main/videos/<Nome>.mp4`
- `producao/rv/` — projeto Remotion (1080x1920, 30 fps). `scripts_data.py` guarda os roteiros: cada cena é `(texto na tela, texto falado, tipo, params)`. Os números falados vão por extenso.
- `producao/cb_tts.py` — narração "Voz 1" (Chatterbox multilíngue + referência `refs/ref_faber.wav`), conferida pelo Whisper.
- `producao/check_ends.py` — confere se alguma frase terminou cortada.
- **Nunca** coloque aqui a planilha, o PDF ou os scripts que geram o produto: o repositório é público e o produto é pago.

## Preparar o ambiente (se a sessão começar sem ele)
```
cd producao && uv venv -p 3.11 .venv && VIRTUAL_ENV=.venv uv pip install -r requirements.txt --index-strategy unsafe-best-match
cd rv && npm ci
```
Rede: precisa de huggingface.co, us.aws.cdn.hf.co, download.pytorch.org e download-r2.pytorch.org. Use `HF_HUB_DISABLE_XET=1`.

## Produzir um vídeo
1. Adicione o roteiro em `producao/rv/scripts_data.py` (chave em minúsculas, ex. `"dia5"`). Tipos de cena: hook, stat, question, bars, phone (params img/imgW/panX/panY), comment, cta, stack, months, check, debt, rank.
2. Narração: `cd producao/rv && HF_HUB_DISABLE_XET=1 ../.venv/bin/python make_voice_cb.py <chave>` (gera `public/<chave>/voice.wav`, `data.json` e reescreve `src/data.ts`).
3. Registre a composição em `src/Root.tsx`.
4. Confira: `../.venv/bin/python ../check_ends.py <chave>` (nenhuma frase "CORTADA?" acima de ~0,5) e transcreva o vídeo com faster-whisper para comparar com o roteiro. Frase ruim: `fix_line.py <chave> <índice> "<palavra obrigatória>"`.
5. Renderize: `npx remotion render src/index.ts <Id> ../../videos/<Id>.mp4 --codec=h264 --crf=20 --concurrency=4` (com `--browser-executable=/opt/pw-browsers/chromium` se existir).
6. Olhe quadros do vídeo (ffmpeg) antes de publicar: texto cortado, palavras grudadas, números errados.

## Estilo dos vídeos (versão 2, substituída pela versão 3 nos vídeos novos; desde 23/12: pedido dos donos por mais humor, capa e retenção)
- **Motivo:** nos 4 primeiros vídeos do TikTok a maioria saiu no primeiro segundo (tempo médio de 2,4 s a 5,4 s). O quadro 0 nascia quase vazio e virava uma capa em branco.
- **Capa = primeiro quadro.** Todo vídeo novo precisa de uma `capa(...)` em `producao/rv/src/animado/versao2.py`: 2 ou 3 linhas curtas (3 a 7 palavras), valor em reais ou número, a linha com `*` sai em amarelo, porquinho com emoção forte. Tudo entre y=250 e y=1670 (a grade do perfil corta em 3:4).
- **Uma piada do porquinho por vídeo**, no segundo terço: `piada(fala, fundo, itens...)`. Ele fala em 1ª pessoa, com voz mais aguda (automático), até 12 palavras; a cena seguinte responde com a informação séria. Humor leve: nada sobre corpo, religião, política ou sobre quem está endividado.
- **Ritmo:** 6 a 8 cenas, 20 a 30 s. A voz entra em 0,05 s, sem silêncio inicial (`LEAD`), com 1,08x de velocidade.
- Conferir as capas: `python folha.py <chaves> --mock --capas` gera `/tmp/folha/capas.jpg`.
- Vídeo pronto sem capa: `./capa_em.sh <chave em SOLTAS> <video> <saida>` troca só a abertura.
- Os finais ficam em `videos/v2/`. Ao agendar, use `videoCoverMilliseconds: 300` (TikTok pessoal não aceita imagem de capa pela Metricool, só um quadro do vídeo; o quadro 0,3 s é a capa). O link raw com o hash do commit evita a versão antiga em cache.
- Capa de vídeo já publicado no TikTok: segundo guias de 2026, dá para trocar pelo aplicativo do celular, uma vez por dia e até 7 dias depois do post. Pela Metricool não dá. As 4 capas dos primeiros vídeos estão em `/mnt/project-files/capas-publicados`.

## Versão 3: regras de criação desde 28/12 (vale sobre a "versão 2" e sobre a meta 3 da rotina, onde houver conflito)
O dono aprovou em 28/12 as mudanças que duas análises sustentam: a de alcance (https://claude.ai/artifact/NHjV8KzGM8uD4UV2ky5Gb5) e a dos 7 perfis de vídeo com IA (https://claude.ai/artifact/HwSDht8eyy3zeYaXHLZVQH). Vale para **todo vídeo novo**, a partir da produção de sábado, 2/01. **Não troque nem cancele o que já está agendado até 3/01.**

**O problema:** tempo médio de 4,9 s, 30% passam de 3 s e 3,2% vão até o fim (13 vídeos). O cartaz da versão 2 some entre 1,1 e 1,4 s e aparece outro cenário: quem parou no título perde o fio. Nos 7 campeões analisados, o primeiro quadro já é a história e o cenário continua.

1. **Sem cartaz de capa.** O quadro 0 é a cena da história, com os personagens e o conflito já em quadro. O título (2 linhas, a de `*` em amarelo) fica preso no alto, sobre a cena, até cerca de 4 s.
2. **Conflito no primeiro segundo.** Alguém já está cobrando, oferecendo ou reclamando. Nada de "Oi", contexto ou "neste vídeo".
3. **15 a 20 s**, cerca de 45 a 50 palavras faladas, 6 ou 7 cenas. Substitui "20 a 30 s" e "25 a 45 s".
4. **Sem "Episódio", "Parte 1" ou "Parte 2" na abertura.** Cada vídeo se entende sozinho; a continuação é prometida só no fim.
5. **História que piora a cada frase:** uma situação só, o defeito fixo do porquinho (ele se empolga e tira a conclusão errada) e uma virada. A lição vem depois da virada, em uma frase.
6. **Mesma sala enquanto a situação é a mesma**, com objetos se acumulando. Use `S(...)` (corte seco) em vez de `C(...)` nessas cenas.
7. **Pedido para seguir entre 8 e 10 s, só na tela** (`*SEGUE()`): placa muda com um motivo, enquanto a história continua. A fala não para para pedir. No TikTok, peça uma coisa só: seguir. Não use "O link está no meu Instagram" no fim dos vídeos novos do TikTok; no Reel, "Manda PLANNER no direct" vai na legenda.
8. **Bordão do Boleto no fim:** "Com toda a calma." É nosso; não copie bordão, personagem nem arte dos perfis analisados.
9. **Listas:** prometa o item mais forte logo no começo. Nunca "o final vai te surpreender".
10. **Planner na tela:** no fim, por 6 a 8 s, como solução do problema mostrado (só no vídeo semanal do planner, que pode passar de 20 s).
11. **Varie:** mais de dois formatos por semana. Porquinho x Boleto e pergunta prática rápida continuam como base.
12. Números de exemplo continuam marcados como exemplo, e fato continua com fonte.

**Metas:** 45% passam de 3 s, 8 s de tempo médio, 8% até o fim, 5 seguidores por mil views. Compare depois de 48 h. A Metricool não entrega retenção de conta pessoal: peça ao dono os números do aplicativo (vídeo, Mais dados).

**Como fazer:** em `producao/rv/src/animado/historias.py`, use `titulo=[linha, "*linha"], ate=4` **no lugar de** `selo` e `capa` (modelo: `boleto6`). O resto do caminho é igual; `folha.py <chave> --mock --capas` mostra o quadro 0,3 s, que é a capa (`videoCoverMilliseconds: 300`). Vídeos com `capa` continuam funcionando como antes.

**Testes, um por vez:** 1) abertura sem cartaz (`boleto6`); 2) situação que piora; 3) lista por estado (IPVA, com fonte oficial de cada estado); 4) montagem sem narração.

**Vídeo de teste pronto:** `boleto6`, em `videos/v2/HistoriaBoleto6.mp4` (19,2 s; título até 4 s, placa de seguir aos 10 s). **Ainda não agendado.** Vaga reservada: TikTok, 06/01, 19h, no ciclo de 4 a 10/01. Legenda sugerida: "Limite novo não é salário novo. Você já recebeu uma oferta dessas? #cartaodecredito #educacaofinanceira #boleto". Se for pelo navegador, faça uma cópia abaixo de 10 MB. Fonte de "dá para recusar": aumento de limite exige a aprovação do titular (Resolução BCB 96/2021, art. 10; https://www.normasbrasil.com.br/norma/resolucao-96-2021_414651.html). Os valores do vídeo são de exemplo.

**Vídeo semanal do planner para 4 a 10/01, pronto em 30/12:** `planner2`, em `videos/v2/PorDentroDoPlanner2.mp4` (24 s, versão 3; cópia abaixo de 10 MB em `videos/v2/leve/`). **Ainda não agendado**; a data fica com o ciclo semanal. Legendas do TikTok e do Reel em `producao/rv/agenda_semana.json`. Os R$ 372,28, 31 dias e R$ 12,01 são os dados fictícios de `painel.png`. Não use no mesmo dia do `planner1`.

## Agendar (Metricool)
- Marca `blogId` 9036034, fuso America/Sao_Paulo, rede `tiktok`.
- Sempre: `privacyOption` PUBLIC_TO_EVERYONE, **`isAigc: true`** (voz de IA; regra do TikTok, os donos aceitaram) e **`commercialContentOwnBrand: true`** (vende produto próprio). `title` é obrigatório.
- Horários: use `getBestTimeToPostByNetwork`; até agora os picos são 10h, 12h e 18h.
- **Limite do plano grátis da Metricool: 20 posts PUBLICADOS por mês do calendário, somando TikTok e Instagram** (não é "20 agendados ao mesmo tempo", como estava anotado). Dá para agendar mais, mas do 21º em diante cada post falha com `You have reached your Metricool account limit`. A conta zera no dia 1º. Fonte: https://help.metricool.com/en/article/main-differences-between-free-and-paid-plans-bl0v9/. Na rotina, confira sempre se o `status` dos posts do dia é `PUBLISHED`; `ERROR` precisa ir para o resumo.

## Rotina diária (20h34, horário de São Paulo)
**Desde 28/12 os passos de produzir e agendar (3 e 4) são do "Ciclo semanal", abaixo. Não os faça aqui.**
1. Números das DUAS redes: `getAnalyticsDataByMetrics`.
   - TikTok: TKEV07 seguidores, TKEV12 views, TKEV09 visitas ao perfil; por vídeo TKPO02, 05, 07, 08, 09, 10, 13, 23.
   - Instagram (Reels): IGRE01 data, 03 texto, 23 views, 11 alcance, 10 curtidas, 07 comentários, 12 salvos, 21 compartilhamentos, 27 retenção, 30 % que pulou em 3 s.
   - Compare as redes no resumo e diga qual vídeo foi campeão em cada uma.
2. Tendências: Apify (gasto máximo de US$ 1 por semana do plano grátis de US$ 5) e Google Trends Brasil.
3. Meta (decisão dos donos em 23/12, vale a partir de 24/12): **2 vídeos por dia no TikTok** (10h e 19h, se o "Estado atual" não disser outros horários) e 1 Reel por dia no Instagram (12h, o melhor vídeo do dia anterior). Mantenha os próximos 3 dias cobertos, respeitando o limite de 20 posts publicados por mês da Metricool.
   Confira a agenda antes: some publicados, agendados, rascunhos e reservas. Dia com 2 vídeos no TikTok está completo; **não recoloque o terceiro**, mesmo que um horário pareça vazio.
   Vídeos novos seguem o [plano de 30 dias](https://claude.ai/artifact/LBhcghtdqLKuePqkv6qLbL): historinhas do porquinho contra o boleto folgado, "Quem fica com mais?" e Desafio 52 (1 por semana), mais 1 vídeo por semana com o planner na tela e dados fictícios, dentro dos 2 do dia. Porquinho e um valor em reais no primeiro quadro; a lição vem depois da piada.
   Estratégia: o TikTok é onde está o público, mas a conta pessoal só libera link na bio com **1.000 seguidores**. Por isso a métrica nº 1 do TikTok é seguidor: use séries ("parte 1/2", Desafio 52 semana a semana), ganchos com número e a chamada "Segue pra não perder a parte 2". Ao bater 1.000, os donos põem na bio o link da Kiwify com `?src=tiktok` e a chamada vira "link na bio".
   Gancho com número nos 2 primeiros segundos, 25 a 45 s.
   Comentários: leia os das últimas 48 h com a Apify (`apidojo/tiktok-comments-scraper`, até 300 por dia) e liste o que precisa de resposta humana. A resposta automática do link fica no Instagram (veja abaixo).
   Tendências (Apify + Google Trends) só aos domingos. Gasto da Apify: pare de coletar comentários acima de US$ 4 no mês.
4. Produza, confira, faça commit em `videos/`, dê push na `main` e agende.
5. O painel "Central de operações" (artifact `fc37906e-e021-433e-9552-e984c3c57b61`) lê a Metricool ao vivo; atualize nele só o que for estático (tendências, próximos vídeos, metas).
6. Mande aos donos um resumo curto: o que funcionou, o que muda, o que eles precisam fazer.

## Mensagens automáticas (sem CNPJ, sem API)
- O TikTok só libera resposta automática para conta comercial (exige CNPJ). O ManyChat no TikTok exige o plano Pro: não use a API dele.
- **Ponte Instagram:** o Instagram profissional (grátis) responde sozinho pela Meta Business Suite (Caixa de entrada → Automações → palavra-chave PLANNER/LINK com o link da Kiwify). Guia para os donos: `Instagram_ponte_configuracao.md` (fora deste repositório).
- Chamada dos vídeos: no Instagram, "Manda PLANNER no direct"; no TikTok (sem ícone do Instagram no perfil; a bio deve citar @porquinhonoazul), fala final e legenda: "O link está no meu Instagram, @porquinhonoazul: manda PLANNER lá".
- Instagram conectado na Metricool: @porquinhonoazul (o conector ainda mostrava o nome antigo em 28/12). Agende cada vídeo também como Reel (`instagramData.type` REEL, **`isAiGenerated: true`**), às 12h (ou 19h), com "Manda PLANNER no direct" na legenda. TikTok e Instagram contam juntos no limite de 20 posts por mês.
- Mensagens e comentários do TikTok: liste na rotina diária com resposta pronta para os donos copiarem.
- Nunca use ferramentas que entram na conta por login ou robô (ex. ReplyTok): risco de banimento.

## Siglas na narração
- IPVA, IPTU, CET e INSS são soletradas pela tabela `SIGLAS` de `producao/cb_tts.py`, que também confere o som. Sigla nova: acrescente lá. Deixe uma pausa (vírgula ou ponto) depois da sigla.

## Regras
- Nada de depoimento inventado, resultado prometido ou número sem fonte. Exemplos aparecem marcados como exemplo.
- Tráfego pago só quando um vídeo orgânico passar de 10 mil views e as vendas já pagarem o teste; custo máximo de R$ 11 por venda (sobra por venda: R$ 11,07).
- Não publique dados pessoais dos donos em vídeos, legendas, commits ou páginas.

## Nome novo desde 28/12/2026: @porquinhonoazul nas duas redes
- TikTok (era `planner.financeir29`) e Instagram (era `plannerfinanceiro27`) agora são **@porquinhonoazul**, nome "Porquinho no Azul". Conferido em 28/12 nos perfis públicos, no TikTok Studio e na Meta Business Suite. Os nomes antigos não abrem mais: não os use em vídeo, legenda, bio ou busca de números.
- Os posts agendados até 3/01 continuam de pé nos três lugares. Em 28/12, com o ok do dono, as legendas de `limite` (2/01) e `ipva2` (3/01) passaram para o nome novo na Metricool, e `meta2` (31/12, 19h) foi reagendado no TikTok Studio com a legenda certa (cópia leve em `videos/v2/leve/`).
- O `meta2` antigo (31/12, 19h) foi apagado pelo dono no celular em 28/12; a lista do TikTok Studio, conferida às 13h30, tem 7 agendados, sem repetidos nem nome antigo. O Studio não mostrou opção de excluir vídeo com conteúdo comercial. Para os próximos: confira a legenda antes de agendar, porque no Studio não dá para corrigir nem apagar.
- Os vídeos antigos `Orcamento`, `Decimo` e `Natal` falam ou mostram o nome antigo, e os roteiros em `scripts_data.py` ficaram como registro. Não republique sem refazer o final.
- `planner1` (`videos/v2/PorDentroDoPlanner1.mp4`) foi refeito em 28/12 com o nome novo. Para agendar, use o link raw da `main` ou de um commit depois dessa troca: o commit `4458d44` tem a versão antiga.

## Ciclo semanal desde 28/12/2026 (pedido do dono; vale sobre a "Rotina diária", a "Agenda" e o "Estado atual")
Quem cuida é a thread "Automatizar agendamento semanal dos vídeos".
- **Sábado, 8h17:** busca as principais notícias da semana sobre o dinheiro do brasileiro (imposto de renda, impostos novos, salário mínimo, INSS, juros, contas) e produz o que falta para a semana seguinte: 14 TikToks (10h e 19h), 3 a 5 sobre as notícias, e 7 Reels (12h). Cada fato com fonte oficial ou dois veículos confiáveis; projeto de lei não é lei; sem posição política.
- **Primeiro ciclo (4 a 10/01):** siga a seção "Versão 3" deste manual. O TikTok de 06/01, 19h, é do `boleto6` (`videos/v2/HistoriaBoleto6.mp4`, aprovado pelo dono em 28/12; 10,4 MB: pelo navegador, use cópia de até 9,2 MB); não produza outro para essa vaga. Em 08/01, peça ao dono os números do aplicativo e compare com as metas da seção.
- **Vídeo semanal do planner do primeiro ciclo:** `planner2`, pronto em `videos/v2/PorDentroDoPlanner2.mp4` (cópia para o navegador em `videos/v2/leve/`), legendas em `agenda_semana.json`. Escolha dia e hora entre 4 e 10/01, fora do dia do `planner1`.
- **Domingo, 17h43:** agenda de segunda até o domingo seguinte. Metricool primeiro, para as duas redes e em ordem de data, até os 20 posts publicados no mês (TikTok e Reels somados). Quando a cota acabar, pelo Chrome do DESKTOP-3TB1UP1: TikTok pelo TikTok Studio e Reels pela Meta Business Suite (decisão do dono em 28/12). Veja abaixo a cota de janeiro e a trava do TikTok na Metricool.
- **Meta Business Suite (testada em 28/12):** Planner > Criar > Criar reel > Adicionar vídeo > Avançar > Avançar > Programar. Envio de até 10 MB por arquivo. Não oferece o selo de IA; o "Criar post" também não, e recusa vídeo 9:16. O dono autorizou em 28/12 que os Reels feitos por esse caminho saiam sempre sem o selo. Se a tela perguntar se o conteúdo foi feito com IA, responda a verdade; nunca declare o contrário. TikTok e Metricool continuam com o selo.
- **Reels de 29, 30 e 31/12, 12h** (`parcela10`, `ganhou`, `maisum`): agendados em 28/12 pela Meta Business Suite e conferidos na lista de programados. Não recrie. Saem sem o selo de IA, por decisão do dono. Confira na rotina se saíram.
- **Merge (decisão do dono em 28/12):** a thread do ciclo semanal pode mesclar sozinha os PRs dela que só atualizam o manual, as agendas e os vídeos da semana. Outro tipo de mudança continua pedindo o ok dele.
- **Sem ok semanal (decisão do dono em 28/12):** ele dispensou aprovar a tabela, e o computador fica sempre ligado. No sábado, mande a tabela só para informar; ele pode pedir trocas até domingo. Se a sessão no computador ainda pedir uma confirmação dele, peça uma vez, sem contornar.
- **A rotina diária (20h34) não produz, não agenda e não ativa rascunho.** Ela só mede os números, confere se os posts do dia saíram (Metricool e perfil do TikTok), lista comentários e avisa se falta post no dia seguinte. A pesquisa de tendências do domingo continua e serve de base para o sábado.
- **Navegador:** o dono autorizou em 28/12 o uso recorrente do Chrome dele só para agendar estes vídeos no TikTok Studio e na Meta Business Suite. Continua proibido: ferramenta de terceiros que entra na conta, curtir, comentar, seguir ou responder por robô. Captcha, verificação, aviso ou termo novo: parar e avisar, nunca contornar. O TikTok pode restringir contas por automação; este uso não é isento de risco.
- O TikTok Studio agenda até 30 dias à frente, e a legenda agendada não pode ser editada (só apagar e reenviar; com conteúdo comercial, apagar só pelo aplicativo do celular, visto em 28/12). Fonte: https://buffer.com/resources/how-to-schedule-tiktok-posts/
- Isenção de IR até R$ 5 mil (Lei 15.270/2025) não dispensa automaticamente a declaração. Os limites de 2027 ainda não tinham saído em 28/12: confira na Receita.
- **1º a 3/01, trocado em 31/12, 2h45 (pedido do dono: "faça pelo outro metodo", sem reconectar a Metricool):** os 6 TikToks (`desafio5`, `boleto5`, `janeiro3`, `limite`, `janeiro`, `ipva2`, 10h e 19h) saem pelo **TikTok Studio**, agendados e conferidos na lista. Os mesmos 6 na Metricool viraram **rascunho: não ative nem apague**, senão saem em dobro. Na Metricool ficam só os 3 Reels das 12h: 1º `desafio`, 2 `boleto1`, 3 `boleto2`. Não recrie nada disso. Para conferir os TikToks, use o perfil público, não o `status` da Metricool.
- **Semana de 4 a 10/01: pronta em 2/01, ainda NÃO agendada** (o agendamento é no domingo, 3/01, 17h43). Arquivos, legendas, datas, horas e fontes em `producao/rv/agenda_semana_2027-01-04.json` (21 posts); cópias abaixo de 9,2 MB em `videos/v2/leve/` e em `/mnt/project-files/publicar-tiktok/2027-01-04/`. Vale sobre a tabela da "Agenda".

  | Dia | TikTok 10h | Reel 12h | TikTok 19h |
  |---|---|---|---|
  | 04/01 | teto | boleto5 | perguntas |
  | 05/01 | minimo1 | boleto3 | minimo2 |
  | 06/01 | desafio7 | boleto4 | boleto6 |
  | 07/01 | mei110 | boleto6 | ir5mil |
  | 08/01 | semana2 | ir5mil | cartao3 |
  | 09/01 | quinze | cartao3 | assinaturas |
  | 10/01 | abono27 | planner2 | planner2 |

  - Novos (versão 3): `cartao3` (limite cai para quem deixa 3 faturas no rotativo em 6 meses, a partir de 1º/07/2027), `ir5mil`, `mei110`, `abono27`, `semana2`. Sobram prontos: `reserva1`/`reserva2` (par), `planner1`, `maisum`, `desafio6`.
  - Ideias de notícia que ficaram para a próxima: licença-paternidade de 10 dias (Lei 15.371/2026), IPVA de São Paulo a partir de 11/01, teto do INSS (sai em janeiro).
  - Ambiente de voz: `av` precisa ser menor que 16 (já está no `requirements.txt`), e dois processos de voz só cabem na memória se o segundo começar uns 100 s depois do primeiro. Evite "contracheque" e "dinheiro seu" na fala; escreva "mei" em minúsculas no texto falado.
- **Cota de janeiro:** com a troca, só 3 dos 20 posts estão usados até 3/01; sobram 17.
- **TikTok na Metricool:** em 31/12, 20h36, a conexão voltou a ler a conta (nome `porquinhonoazul`, vídeos até 31/12, 10h, 9 seguidores). O motivo para não agendar por lá era essa falta de leitura. A publicação ainda não foi testada depois disso: no domingo, a thread do ciclo semanal decide, dentro dos 17 posts que sobram; o TikTok Studio continua como alternativa.

## Agenda a partir de 24/12 (vale sobre qualquer data ou horário do "Estado atual" abaixo)
Decisão dos donos em 23/12: **2 vídeos por dia no TikTok, 10h e 19h, a partir de 24/12**, e historinhas do porquinho contra o Boleto. Quem produz e agenda tudo desta tabela é a thread "Melhorar os vídeos com animações"; a rotina diária não preenche, não ativa rascunho e não troca nada até 05/01, e só avisa se um horário da tabela estiver sem post na véspera.

| Dia | 10h | 19h | Reel 12h |
|---|---|---|---|
| 23/12 | ceia (13h) e presentes (19h) | **boleto1 às 21h** (estreia) | decimo |
| 24/12 | parcela10 | familia | natal |
| 25/12 | ganhou | ano | troca |
| 26/12 | troca | boleto2 | boleto1 |
| 27/12 | desafio | planner1 (o planner na tela) | desafio |
| 28/12 | desafio1 | boleto3 | rotina: melhor vídeo da véspera |
| 29/12 | desafio2 | boleto4 | rotina: melhor vídeo da véspera |
| 30/12 | desafio3 | maisum ("Quem fica com mais?") | rotina |
| 31/12 | desafio4 | meta2 (com selo novo, sem "parte 2") | rotina |
| 01/01 | desafio5 (semana 1) | boleto5 | rotina |
| 02/01 | janeiro3 (diz "às 19h") | limite | rotina |
| 03/01 | janeiro (diz "às 19h") | ipva2 (diz "amanhã, dívida de cartão") | rotina |
| 04/01 | teto (diz "hoje às 19h") | perguntas | rotina |
| 05/01 | quinze (diz "às 19h") | assinaturas | rotina |
| 06/01 | desafio7 (só vale até 07/01) | boleto6 (teste da versão 3, sem cartaz) | rotina |
| 07/01 | reserva1 | reserva2 | rotina |

- Guardados: `desafio6` (rascunho em 16/01), `meta1` (rascunho em 31/01, só faz sentido com uma parte 2 às 19h), TikTok `natal` (rascunho, não ativar: é de Natal), `minimo1` e `minimo2` (**liberados em 27/12**: o decreto de R$ 1.743 saiu em edição extra do Diário Oficial em 23/12, valor conferido em O Povo e Agência Brasil; entram juntos no mesmo dia, de 1º/01 em diante, porque o texto diz que o valor já vale; falta escolher a data, sem mexer na tabela).
- Situação corrigida em 26/12: os posts de 27 a 30/12 estão agendados, mas devem falhar pelo limite mensal (veja o ALERTA de 26/12). De 31/12 em diante são rascunhos. A thread dos vídeos **não** vai ativar os de 31/12; os de janeiro só depois da decisão dos donos sobre o plano, cabendo nos 20 posts do mês. Só faltam na Metricool a historinha nova de 06/01 19h e `minimo1`/`minimo2`.
- Rascunho na Metricool é reserva, não vaga: os pares do mesmo dia não podem ser separados.
- Testes para as próximas historinhas (a partir de 06/01 19h; um por episódio, para saber o que funcionou). Fonte: relatório https://claude.ai/artifact/7pYK4TEg1b5AhF9DGJVnmu. Copie só a estrutura, nunca personagem, fala ou desenho.
  1. Corrente de problemas: cada solução abre o próximo "mas", 40 a 50 s. 2. Fala 15% mais rápida, se continuar clara. 3. Rosto gigante de susto quando o valor aparece. 4. Um episódio para salvar (calendário do Boleto 2027, datas de fonte oficial) e um para mandar a alguém (casal dividindo contas). 5. Quantidade desenhada em vez de número. 6. Um só pedido no final.
- Falas e desenhos das historinhas: `producao/rv/src/animado/historias.py` (quem fala: narrador, `porco` ou `boleto`); vilão em `Boleto.tsx`; finais em `videos/v2/`.
- `public/painel.png` é a captura do planner com dados fictícios e números no formato brasileiro. A planilha continua fora deste repositório.

## ALERTA de 26/12: a Metricool não publica mais nada até 31/12 (vale sobre a "Agenda" e o "Estado atual")
- Os 20 posts de dezembro acabaram em 26/12 às 10h (13 no TikTok e 7 Reels). Falharam no mesmo dia o Reel `boleto1` (12h) e o TikTok `boleto2` (19h). Tudo o que está agendado de 27 a 31/12 deve falhar também, mesmo aparecendo como "Pending". Ativar rascunhos de dezembro não resolve.
- Saída proposta aos donos em 26/12: publicar ou agendar à mão, pelo TikTok Studio e pelo Instagram, com o guia "Publicar à mão até 31/12" (vídeos e legendas prontos). Os posts da Metricool não foram apagados nem movidos. Se os donos passarem para um plano pago, os pendentes podem voltar a sair sozinhos: confira para não duplicar com o que foi postado à mão.
- **Janeiro no plano grátis:** 20 posts para o mês inteiro. A meta de 2 TikToks e 1 Reel por dia gasta isso em cerca de 7 dias. Falta a decisão dos donos: plano pago, agendamento nos próprios aplicativos ou menos posts pela Metricool.
- Todo dia, até a decisão sobre janeiro: veja no perfil (Apify) o que os donos postaram à mão e não conte post com `ERROR` como publicado. Em 27/12, às 20h35, nada tinha sido postado à mão nas duas redes.
- **Agendado direto no TikTok Studio em 28/12, 9h10 (8 vídeos, conferidos na lista de Publicações). Não recoloque nem poste de novo.** Vale sobre a tabela da "Agenda" e sobre as datas do guia "Publicar à mão".

  | Dia | 10h | 19h |
  |---|---|---|
  | 28/12 | desafio1 | boleto2 |
  | 29/12 | desafio2 | boleto3 |
  | 30/12 | desafio3 | boleto4 |
  | 31/12 | desafio4 | meta2 |

  - Os posts destes dias na Metricool continuam lá e devem falhar pelo limite: não os ative nem reagende. Ficaram para janeiro `planner1` e `maisum`. `desafio` não foi usado porque termina com "link na bio". Os Reels do Instagram não foram agendados.
  - Como foi feito: sessão de Remote Control no DESKTOP-3TB1UP1 (esse computador não aceita a conexão comum do aplicativo, por falta de chip de segurança) com a extensão Claude no Chrome. O envio automático aceita até 10 MB por arquivo: use cópias de 9,2 MB (x264 em duas passagens).
  - O dono autorizou o navegador só para estes 8 vídeos. Para novos agendamentos, peça autorização de novo e pare se o TikTok mostrar aviso.

## Estado atual (1º/01/2027, 20h40)
- **Versão 2 (23/12): os 31 vídeos ainda não publicados foram refeitos** com capa no primeiro quadro, abertura nova e uma piada do porquinho. Estão em `videos/v2/`; endereço para a Metricool: `https://raw.githubusercontent.com/plannerfinanceiro49-svg/planner-videos/4458d44c54896613fcefd47535b2f6155a7f3e1d/videos/v2/<Arquivo>.mp4`. Todos os posts de 23/12 a 02/01 já usam a versão 2 com `videoCoverMilliseconds: 300`. Não volte aos arquivos antigos de `videos/`.
- **Vídeo novo da rotina diária segue o estilo da versão 2** e também vai com `videoCoverMilliseconds: 300`.
- Em 10 posts de 28/12 a 01/01 a legenda também mudou para combinar com a piada. A legenda que vale é a da Metricool, não a de `agenda_semana.json`.
- Capa em vídeo já publicado: veja a seção de estilo.
- **Vídeos animados de 28/12 a 03/01 (21 vídeos, TikTok 10h, 13h e 19h): NÃO produza nem agende na rotina diária.** Quem cuida é a thread "Melhorar os vídeos com animações". Os 21 estão prontos em `videos/v2/Semana*.mp4`; legendas, datas e horas em `producao/rv/agenda_semana.json`.
  - As vagas da Metricool até 01/01 seguem a "Agenda" abaixo.
  - Agendados (animados): 28/12 e 29/12, 10h, 13h e 19h (6 vídeos).
  - Prontos na Metricool como **rascunho**, na data certa (9): 30/12 `desafio3`, `quinze`, `assinaturas`; 31/12 `desafio4`, `meta1`, `meta2`; 01/01 `desafio5` (10h), `janeiro3` (13h); 02/01 `desafio6` (10h). **Não apague nem recrie.** Para agendar: `updateScheduledPost` com `draft: false` e o resto igual.
  - Ainda fora da Metricool (4): `limite` (01/01 19h), `reserva1` (02/01 13h), `reserva2` (02/01 19h), `desafio7` (03/01 10h).
  - A thread dos vídeos animados reativa os rascunhos em 27/12 às 12h30 e termina em 28/12 às 10h30. **Segurança:** se na rotina de 28/12 ou 29/12 algum desses ainda estiver como rascunho, a rotina passa para `draft: false`, começando pela data mais próxima e **sem passar de 2 vídeos por dia no TikTok**.
  - `minimo1` e `minimo2`: decreto publicado, liberados (veja "Guardados" na Agenda).
- Como fazer um vídeo animado novo (`producao/rv`): 1) texto em `src/animado/semana.py`; 2) desenho das cenas em `src/animado/storyboards.py`; 3) `python folha.py <chave> --mock` para ver as cenas antes da voz; 4) `python voz_semana.py <chave>` (cerca de 1 min por frase); 5) `python animar.py <chave>`; 6) `./render_animado.sh pasta:<chave> saida.mp4`; 7) ouça de novo com Whisper e confira os quadros.
- Contas: TikTok pessoal (a conta comercial exige CNPJ; sem link na bio até 1.000 seguidores) e Instagram profissional @porquinhonoazul (bio com link da Kiwify e resposta automática da Meta para PLANNER/LINK).
- Vídeos prontos em `videos/`: Salario, Parcelas, Rotativo, Desafio, Orcamento, Decimo, Natal. Os 4 últimos já terminam com "Manda PLANNER no direct do Instagram".
- **Natal animado, feito em 22/12 e refeito em 23/12 (7 vídeos, `videos/v2/Natal*.mp4`; legendas e horários em `producao/rv/agenda_natal.json`):** 23/12 `ceia` 13h e `presentes` 19h; 24/12 `parcela10` 13h e `familia` 19h; 25/12 `ganhou` 10h, `troca` 13h (e Reel às 12h) e `ano` 19h. O `ano` termina prometendo o Desafio 52 no domingo (27/12 10h): não mude esse post de dia.
- Agendados na Metricool (TikTok 10h e Reel 12h): 23/12 Decimo, 24/12 Natal, 27/12 Desafio. 23, 24 e 25/12 estão completos. Orcamento saiu em 22/12 nas duas redes.
- **Números em 1º/01, 20h37.** TikTok (os 7 vídeos mais novos pela Apify, os outros pela Metricool, que pode estar algumas horas atrasada; entre parênteses, a leitura de 31/12): 10 seguidores (9), 61 curtidas (52), 0 comentários, 23 vídeos no ar. Views: Orçamento 232 a 234; Ganhou 165; Parcela10 159; **Desafio3 144 (108)**, 4 curtidas; Troca 142; Boleto1 127; Desafio2 125; Desafio1 120, 9 curtidas (a maior marca do perfil); Ano 119; Salário 118; Boleto3 109 (105); Desafio4 99 (84); **Boleto4 99 (75)**; **Desafio5 96 em 10h30 no ar**, 4 curtidas, 1 salvo; Presentes 95; Ceia 90; **Meta2 89 (8)**, 3 curtidas; Boleto2 88; Família 87; Décimo 87; Rotativo 85; Parcelas 84; Boleto5 16 em 1h30 no ar. Instagram (11 Reels, 1 seguidor, o primeiro): **Maisum 133 (9)**, 1 curtida, o mais visto da conta; **Desafio 126 em 8h30 no ar, 8 curtidas** (recorde de curtidas nos Reels); Orçamento 123; Troca 108, 5 curtidas; Ganhou 24, 2 curtidas; Décimo 11; Salário 5; Parcelas 3; Parcela10 3; Rotativo 1; Natal 0. Pularam em 3 s (Metricool): Maisum 46,6%; Troca 49,5%; Ganhou 63,6%; Orçamento 76,1%.
- **Tempo assistido no TikTok:** a Metricool devolve vazio (TKPO13 a TKPO16) para conta pessoal. As metas de 8 s e 8% até o fim só podem ser medidas com os números do aplicativo (vídeo → Mais dados), que os donos precisam mandar.
- Comentários (1º/01, 20h37): nenhum nos 23 vídeos do TikTok nem nos 11 Reels. Só rode o coletor de comentários se a contagem passar de zero. **Gasto da Apify no ciclo de 17/12 a 16/01: cerca de US$ 3,76** (limite para coletar comentários: US$ 4; falta caber a pesquisa de domingo, uns US$ 0,18). Leitura econômica, cerca de US$ 0,02: 7 vídeos mais novos do TikTok (`clockworks/tiktok-profile-scraper`, `resultsPerPage` 7), 2 Reels mais novos e o perfil do Instagram; o resto vem da Metricool (TKPO02, 05, 07, 08, 09; peça em dois períodos, porque resposta grande volta cortada). A Metricool demora para mostrar post novo: em 1º/01, às 20h36, ainda não trazia o `meta2` de 31/12 nem os posts do dia. O contador de vídeos do perfil do TikTok mostra 20 desde 31/12, mas a lista traz todos: conte pela lista.
- **Rotina de 1º/01, 20h40:** saíram os 3 posts do dia: TikToks `desafio5` (10h) e `boleto5` (19h) pelo Studio, sem repetidos, e o Reel `desafio` (12h) pela Metricool, `PUBLISHED`. Os Reels de 2 (`boleto1`) e 3/01 (`boleto2`), 12h, estão "Pending", sem ser rascunho; os TikToks desses dias na Metricool continuam como rascunho, como devem ficar. Os TikToks de 2 (`janeiro3`, `limite`) e 3/01 (`janeiro`, `ipva2`) estão no Studio pela conferência de 31/12, 2h45; a rotina não abriu o Studio. De 4/01 em diante a agenda é do ciclo semanal. Ficaram sem publicar no TikTok: `desafio`, `planner1` e `maisum`.
- **Conexão da Metricool (1º/01, 20h36):** a do Instagram publicou o primeiro Reel de janeiro (1 dos 20 posts do mês). A do TikTok lê os vídeos; a publicação por ela ainda não foi testada depois de 31/12.
- **Tendências de 27/12 (4 buscas no TikTok e Google Trends; painel atualizado):** Desafio das 52 semanas em alta (um vídeo de 22/12 com 186 mil views; outro, com os mesmos R$ 6.890, com 26 mil; no Google, "desafio 52 semanas 10 reais" em disparada); salário mínimo de R$ 1.743 (137 mil views em 2 dias); juntar R$ 10.000 em 2027 (756 mil desde 04/11); IPVA à vista ou parcelado (43 mil). Conclusão: `desafio` é o primeiro a publicar, e `minimo1`/`minimo2` são os seguintes. Próxima pesquisa: 03/01. O coletor `clockworks/tiktok-scraper` exige `maxTotalChargeUsd` de pelo menos 0.50 (as 4 buscas com 12 vídeos custaram cerca de US$ 0,18).
- Consulta à agenda: `getScheduledPosts` com muitos dias volta resumido, sem os posts; peça um dia por vez.
- Para narrar mais rápido: dois processos de `voz_semana.py` com chaves diferentes, `NUCLEOS=2 OMP_NUM_THREADS=2` e um `TMPDIR` próprio para cada um (o nome do áudio temporário é fixo). Evite "ceia" no fim da frase: a voz engole.
- Vendas: a API da Kiwify exige a chave secreta no corpo da requisição, e o cofre do ambiente só injeta chave no cabeçalho, então ela não é usada. Plano: ler os e-mails de venda da Kiwify pelo conector do Gmail, quando os donos conectarem.
- Rede liberada no ambiente: docs.kiwify.com.br e public-api.kiwify.com, além das de produção.
- Segurança: nunca peça senha nem chave pelo chat (use o formulário seguro); não use login ou robô nas contas; sempre poste com o selo de IA.
