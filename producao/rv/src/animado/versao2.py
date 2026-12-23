"""Versão 2 dos vídeos animados: capa no primeiro quadro, roteiro mais curto e piada do porquinho (voz própria).
Importar este arquivo troca SEMANA e BOARDS pelos roteiros novos. Em `cenas`, um número reaproveita a cena original (fala e desenho);
piada(...) é uma fala do porquinho. `capa`: linhas do título (a que começa com * sai em amarelo)."""
from semana import SEMANA
from storyboards import BOARDS, C, I, P, ROXO, AZUL, VERM, LARA, VERDE

def piada(fala, fundo, *itens, humor="feliz", pose="aponta", x=540, k=1.45):
    b = C(fundo, [P(-1, pose, humor, x=x, y=1400, k=k)], *itens); b["voz"] = "porco"
    return fala, b
def capa(*linhas, fundo="roxo", humor="susto", pose="cima", itens=(), x=540, k=1.7):
    return {"l": list(linhas), "fundo": fundo, "humor": humor, "pose": pose, "itens": list(itens), "x": x, "k": k}
SALA = ("sala",); MENTA = ("sala", "#DDF3E8", "#CDEBDD"); FOGOS = ("fogos",); NOITE = ("noite",)
def obj(e, x=850, y=1500, k=1.2, **p): return I(e, -1, x, y, "fixo", k=k, **p)
LADO = dict(x=390, k=1.55, pose="lado")

