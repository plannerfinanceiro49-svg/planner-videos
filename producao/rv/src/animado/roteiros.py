"""Vídeos animados: cada cena traz os trechos da legenda como (texto na tela, texto falado)."""
ANIMADOS = {
 "janeiro": [
  ("gancho", None, [("R$ 3.200.", "três mil e duzentos reais"), ("Essa conta", "essa conta"), ("chega em janeiro", "chega em janeiro"), ("e quase ninguém", "e quase ninguém"), ("separou.", "separou")]),
  ("ipva", 2000, [("Olha este exemplo.", "olha este exemplo"), ("O IPVA de um carro", "o ipva de um carro"), ("de R$ 50 mil", "de cinquenta mil reais"), ("em São Paulo:", "em são paulo"), ("R$ 2.000.", "dois mil reais")]),
  ("material", 2600, [("Material escolar:", "material escolar"), ("R$ 600.", "seiscentos reais")]),
  ("matricula", 3050, [("Matrícula:", "matrícula"), ("R$ 450.", "quatrocentos e cinquenta reais")]),
  ("iptu", 3200, [("Primeira parcela", "primeira parcela"), ("do IPTU:", "do iptu"), ("R$ 150.", "cento e cinquenta reais")]),
  ("total", 3200, [("Total:", "total"), ("R$ 3.200,", "três mil e duzentos reais"), ("fora o aluguel", "fora o aluguel"), ("e o mercado.", "e o mercado")]),
  ("planilha", None, [("Lança cada conta", "lança cada conta"), ("na planilha,", "na planilha"), ("ou até em um papel,", "ou até em um papel"), ("antes de ela chegar.", "antes de ela chegar")]),
  ("escolha", None, [("Hoje, às 19h,", "hoje às dezenove horas"), ("eu mostro", "eu mostro"), ("a maior delas:", "a maior delas"), ("o IPVA.", "o ipva"), ("Pagar à vista", "pagar à vista"), ("ou parcelado?", "ou parcelado")]),
  ("seguir", None, [("Me segue", "me segue"), ("para não perder", "para não perder"), ("a parte 2.", "a parte dois")]),
 ],
}

# pausa extra (segundos) depois de uma cena, para a piada respirar
PAUSAS = {"janeiro": {"total": 0.7}}
