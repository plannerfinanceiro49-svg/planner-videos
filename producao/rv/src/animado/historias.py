"""Historinhas: o porquinho contra o Boleto (vilão folgado). Importado no fim de versao2.py.
Cada cena = (quem fala, texto, desenho). quem: "" narrador, "porco" (voz aguda), "boleto" (voz grave). O Boleto perde a rodada e promete voltar."""
from semana import SEMANA
from storyboards import BOARDS, SELOS, C, I, P, ROXO, AZUL, VERM, LARA, VERDE
from versao2 import CAPAS, capa, obj
SALA = ("sala",); MENTA = ("sala", "#DDF3E8", "#CDEBDD"); NOITE = ("noite",); RUA = ("rua",)
def B(em=-1, h="folgado", pose="cintura", x=790, y=1385, a="fixo", k=1.0, **p): return I("boleto", em, x, y, a, k=k, h=h, pose=pose, **p)
def P1(em=-1, pose="neutro", humor="feliz", x=275, k=.95, **q): return P(em, pose, humor, x=x, k=k, **q)
def fim(txt, *itens, porco="festa", **b): return C(VERDE, [P1(-1, "cintura"), P(1, porco)], B(-1, **{"h": "bravo", "pose": "aponta", **b}), I("seguir", 2, 540, 560), I("cartaz", 0, 540, 780, t=txt, s=70, c="amarelo", r=-3), *itens)
def capa2(*linhas, fundo="vermelho", humor="susto", pose="treme", **b): return capa(*linhas, fundo=fundo, humor=humor, pose=pose, x=300, k=1.3, itens=[I("boleto", -1, 800, 1590, "fixo", k=1.2, **{"h": "riso", "pose": "tchau", **b})])
MESES = dict(s=62)