V2 = {
"ceia": dict(capa=capa("CEIA PRA 10", "*COM R$ 250?", fundo="vermelho", itens=[obj("sacola", t="CEIA", s=64, k=1.35)], **LADO), cenas=[0, 1, 2,
  piada("Só não me coloca / no cardápio,=no cardápio, / por favor!", VERM, I("prancheta", -1, 540, 560, "cai", t="Cardápio", l=[["Arroz", "", "ok"], ["Farofa", "", "ok"], ["Porquinho", "", "x"]], em=[-1, -1, 0], w=600, s=50), humor="susto", pose="treme"), 3, 4, 6, 7]),
"presentes": dict(capa=capa("8 PRESENTES:", "*R$ 400?!", fundo="azul", itens=[obj("sacola", t="R$ 50", s=62, k=1.35)], **LADO), cenas=[0, 1,
  piada("Oito presentes? / Vou dar um abraço / em cada um!", ROXO, I("cartaz", -1, 540, 560, "cai", t="Vale 1 abraço", s=92, c="amarelo", r=-4), pose="festa"), 3, 4, 6, 7]),
"parcela10": dict(capa=capa("PAGANDO", "O NATAL", "*ATÉ OUTUBRO?", fundo="vermelho", itens=[obj("cartao", y=1230, k=1, r=8)], **LADO), cenas=[0, 1,
  piada("Trinta reais? / Quase de graça! / Passa dez!", LARA, *[I("sacola", -1 if i == 0 else .15 * i, 180 + i * 240, 720, "cai", t="R$ 30", s=62, k=.8, c=c) for i, c in enumerate(["vermelho", "verde", "azul", "#7A4FC4"])], pose="festa"), 3, 4, 5, 7]),
"familia": dict(capa=capa("NATAL 2027", "*JÁ PAGO?", fundo="verde", humor="feliz", itens=[obj("pote", y=1560, n=.9, t="NATAL", k=1.25)], **LADO), cenas=[0, 1, 2, 3,
  piada("Dessa vez, / o tio do pavê / também paga!", ROXO, I("balao", -1, 540, 600, "cai", t="É pavê ou pacumê?", s=68)), 5, 7]),
"ganhou": dict(capa=capa("GANHOU R$ 100?", "*NÃO GASTA AINDA", fundo="roxo", pose="treme"), cenas=[0,
  piada("Cem reais? / Estou rico! / Adeus, trabalho!", ("praia",), *[I("moeda", -1, 180 + i * 180, 560 + (i % 2) * 130, "cai", k=1.2) for i in range(5)], pose="festa", humor="relax"), 2, 3, 4, 5, 8]),
"troca": dict(capa=capa("PRESENTE", "ERRADO?", "*OLHA O PRAZO", fundo="azul", itens=[obj("sacola", t="OPS!", s=70, k=1.35)], **LADO), cenas=[0, 1,
  piada("Ganhei meia de novo. / Dá para trocar / a minha tia?", SALA, I("sacola", -1, 540, 800, "cai", t="MEIAS", s=62, k=1.35), humor="cansado", pose="segura"), 3, 4, 5, 7]),
"ano": dict(capa=capa("VOCÊ FECHOU", "2026", "*NO AZUL?", fundo="azul", humor="pensando", pose="pensa"), cenas=[0, 1, 2, 3,
  piada("Eu fechei no vermelho, / no rosa / e no roxo!", ROXO, I("cartaz", 0, 270, 520, "cai", t="Vermelho", s=62, c="vermelho", ct="branco"), I("cartaz", 1, 760, 520, "cai", t="Rosa", s=62, c="rosa"), I("cartaz", 2, 540, 710, "cai", t="Roxo", s=62, c="#7A4FC4", ct="branco"), humor="cansado", pose="cintura"), 4, 7]),

"desafio1": dict(capa=capa("SÓ R$ 50", "*EM JANEIRO?", fundo="roxo", humor="feliz", itens=[obj("pilha", y=1540, n=9, k=1.2)], **LADO), cenas=[0, 1,
  piada("Cinco reais? / Isso eu acho / no sofá!", SALA, I("moeda", -1, 300, 620, "cai", k=1.6), I("moeda", 1, 540, 540, "cai", k=1.6), I("moeda", 2, 780, 620, "cai", k=1.6), pose="festa"), 3, 5, 6]),
"ipva2": dict(capa=capa("IPVA:", "*À VISTA OU", "*PARCELADO?", fundo="azul", humor="pensando", pose="pensa"), cenas=[0, 1, 2,
  piada("E se eu vender o carro / e for a pé?", ("rua",), I("carro", -1, 540, 700, "fixo", k=.8), I("cartaz", 0, 540, 420, "cai", t="VENDE-SE", s=88, c="amarelo", r=-4), humor="pensando", pose="pensa"), 3, 4, 6, 7]),
"desafio2": dict(capa=capa("SALÁRIO CAI", "*1X POR MÊS?", fundo="verde", humor="cansado", pose="cintura"), cenas=[0, 1,
  piada("Meu salário cai / e já sai correndo!", ("rua",), *[I("moeda", -1 if i == 0 else i * .12, 200 + i * 170, 560 + (i % 2) * 140, "esq", k=1.3) for i in range(5)], humor="susto", pose="treme"), 2, 3, 5, 6]),
"teto": dict(capa=capa("DEVE R$ 1.000", "NO CARTÃO?", "*TEM LIMITE", fundo="vermelho", pose="treme"), cenas=[0, 1,
  piada("446?=Quatrocentos e quarenta e seis? / Parece número / de ônibus!", ("rua",), I("cartaz", -1, 540, 600, "cai", t="LINHA 446", sub="juros ao ano", s=110, c="amarelo", r=-3), humor="susto", pose="treme"), 2, 4, 6, 7]),
"perguntas": dict(capa=capa("VAI PARCELAR", "A FATURA?", "*PERGUNTA ISSO", fundo="azul", humor="bravo", pose="aponta"), cenas=[0, 1, 2, 3,
  piada("Eu só olhava a parcela. / Agora, no meu pote, / só tem vento!", ROXO, I("pote", 1, 540, 830, "cai", n=.03, t="VAZIO", k=1), humor="cansado", pose="cintura"), 4, 5, 7]),
"desafio3": dict(capa=capa("R$ 1.010", "*EM DEZEMBRO?!", fundo="vermelho", pose="treme"), cenas=[0, 1,
  piada("Em dezembro, / eu só tenho dinheiro / para a farofa!", FOGOS, I("sacola", 2, 540, 780, "cai", t="FAROFA", s=60, k=1.2), humor="cansado", pose="cintura"), 3, 4, 5, 8]),
"quinze": dict(capa=capa("R$ 15 POR DIA", "*= R$ 5.475", fundo="laranja", itens=[obj("lanche", y=1540, k=1.35)], **LADO), cenas=[0, 1,
  piada("Mas o lanche / estava com desconto!", LARA, I("lanche", -1, 540, 780, "cai", k=1.5), I("cartaz", 1, 540, 420, "carimbo", t="- R$ 1", s=100, c="amarelo", r=-5), pose="segura"), 3, 5, 6, 7]),
"assinaturas": dict(capa=capa("4 ASSINATURAS:", "*R$ 1.680", "*POR ANO", fundo="roxo", pose="treme"), cenas=[0,
  piada("Pago a academia / faz dois anos. / Nunca vi a porta!", AZUL, I("tv", -1, 540, 600, "cai", t="Academia", v="2 anos", c="verde", k=1.5, s=48), humor="relax", pose="cintura"), 3, 4, 5, 6, 8]),
"desafio4": dict(capa=capa("ONDE GUARDAR", "*R$ 6.890?", fundo="verde", humor="pensando", pose="pensa"), cenas=[0,
  piada("Eu guardo na barriga. / É seguro, / mas não rende nada!", MENTA, I("moeda", -1, 540, 640, "cai", k=1.8), I("cartaz", 2, 540, 440, "carimbo", t="Rende 0%", s=88, c="vermelho", ct="branco"), pose="cintura"), 2, 3, 4, 5, 7]),
"meta1": dict(capa=capa("GUARDAR", "DINHEIRO", "*NÃO É META!", fundo="vermelho", humor="bravo", pose="aponta"), cenas=[
  ("Guardar dinheiro / não é meta, / é desejo.", C(FOGOS, [P(-1, "aponta", x=300), P(1, "treme", "susto"), P(2, "pensa", "pensando")], I("cartaz", -1, 600, 560, "cai", t="Guardar dinheiro", s=72), I("xis", 1, 600, 560, "carimbo", k=.9), I("nuvem", 2, 690, 860, t="Desejo", s=84))),
  piada("Minha meta era / acordar cedo. / Já é meio-dia!", AZUL, I("relogio", -1, 540, 580, "cai", h=12, t="12h", k=1.05), humor="cansado", pose="cintura"), 2, 4, 5, 6, 7]),
"meta2": dict(capa=capa("R$ 3.000 =", "*R$ 58", "*POR SEMANA", fundo="verde", humor="feliz", pose="festa"), cenas=[0, 2, 3,
  piada("Cinquenta e oito? / Até eu / consigo começar!", ROXO, I("pote", 1, 540, 820, "cai", n=.3, t="R$ 58", k=1), pose="cintura"), 5, 6, 7]),
"desafio5": dict(capa=capa("PARA TUDO!", "*R$ 5 AGORA", fundo="roxo", pose="apontaE"), cenas=[0, 1, 2,
  piada("Já transferi! / Doeu menos / que vacina.", MENTA, I("check", 0, 540, 600, "carimbo", k=1.5), pose="festa"), 5, 6, 7]),
"janeiro3": dict(capa=capa("SEU JANEIRO", "*FECHA NO AZUL?", fundo="azul", humor="pensando", pose="pensa"), cenas=[0, 1, 2, 3,
  piada("Setecentos e cinquenta livres? / Churrasco!", FOGOS, *[I("moeda", -1, 200 + i * 170, 520 + (i % 2) * 130, "cai", k=1.2) for i in range(5)], pose="festa"), 4, 6, 7]),
"limite": dict(capa=capa("SÓ R$ 24", "*POR DIA?", fundo="vermelho", pose="treme"), cenas=[0, 1,
  piada("Vinte e quatro reais? / Meu lanche custa / mais que isso!", LARA, I("lanche", -1, 540, 790, "cai", k=1.5), humor="susto", pose="segura"), 3, 4, 7]),
"desafio6": dict(capa=capa("ATRASOU?", "*SÃO SÓ R$ 35", fundo="laranja", humor="cansado", pose="cintura"), cenas=[0,
  piada("Semana três? / Eu estava na praia!", ("praia",), I("calendario", -1, 540, 600, "cai", m="SEMANA", d="3", k=1.15), humor="relax", pose="cintura"), 2, 3, 4, 6, 7]),
"reserva1": dict(capa=capa("COMEÇA COM", "*R$ 500", fundo="verde", humor="feliz", itens=[obj("pote", y=1560, n=.7, t="R$ 500", k=1.25)], **LADO), cenas=[0, 1,
  piada("Seis meses? / Eu não guardo / nem seis minutos!", ROXO, I("relogio", -1, 540, 580, "cai", h=0, m=6, t="6 min", k=1.05), humor="susto", pose="treme"), 2, 3, 5, 7]),
"reserva2": dict(capa=capa("30 SEMANAS =", "*1 MÊS PAGO", fundo="azul", humor="feliz", pose="festa"), cenas=[0, 1,
  piada("O meu básico é queijo, / goiabada / e mais queijo!", SALA, I("cartaz", 0, 300, 520, "cai", t="Queijo", s=74, c="amarelo"), I("cartaz", 1, 740, 520, "cai", t="Goiabada", s=66, c="vermelho", ct="branco"), I("cartaz", 2, 540, 710, "cai", t="+ Queijo", s=74, c="amarelo"), pose="cintura"), 2, 3, 5, 7]),
"desafio7": dict(capa=capa("SÓ R$ 1.755", "*EM JUNHO?!", fundo="vermelho", pose="treme"), cenas=[0,
  piada("Metade do ano / e só isso? / Fui roubado!", VERM, I("pote", -1, 540, 820, "cai", n=.25, t="25%", k=1), humor="bravo", pose="cintura"), 1, 2, 4, 6, 7]),
"minimo1": dict(capa=capa("SALÁRIO", "MÍNIMO:", "*+ R$ 122", fundo="verde", humor="feliz", pose="festa"), cenas=[0, 1,
  piada("Vou comprar um carro! / De brinquedo.", ("rua",), I("carro", -1, 540, 760, "dir", k=.75), I("cartaz", 1, 540, 440, "carimbo", t="R$ 122", s=90, c="amarelo", r=-4), pose="festa"), 2, 3, 4, 7]),
"minimo2": dict(capa=capa("R$ 122 SOMEM", "*NO MERCADO", fundo="laranja", itens=[obj("carrinho", y=1560, k=1.1)], **LADO), cenas=[0,
  piada("Eu só entrei / para comprar pão!", ("mercado",), I("carrinho", -1, 540, 820, "dir", k=1.1), humor="susto", pose="treme"), 1, 2, 3, 4, 7]),
}
# capas dos vídeos que já estavam prontos (só a abertura é trocada, por capa_em.sh)
SOLTAS = {
"janeiro": capa("JANEIRO CUSTA", "*R$ 3.200?!", fundo="vermelho", pose="treme"),
"decimo": capa("CAIU O 13º?", "*NÃO GASTA AINDA", fundo="roxo", pose="treme"),
"natal": capa("NATAL NO", "CARTÃO?", "*ESPERA!", fundo="vermelho", itens=[obj("cartao", y=1230, k=1, r=8)], **LADO),
"desafio": capa("DE R$ 5", "*A R$ 6.890", fundo="verde", humor="feliz", itens=[obj("pilha", y=1540, n=9, k=1.2)], **LADO),
}
CAPAS = {**SOLTAS, **{k: v["capa"] for k, v in V2.items()}}
for k, v in V2.items():
    linhas, boards = SEMANA[k].strip().splitlines(), BOARDS[k]
    novas = [(linhas[c], boards[c]) if isinstance(c, int) else c for c in v["cenas"]]
    SEMANA[k] = "\n".join(l for l, _ in novas); BOARDS[k] = [b for _, b in novas]
import historias  # episódios do porquinho contra o boleto (registra falas, desenhos, selos e capas)