H = {
"boleto1": dict(selo="PORQUINHO X BOLETO · EP. 1", capa=capa2("CAIU R$ 2.500", "*E ELE JÁ VEIO!", t="R$ 900", acc="mala"), cenas=[
 ("", "Caiu o salário! / R$ 2.500.=Dois mil e quinhentos reais. / Mas olha / quem já está na porta.",
  C(SALA, [P1(-1, "festa"), P(2, "treme", "susto")], I("eti", 1, 540, 560, "carimbo", nome="Salário (exemplo)", v="R$ 2.500", c="verde", k=1.1), B(2, "riso", "tchau", a="dir", t="R$ 900", acc="mala"))),
 ("boleto", "Oi, sumido! / Vim buscar / os meus R$ 900.=os meus novecentos reais.",
  C(SALA, [P1(-1, "treme", "susto")], B(-1, "riso", "pede", t="R$ 900", acc="mala", hs=[[1, "folgado", "pede"]]), I("eti", 2, 540, 600, "carimbo", v="R$ 900", k=1.2))),
 ("porco", "De novo? / Você veio / mês passado!",
  C(ROXO, [P1(-1, "aponta", "bravo")], B(-1, "folgado", "cintura", t="R$ 900"), I("calendario", 1, 540, 640, "cai", m="DIA", d="5", sub="de novo", sd=120, k=.95))),
 ("boleto", "E volto mês que vem. / Trouxe até / o meu chinelo!",
  C(ROXO, [P1(-1, "cintura", "cansado")], B(-1, "riso", "festa", t="R$ 900", k=1.15), I("cartaz", 0, 540, 520, "cai", t="Todo mês", s=84, c="amarelo", r=-4))),
 ("", "O porquinho pagou, / comemorou / e gastou o resto. / Dia 20, acabou.=Dia vinte, acabou.",
  C(LARA, [P(-1, "aponta", "feliz", x=540, k=.95), P(1, "festa"), P(3, "cintura", "cansado")], I("check", 0, 540, 590, "carimbo", ate=1), I("lanche", 1, 240, 760, "cai", k=.9, ate=3), I("sacola", 1.3, 840, 800, "cai", t="OFERTA", k=.9, ate=3), I("calendario", 3, 540, 640, "cai", m="DIA", d="20", k=1.15))),
 ("boleto", "Não olha para mim! / Eu avisei / o dia e o valor.",
  C(AZUL, [P1(-1, "pensa", "pensando")], B(-1, "folgado", "festa", t="R$ 900", hs=[[1, "riso", "cintura"]]), I("cartaz", 1, 540, 560, "cai", t="Dia 5: R$ 900", s=78))),
 ("", "Então separa / o boleto primeiro. / Sobram R$ 1.600:=Sobram mil e seiscentos reais: / R$ 53 por dia.=cinquenta e três reais por dia.",
  C(MENTA, [P(-1, "aponta", x=540, y=1420, k=.8), P(3, "festa")], I("cartaz", 0, 540, 420, "cai", t="R$ 2.500 - R$ 900", s=70), I("eti", 2, 540, 640, "carimbo", nome="Sobra", v="R$ 1.600", c="verde", k=.95), I("cartaz", 3, 540, 900, "carimbo", t="R$ 53 por dia", s=92, c="amarelo", r=-3))),
 ("boleto", "Perdi essa! / Mas em janeiro / eu trago a família. / Me segue!",
  C(VERDE, [P1(-1, "festa"), P(1, "treme", "susto")], B(-1, "bravo", "aponta", hs=[[1, "riso", "tchau"]]), I("cartaz", 1, 540, 760, "cai", t="IPVA + IPTU", s=76, c="amarelo", r=-3), I("seguir", 3, 540, 540))),
 ]),
"boleto2": dict(selo="PORQUINHO X BOLETO · EP. 2", capa=capa2("ELE TROUXE", "A FAMÍLIA!", "*R$ 2.100", fundo="roxo", n="IPVA", acc="mala"), cenas=[
 ("boleto", "Abre aí, porquinho! / Eu trouxe / a família!",
  C(RUA, [P(-1, "treme", "susto", x=190, k=.75)], B(-1, "riso", "tchau", x=500, k=.85), B(1, "riso", "tchau", x=745, k=.7, a="dir", n="IPVA", c="#D8F0FF", ce="#B4D6EA", cn="#2C5AA0", fala=False), B(1.3, "folgado", "festa", x=945, k=.55, a="dir", n="IPTU", c="#FFE0EC", ce="#F2BCD2", cn="#7A4FC4", fala=False))),
 ("", "Esse é o IPVA. / R$ 1.200.=Mil e duzentos reais. / Valor de exemplo.",
  C(AZUL, [P1(-1, "pensa", "susto")], B(-1, "folgado", "cintura", k=1.2, n="IPVA", c="#D8F0FF", ce="#B4D6EA", cn="#2C5AA0", acc="mala", x=800), I("eti", 1, 540, 560, "carimbo", v="R$ 1.200", k=1.2), I("cartaz", 2, 540, 730, t="Valor de exemplo", s=50))),
 ("", "A prima, IPTU. / R$ 400.=Quatrocentos reais. / E o sobrinho, / material escolar: / R$ 500.=quinhentos reais.",
  C(LARA, [P(-1, "treme", "susto", x=200, k=.75)], B(-1, "riso", "tchau", x=530, k=.95, n="IPTU", c="#FFE0EC", ce="#F2BCD2", cn="#7A4FC4"), B(2, "riso", "festa", x=875, k=.7, a="dir", n="ESCOLA", c="#E2F6D6", ce="#C2E2AE", cn="#1F7A5C", acc="gorro"), I("eti", 1, 360, 560, "carimbo", v="R$ 400", k=.95), I("eti", 4, 750, 730, "carimbo", v="R$ 500", k=.95))),
 ("porco", "R$ 2.100?=Dois mil e cem? / Eu só tenho / café!",
  C(VERM, [P(-1, "treme", "susto", x=540, k=1.3)], I("eti", -1, 540, 560, "carimbo", nome="Total", v="R$ 2.100", k=1.25))),
 ("boleto", "Café está ótimo. / A gente fica / até abril.",
  C(SALA, [P(-1, "cintura", "cansado", x=190, k=.75)], B(-1, "folgado", "cintura", x=500, k=.85), B(-1, "dorme", "cintura", x=745, k=.7, n="IPVA", c="#D8F0FF", ce="#B4D6EA", cn="#2C5AA0", fala=False), B(-1, "riso", "tchau", x=945, k=.55, n="IPTU", c="#FFE0EC", ce="#F2BCD2", cn="#7A4FC4", fala=False), I("cartaz", 1, 540, 580, "cai", t="JAN, FEV, MAR, ABR", s=62, c="amarelo", r=-3))),
 ("", "Só que eles / vêm todo ano. / Divide por 12:=Divide por doze: / R$ 175 por mês.=cento e setenta e cinco reais por mês.",
  C(MENTA, [P1(-1, "aponta"), P(3, "festa")], I("cartaz", 0, 540, 450, "cai", t="R$ 2.100 ÷ 12", s=88), I("eti", 3, 540, 700, "carimbo", nome="Por mês", v="R$ 175", c="verde", k=1.1), I("pote", 1, 790, 1375, "sobe", n=.6, t="2028", k=1))),
 ("porco", "Isso eu consigo! / Já coloquei / no pote!",
  C(ROXO, [P1(-1, "festa", k=1.1)], I("pote", -1, 770, 1375, "fixo", n=.85, de=.3, t="2028", k=1.2), I("moeda", 1, 700, 700), I("moeda", 1.2, 850, 780))),
 ("boleto", "Pote? Que sem graça! / Eu volto, / mas disfarçado. / Me segue!",
  C(VERDE, [P1(-1, "festa"), P(2, "pensa", "pensando")], B(-1, "bravo", "aponta", ate=2), B(2, "riso", "tchau", a="pop", n="PARCELINHA", acc="bigode"), I("cartaz", 1, 540, 770, t="Parte 3 vem aí", s=66, c="amarelo", r=-3), I("seguir", 3, 540, 540))),
 ]),
"boleto3": dict(selo="PORQUINHO X BOLETO · EP. 3", capa=capa2("12x DE R$ 100?", "*É CILADA!", fundo="azul", humor="feliz", pose="pensa", n="PARCELINHA", acc="bigode"), cenas=[
 ("", "12 vezes de R$ 100.=Doze vezes de cem reais. / Parece pouco. / Mas quem é / esse de chapéu?",
  C(("mercado",), [P1(-1, "aponta"), P(2, "pensa", "pensando")], I("cartaz", -1, 540, 540, "cai", t="12x de R$ 100", s=92, c="amarelo", r=-3), B(2, "folgado", "tchau", a="dir", n="PARCELINHA", acc="bigode"))),
 ("boleto", "Boleto? Que boleto? / Eu sou / o Parcelinha!",
  C(ROXO, [P1(-1, "pensa", "pensando")], B(-1, "riso", "festa", k=1.15, n="PARCELINHA", acc="bigode"), I("cartaz", 1, 540, 520, "cai", t="Só R$ 100", s=84))),
 ("porco", "Só cem reais? / Então eu quero / quatro!",
  C(LARA, [P1(-1, "festa")], B(-1, "riso", "cintura", n="PARCELINHA", acc="bigode"), *[I("sacola", 2 + i * .12, 180 + i * 240, 760, "cai", t="R$ 100", s=56, k=.8, c=c) for i, c in enumerate(["vermelho", "verde", "azul", "#7A4FC4"])])),
 ("boleto", "Surpresa! / Sou eu, / vezes quatro!",
  C(VERM, [P(-1, "treme", "susto", x=540, y=1000, k=.7)], *[B(-1 if i == 0 else 1 + i * .15, "riso", "festa" if i % 2 else "tchau", x=165 + i * 250, k=.72, a="pop", t="R$ 100", fala=True) for i in range(4)])),
 ("", "São R$ 400 por mês,=São quatrocentos reais por mês, / durante um ano. / R$ 4.800!=Quatro mil e oitocentos reais!",
  C(AZUL, [P1(-1, "cintura", "cansado"), P(2, "treme", "susto")], I("cartaz", 0, 540, 480, "cai", t="4 x R$ 100", s=80), I("calendario", 1, 780, 1150, "cai", m="MESES", d="12", k=1), I("eti", 2, 540, 720, "carimbo", nome="No fim", v="R$ 4.800", k=1.2))),
 ("porco", "Parcelinha, / você me enganou!",
  C(ROXO, [P1(-1, "aponta", "bravo")], B(-1, "riso", "cintura", hs=[[1, "folgado", "tchau"]], t="R$ 400"))),
 ("", "Antes de parcelar, / soma as parcelas / que você já tem.",
  C(MENTA, [P1(-1, "aponta")], I("prancheta", -1, 660, 760, "cai", t="Minhas parcelas", l=[["Celular", "R$ 100"], ["Tênis", "R$ 100"], ["Fone", "R$ 100"], ["Total", "R$ 300"]], em=[0, .5, 1, 2], w=640, s=48), I("cartaz", 2, 660, 1130, "carimbo", t="Exemplo", s=50, c="amarelo"))),
 ("boleto", "Droga, ele somou! / Da próxima, eu chego / quando ele esquecer. / Me segue!",
  C(VERDE, [P1(-1, "festa")], B(-1, "bravo", "aponta", hs=[[2, "riso", "tchau"]]), I("cartaz", 1, 540, 770, t="Parte 4 vem aí", s=66, c="amarelo", r=-3), I("seguir", 3, 540, 540))),
 ]),
"boleto4": dict(selo="PORQUINHO X BOLETO · EP. 4", capa=capa2("ESQUECEU?", "*+ R$ 21", fundo="roxo", t="R$ 921"), cenas=[
 ("boleto", "Shhh! Silêncio! / Se ele me esquecer, / eu cresço!",
  C(NOITE, [P1(-1, "cintura", "relax")], B(-1, "riso", "boca", hs=[[2, "riso", "festa"]], t="R$ 900"))),
 ("", "O boleto de R$ 900=O boleto de novecentos reais / venceu no dia 10,=venceu no dia dez, / e o porquinho / nem lembrou.",
  C(AZUL, [P1(-1, "cintura", "relax")], B(-1, "riso", "cintura", t="R$ 900"), I("calendario", 1, 540, 640, "cai", m="VENCEU", d="10", k=1.1))),
 ("porco", "Dia 10? / Mas hoje já é / dia 20!",
  C(VERM, [P1(-1, "treme", "susto", k=1.1)], I("calendario", -1, 380, 620, "cai", m="VENCEU", d="10", k=.85), I("calendario", 2, 760, 700, "cai", m="HOJE", d="20", k=1.1))),
 ("", "Neste exemplo, / 2% de multa:=dois por cento de multa: / R$ 18.=dezoito reais. / Mais 1% de juros ao mês:=Mais um por cento de juros ao mês: / R$ 3.=três reais.",
  C(LARA, [P1(-1, "aponta", "cansado")], I("prancheta", -1, 620, 700, "cai", t="Atraso de 10 dias", l=[["Boleto", "R$ 900"], ["Multa 2%", "R$ 18"], ["Juros 1% ao mês", "R$ 3"]], em=[0, 2, 4], w=720, s=52), B(-1, "riso", "cintura", x=830, k=.75))),
 ("boleto", "Olha eu crescendo! / R$ 921!=Novecentos e vinte e um!",
  C(ROXO, [P(-1, "treme", "susto", x=190, k=.75)], B(-1, "riso", "festa", x=640, k=1.45, t="R$ 921"))),
 ("", "Se for assim / todo mês, / são R$ 252=são duzentos e cinquenta e dois reais / jogados fora no ano.",
  C(AZUL, [P1(-1, "cintura", "cansado")], I("cartaz", 0, 540, 480, "cai", t="12 x R$ 21", s=84), I("eti", 2, 540, 720, "carimbo", nome="No ano", v="R$ 252", k=1.15), I("moeda", 3, 700, 1000, "esq"), I("moeda", 3.2, 860, 1100, "esq"))),
 ("porco", "Agora eu tenho / três alarmes!",
  C(MENTA, [P1(-1, "festa")], *[I("relogio", i * .3 + (0 if i else -1), 250 + i * 290, 620 + (i % 2) * 90, "cai", h=7 + i, t=f"{7+i}h", k=.62) for i in range(3)], B(1, "susto", "treme"))),
 ("boleto", "Alarme? Aí não vale! / Eu vou voltar. / Me segue!",
  C(VERDE, [P1(-1, "festa")], B(-1, "bravo", "aponta"), I("cartaz", 0, 540, 770, t="Lembrete 3 dias antes", s=62, c="amarelo", r=-3), I("seguir", 2, 540, 540))),
 ]),
"maisum": dict(selo="QUEM FICA COM MAIS?", capa=capa2("R$ 10 POR DIA", "*OU 250 POR MÊS?", fundo="verde", humor="bravo", pose="aponta", h="riso", t="R$ 250"), cenas=[
 ("", "R$ 10 por dia=Dez reais por dia / ou R$ 250 por mês:=ou duzentos e cinquenta por mês: / quem guarda mais / em um ano?",
  C(ROXO, [P1(-1, "festa")], B(-1, "riso", "festa"), I("cartaz", 0, 290, 640, "esq", t="R$ 10", sub="por dia", s=92, c="rosa"), I("cartaz", 1, 780, 640, "dir", t="R$ 250", sub="por mês", s=92))),
 ("porco", "Eu vou de dez / por dia. / É o preço / de um salgado!",
  C(LARA, [P(-1, "aponta", x=400, k=1.2)], I("cartaz", -1, 540, 540, "cai", t="R$ 10 por dia", s=88, c="rosa"), I("lanche", 2, 840, 1380, "cai", k=1.1))),
 ("boleto", "Que fraquinho! / Eu guardo 250.=Eu guardo duzentos e cinquenta. / Já ganhei!",
  C(AZUL, [P1(-1, "cintura", "bravo", k=.8)], B(-1, "riso", "cintura", k=1.2, hs=[[2, "riso", "festa"]], x=760), I("cartaz", 1, 540, 540, "cai", t="R$ 250 por mês", s=84))),
 ("", "Escolheu o seu? / O Boleto guardou / 12 vezes 250:=doze vezes duzentos e cinquenta: / R$ 3.000.=três mil reais.",
  C(MENTA, [P1(-1, "pensa", "pensando")], B(-1, "riso", "cintura"), I("comentario", 0, 540, 520, t="Eu escolho...", ate=1), I("cartaz", 2, 540, 480, t="12 x R$ 250", s=80), I("eti", 3, 540, 720, "carimbo", v="R$ 3.000", c="azul", k=1.15))),
 ("", "O porquinho guardou / 365 vezes 10:=trezentas e sessenta e cinco vezes dez: / R$ 3.650!=três mil seiscentos e cinquenta reais!",
  C(("fogos",), [P1(-1, "aponta"), P(2, "festa")], B(-1, "folgado", "cintura", hs=[[2, "susto", "treme"]]), I("cartaz", 1, 540, 480, t="365 x R$ 10", s=80), I("eti", 2, 540, 720, "carimbo", v="R$ 3.650", c="verde", k=1.25))),
 ("boleto", "O quê? / Eu perdi / para um salgado?",
  C(VERM, [P1(-1, "festa", k=.85)], B(-1, "susto", "treme", k=1.2, x=760), I("lanche", 2, 540, 800, "cai", k=1.1))),
 ("", "Ganhou por R$ 650.=Ganhou por seiscentos e cinquenta reais. / Pouquinho todo dia / também conta.",
  C(ROXO, [P(-1, "festa", x=540, k=1.15)], I("eti", 0, 540, 560, "carimbo", nome="Diferença", v="R$ 650", c="verde", k=1.15), I("taca", 1, 860, 1380, "cai", k=1), I("confete", 0, 540, 800, "fixo"))),
 ("boleto", "Quero revanche! / Comenta / quem você escolheu. / Me segue!",
  C(VERDE, [P1(-1, "festa")], B(-1, "bravo", "aponta"), I("comentario", 1, 540, 790, t="Porquinho!"), I("seguir", 3, 540, 540))),
 ]),
}
T = dict(img="painel.png", iw=1517, ih=949)
H["planner1"] = dict(selo="POR DENTRO DO PLANNER", capa=capa2("CADÊ MEU", "*DINHEIRO?", fundo="azul", humor="bravo", pose="aponta", h="susto", t="R$ ???"), cenas=[
 ("porco", "Cadê o meu dinheiro? / Foi você, / Boleto!",
  C(VERM, [P1(-1, "aponta", "bravo", k=1.1)], B(-1, "susto", "treme", fala=False))),
 ("boleto", "Dessa vez, / não fui eu. / Abre a planilha!",
  C(ROXO, [P1(-1, "pensa", "pensando")], B(-1, "folgado", "cintura", hs=[[2, "riso", "aponta"]]), I("notebook", 2, 540, 830, "cai", k=.68, img="painel.png"))),
 ("", "Este é o Planner. / Aqui entraram / R$ 3.550=três mil quinhentos e cinquenta reais / e sobraram R$ 372.=e sobraram trezentos e setenta e dois.",
  C(AZUL, [P1(-1, "aponta", x=230, k=.62)], I("tela", -1, 540, 745, "fixo", v=[[-1, 0, 0, 1130], [1, 0, 150, 560], [3, 560, 150, 560]], m=[[2, 26, 224, 340, 92], [3, 764, 224, 340, 92]], **T))),
 ("", "Agora, os gastos. / O delivery tinha limite / de R$ 150.=de cento e cinquenta reais. / Foram R$ 199!=Foram cento e noventa e nove!",
  C(LARA, [P(-1, "treme", "susto", x=850, k=.62)], I("tela", -1, 540, 745, "fixo", v=[[-1, 0, 321, 760], [1, 0, 486, 560], [3, 205, 486, 560]], m=[[1, 18, 717, 372, 32], [3, 400, 717, 358, 32]], **T))),
 ("porco", "Foi o lanche! / Eu culpei o Boleto / à toa.",
  C(MENTA, [P1(-1, "treme", "susto")], I("lanche", -1, 760, 1375, "cai", k=1.5), I("eti", 0, 540, 620, "carimbo", nome="Passou", v="+ R$ 49", k=1.05))),
 ("", "E esta parte mostra / quanto ainda dá / para gastar por dia.",
  C(AZUL, [P1(-1, "aponta", x=230, k=.62)], I("tela", -1, 540, 745, "fixo", v=[[-1, 760, 150, 757], [0, 1050, 160, 467]], m=[[1, 1134, 226, 352, 116]], **T))),
 ("boleto", "Aceito desculpas. / Em dinheiro!",
  C(ROXO, [P1(-1, "cintura", "cansado")], B(-1, "riso", "pede", k=1.15))),
 ("", "Quer a planilha? / Está no meu Instagram. / Manda PLANNER lá.",
  C(VERDE, [P1(-1, "festa")], B(-1, "riso", "tchau"), I("cartaz", 1, 540, 560, "cai", t="@porquinhonoazul", s=66), I("comentario", 2, 540, 800, t="PLANNER"))),
 ])
H["boleto5"] = dict(selo="PORQUINHO X BOLETO · EP. 5", capa=capa2("ANO NOVO,", "*BOLETO NOVO!", fundo="roxo", t="2027"), cenas=[
 ("boleto", "Feliz ano novo! / Adivinha / quem chegou primeiro!",
  C(("fogos",), [P1(-1, "festa"), P(1, "treme", "susto")], B(-1, "riso", "festa", t="2027"))),
 ("porco", "Eu comi doze uvas / pedindo / para você sumir!",
  C(VERM, [P1(-1, "aponta", "bravo", k=1.05)], B(-1, "folgado", "cintura"), I("cartaz", 0, 540, 560, "cai", t="12 uvas", s=92, c="#B9E59A", r=-3))),
 ("boleto", "Eu também comi. / E pedi / para ficar!",
  C(ROXO, [P1(-1, "cintura", "cansado")], B(-1, "riso", "cintura", k=1.2, x=770, hs=[[2, "riso", "festa"]]))),
 ("", "Pedido não paga conta. / Anota três coisas: / quem vem, / que dia / e quanto custa.",
  C(MENTA, [P1(-1, "pensa", "pensando"), P(1, "aponta")], I("prancheta", 1, 640, 720, "cai", t="Meu mês", l=[["Quem vem", "", "ok"], ["Que dia", "", "ok"], ["Quanto custa", "", "ok"]], em=[2, 3, 4], w=640, s=54))),
 ("", "Neste exemplo: / luz, dia 8.=luz, dia oito. / Internet, dia 10.=Internet, dia dez. / Cartão, dia 15.=Cartão, dia quinze.",
  C(AZUL, [P1(-1, "aponta")], I("prancheta", -1, 620, 680, "cai", t="Janeiro (exemplo)", l=[["Luz, dia 8", "R$ 120"], ["Internet, dia 10", "R$ 100"], ["Cartão, dia 15", "R$ 480"]], em=[1, 2, 3], w=780, s=52))),
 ("porco", "R$ 700!=Setecentos reais! / Agora eu sei / quem vem me visitar!",
  C(LARA, [P(-1, "festa", x=540, k=1.2)], I("eti", 0, 540, 560, "carimbo", nome="Total", v="R$ 700", c="verde", k=1.2))),
 ("boleto", "Sem susto não tem graça! / Eu me vingo / no Carnaval. / Me segue!",
  C(VERDE, [P1(-1, "festa")], B(-1, "bravo", "aponta"), I("cartaz", 1, 540, 770, t="Quem, quando, quanto", s=62, c="amarelo", r=-3), I("seguir", 3, 540, 540))),
 ])
# ---------- versão 3 (28/12): sem cartaz de capa. A história começa no quadro 0 e o título fica preso no alto até `ate` segundos.
# `seco`: a cena continua na mesma sala, então troca em corte seco. O pedido para seguir é uma placa muda, por volta de 8 a 10 s.
def S(*a): return {**C(*a), "seco": True}
SEGUE = lambda em=0, ate=None, t="Tem boleto novo toda semana": [I("seguir", em, 540, 330, k=.8, ate=ate), I("cartaz", em, 540, 465, ate=ate, t=t, s=44, c="amarelo")]
H["boleto6"] = dict(titulo=["LIMITE DE R$ 5 MIL", "*É AUMENTO?"], ate=4, cenas=[
 ("boleto", "Porquinho, / seu limite vai subir / para R$ 5.000!=para cinco mil reais! / Aceita?",
  C(SALA, [P1(-1, "festa", "susto", k=1.12)], B(-1, "riso", "pede", k=1.22, x=800), I("presente", -1, 535, 1385, "fixo", k=1.05), I("eti", 2, 540, 695, "carimbo", nome="Limite (exemplo)", v="R$ 5.000", c="azul", k=.95))),
 ("porco", "Aceito! / Ganhei aumento!",
  S(SALA, [P1(-1, "festa", k=1.12)], B(-1, "riso", "boca", k=1.22, x=800), I("confete", 0, 400, 900, "fixo"))),
 ("", "Comprou sofá, / televisão / e até uma coroa.",
  S(SALA, [P(-1, "festa", x=540, k=.9)], I("sofa", 0, 250, 1290, "cai", k=1.05, atras=True), I("televisao", 1, 840, 1290, "cai", k=1.05, atras=True), I("coroa", 2, 540, 985, "cai", k=1.1))),
 ("boleto", "Que elegante! / Olha a fatura.",
  S(SALA, [P1(-1, "neutro", k=1.12), P(1, "treme", "susto")], I("coroa", -1, 275, 935, "fixo", k=1.15), B(-1, "riso", "cintura", k=1.22, x=800, hs=[[1, "riso", "pede"]]), I("eti", 1, 540, 640, "carimbo", nome="Fatura (exemplo)", v="R$ 5.000", k=1.1))),
 ("porco", "Fatura? / Não era presente?",
  S(SALA, [P1(-1, "treme", "susto", k=1.12)], B(-1, "folgado", "cintura", k=1.22, x=800), I("coroa", -1, 275, 935, "fixo", k=1.15), I("eti", -1, 735, 675, "fixo", nome="Fatura (exemplo)", v="R$ 5.000", k=.9), *SEGUE())),
 ("", "Limite não é salário. / É dinheiro emprestado, / e dá para recusar.",
  C(MENTA, [P1(-1, "pensa", "pensando"), P(2, "aponta")], I("cartaz", 0, 540, 400, "cai", t="Salário: R$ 2.500", sub="exemplo", s=72, c="verde", ct="branco"), I("cartaz", 1, 540, 630, "cai", t="Fatura: R$ 5.000", s=72, c="vermelho", ct="branco"), I("celular", 2, 760, 1100, "sobe", k=.78, t="Novo limite", l=[["Subir para"], ["R$ 5.000?"]], em=[-1, -1], b="Recusar", b2="Recusado"))),
 ("boleto", "Mês que vem eu volto. / Com toda a calma.",
  C(SALA, [P1(-1, "cintura", "bravo")], B(-1, "folgado", "cintura", hs=[[1, "riso", "tchau"]], acc="mala"), I("calendario", 0, 540, 560, "cai", m="DIA", d="5", sub="de novo", sd=120, k=.95))),
 ])
H["planner2"] = dict(titulo=["R$ 372 PARA O MÊS", "*SUMIU NO DIA 1!"], ate=4, cenas=[
 ("boleto", "Porquinho, / você gastou tudo / no dia primeiro?",
  C(SALA, [P1(-1, "festa", "susto", k=1.12)], B(-1, "susto", "cintura", k=1.22, x=800), I("calendario", -1, 540, 770, "fixo", m="JANEIRO", d="1", k=.8))),
 ("porco", "Sobraram R$ 372!=Sobraram trezentos e setenta e dois reais! / Eu comemorei!",
  S(SALA, [P1(-1, "festa", k=1.12)], B(-1, "folgado", "cintura", k=1.22, x=800), I("eti", 0, 540, 685, "carimbo", nome="Sobrou (exemplo)", v="R$ 372", c="verde", k=1), I("confete", 1, 400, 900, "fixo"))),
 ("", "Pediu lanche, / comprou presente / e pagou para a rua toda.",
  S(SALA, [P(-1, "festa", x=540, k=.9)], I("lanche", 0, 215, 1385, "cai", k=1.15), I("presente", 1, 865, 1385, "cai", k=1.15), I("sacola", 2, 215, 1120, "cai", t="FESTA", k=.85), I("sacola", 2.2, 865, 1090, "cai", t="FESTA", c="azul", k=.85))),
 ("boleto", "Que festa linda! / E amanhã, / o que você vai comer?",
  S(SALA, [P1(-1, "festa", k=1.12), P(1, "treme", "susto")], B(-1, "riso", "cintura", k=1.22, x=800, hs=[[1, "riso", "pede"]]), I("eti", 1, 540, 695, "carimbo", nome="Restou", v="R$ 0", k=1.05), *SEGUE())),
 ("porco", "Amanhã? / O mês / não acabou?",
  S(SALA, [P1(-1, "treme", "susto", k=1.12)], B(-1, "riso", "boca", k=1.22, x=800), I("calendario", 1, 540, 745, "cai", m="JANEIRO", d="2", k=.72))),
 ("", "Faltavam trinta dias. / O planner pega / o que sobrou / e mostra quanto dá / para gastar por dia: / R$ 12.=doze reais.",
  C(AZUL, [P1(-1, "pensa", "pensando", x=230, k=.62), P(5, "aponta")], I("tela", -1, 540, 745, "fixo", v=[[-1, 0, 150, 1130], [1, 740, 150, 777], [3, 1050, 160, 467]], m=[[2, 764, 224, 355, 118], [4, 1134, 224, 355, 118]], **T))),
 ("boleto", "Doze por dia? / Então ele chega / ao fim do mês. / Eu espero. / Com toda a calma.",
  C(SALA, [P1(-1, "festa", k=1.05)], B(-1, "susto", "cintura", k=1.15, x=800, hs=[[1, "bravo", "cintura"], [3, "folgado", "tchau"]]), I("cartaz", 0, 540, 560, "cai", t="R$ 372 ÷ 31 dias", sub="exemplo", s=76, c="amarelo", r=-3))),
 ])
TITULOS = {k: {"l": v["titulo"], "ate": v["ate"]} for k, v in H.items() if "titulo" in v}
for k, v in H.items():
    SEMANA[k] = "\n".join(t for _, t, _ in v["cenas"]); BOARDS[k] = []
    if "selo" in v: SELOS[k] = v["selo"]
    if "capa" in v: CAPAS[k] = v["capa"]
    for quem, _, b in v["cenas"]:
        if quem: b["voz"] = quem
        BOARDS[k].append(b)
