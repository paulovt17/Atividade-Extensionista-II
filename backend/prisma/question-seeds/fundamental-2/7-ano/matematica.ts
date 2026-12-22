
export const questions = [
  {
    id: "f2-7-mat-q001",
    unit: "NUMEROS",
    statement: "Uma escola recebeu 240 livros novos. Desse total, 3/5 foram destinados à biblioteca e o restante foi distribuído entre as salas de aula. Quantos livros foram destinados à biblioteca?",
    explanation: "Para calcular 3/5 de 240, dividimos 240 por 5 e multiplicamos o resultado por 3: 240 ÷ 5 = 48 e 48 × 3 = 144 livros.",
    difficulty: "EASY",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-7-mat-q001-a1", text: "120 livros", isCorrect: false },
      { id: "f2-7-mat-q001-a2", text: "132 livros", isCorrect: false },
      { id: "f2-7-mat-q001-a3", text: "144 livros", isCorrect: true },
      { id: "f2-7-mat-q001-a4", text: "160 livros", isCorrect: false },
      { id: "f2-7-mat-q001-a5", text: "180 livros", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q002",
    unit: "NUMEROS",
    statement: "Em uma cidade, a temperatura era de −3 °C pela manhã. Durante a tarde, aumentou 8 °C. Qual passou a ser a temperatura?",
    explanation: "Começamos em −3 °C e somamos o aumento de 8 °C: −3 + 8 = 5. Portanto, a temperatura passou a ser 5 °C.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-7-mat-q002-a1", text: "−11 °C", isCorrect: false },
      { id: "f2-7-mat-q002-a2", text: "−5 °C", isCorrect: false },
      { id: "f2-7-mat-q002-a3", text: "3 °C", isCorrect: false },
      { id: "f2-7-mat-q002-a4", text: "5 °C", isCorrect: true },
      { id: "f2-7-mat-q002-a5", text: "11 °C", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q003",
    unit: "NUMEROS",
    statement: "Uma loja anunciou um desconto de 20% em uma mochila que custava R$ 150,00. Qual é o preço da mochila após o desconto?",
    explanation: "Calculamos 20% de 150: 0,20 × 150 = 30. O desconto é de R$ 30,00. Subtraindo do preço original: 150 − 30 = R$ 120,00.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-7-mat-q003-a1", text: "R$ 100,00", isCorrect: false },
      { id: "f2-7-mat-q003-a2", text: "R$ 110,00", isCorrect: false },
      { id: "f2-7-mat-q003-a3", text: "R$ 115,00", isCorrect: false },
      { id: "f2-7-mat-q003-a4", text: "R$ 120,00", isCorrect: true },
      { id: "f2-7-mat-q003-a5", text: "R$ 130,00", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q004",
    unit: "NUMEROS",
    statement: "Uma receita utiliza 0,75 litro de leite. Qual fração representa essa quantidade na forma irredutível?",
    explanation: "O número decimal 0,75 equivale a 75/100. Simplificando numerador e denominador por 25, obtemos 3/4.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-7-mat-q004-a1", text: "1/2", isCorrect: false },
      { id: "f2-7-mat-q004-a2", text: "2/3", isCorrect: false },
      { id: "f2-7-mat-q004-a3", text: "3/4", isCorrect: true },
      { id: "f2-7-mat-q004-a4", text: "4/5", isCorrect: false },
      { id: "f2-7-mat-q004-a5", text: "7/10", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q005",
    unit: "NUMEROS",
    statement: "Uma pessoa tinha R$ 80,00 e gastou 35% desse valor. Quanto dinheiro restou?",
    explanation: "Primeiro calculamos 35% de 80: 0,35 × 80 = 28. Depois subtraímos o gasto do valor inicial: 80 − 28 = R$ 52,00.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-7-mat-q005-a1", text: "R$ 28,00", isCorrect: false },
      { id: "f2-7-mat-q005-a2", text: "R$ 42,00", isCorrect: false },
      { id: "f2-7-mat-q005-a3", text: "R$ 48,00", isCorrect: false },
      { id: "f2-7-mat-q005-a4", text: "R$ 52,00", isCorrect: true },
      { id: "f2-7-mat-q005-a5", text: "R$ 55,00", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q006",
    unit: "ALGEBRA",
    statement: "Observe a sequência: 4, 9, 14, 19, 24, ... Qual é o próximo número?",
    explanation: "Cada termo é obtido adicionando 5 ao anterior. Portanto, depois de 24 vem 24 + 5 = 29.",
    difficulty: "EASY",
    timeLimitSeconds: 40,
    options: [
      { id: "f2-7-mat-q006-a1", text: "27", isCorrect: false },
      { id: "f2-7-mat-q006-a2", text: "28", isCorrect: false },
      { id: "f2-7-mat-q006-a3", text: "29", isCorrect: true },
      { id: "f2-7-mat-q006-a4", text: "30", isCorrect: false },
      { id: "f2-7-mat-q006-a5", text: "34", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q007",
    unit: "ALGEBRA",
    statement: "Uma caixa contém x lápis. Sabendo que 4 caixas iguais possuem, juntas, 52 lápis, quantos lápis há em cada caixa?",
    explanation: "Representamos a situação por 4x = 52. Dividindo os dois lados por 4, encontramos x = 13. Cada caixa contém 13 lápis.",
    difficulty: "EASY",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-7-mat-q007-a1", text: "11 lápis", isCorrect: false },
      { id: "f2-7-mat-q007-a2", text: "12 lápis", isCorrect: false },
      { id: "f2-7-mat-q007-a3", text: "13 lápis", isCorrect: true },
      { id: "f2-7-mat-q007-a4", text: "14 lápis", isCorrect: false },
      { id: "f2-7-mat-q007-a5", text: "15 lápis", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q008",
    unit: "ALGEBRA",
    statement: "O dobro de um número, aumentado em 7, é igual a 25. Qual é esse número?",
    explanation: "Chamando o número de x, temos 2x + 7 = 25. Subtraindo 7 dos dois lados: 2x = 18. Dividindo por 2: x = 9.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-7-mat-q008-a1", text: "7", isCorrect: false },
      { id: "f2-7-mat-q008-a2", text: "8", isCorrect: false },
      { id: "f2-7-mat-q008-a3", text: "9", isCorrect: true },
      { id: "f2-7-mat-q008-a4", text: "10", isCorrect: false },
      { id: "f2-7-mat-q008-a5", text: "11", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q009",
    unit: "GEOMETRIA",
    statement: "Um terreno retangular possui 12 metros de comprimento e 7 metros de largura. Qual é o seu perímetro?",
    explanation: "O perímetro de um retângulo é a soma dos quatro lados. Assim: 12 + 7 + 12 + 7 = 38 metros. Também podemos calcular 2 × (12 + 7) = 38 metros.",
    difficulty: "EASY",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-7-mat-q009-a1", text: "19 metros", isCorrect: false },
      { id: "f2-7-mat-q009-a2", text: "24 metros", isCorrect: false },
      { id: "f2-7-mat-q009-a3", text: "36 metros", isCorrect: false },
      { id: "f2-7-mat-q009-a4", text: "38 metros", isCorrect: true },
      { id: "f2-7-mat-q009-a5", text: "84 metros", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q010",
    unit: "GEOMETRIA",
    statement: "Um triângulo possui dois ângulos internos medindo 45° e 65°. Quanto mede o terceiro ângulo?",
    explanation: "A soma dos ângulos internos de qualquer triângulo é 180°. Então, 180° − 45° − 65° = 70°.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-7-mat-q010-a1", text: "60°", isCorrect: false },
      { id: "f2-7-mat-q010-a2", text: "65°", isCorrect: false },
      { id: "f2-7-mat-q010-a3", text: "70°", isCorrect: true },
      { id: "f2-7-mat-q010-a4", text: "75°", isCorrect: false },
      { id: "f2-7-mat-q010-a5", text: "80°", isCorrect: false }
    ]
  },

  {
    id: "f2-7-mat-q011",
    unit: "GEOMETRIA",
    statement: "Um paralelogramo possui base de 9 cm e altura de 5 cm. Qual é a sua área?",
    explanation: "A área do paralelogramo é calculada multiplicando a base pela altura: 9 × 5 = 45 cm².",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-7-mat-q011-a1", text: "14 cm²", isCorrect: false },
      { id: "f2-7-mat-q011-a2", text: "28 cm²", isCorrect: false },
      { id: "f2-7-mat-q011-a3", text: "40 cm²", isCorrect: false },
      { id: "f2-7-mat-q011-a4", text: "45 cm²", isCorrect: true },
      { id: "f2-7-mat-q011-a5", text: "90 cm²", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q012",
    unit: "GEOMETRIA",
    statement: "Qual é o nome do quadrilátero que possui exatamente um par de lados paralelos?",
    explanation: "O trapézio é um quadrilátero que possui um par de lados paralelos, chamados de bases.",
    difficulty: "EASY",
    timeLimitSeconds: 40,
    options: [
      { id: "f2-7-mat-q012-a1", text: "Quadrado", isCorrect: false },
      { id: "f2-7-mat-q012-a2", text: "Retângulo", isCorrect: false },
      { id: "f2-7-mat-q012-a3", text: "Losango", isCorrect: false },
      { id: "f2-7-mat-q012-a4", text: "Trapézio", isCorrect: true },
      { id: "f2-7-mat-q012-a5", text: "Paralelogramo", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q013",
    unit: "GEOMETRIA",
    statement: "Uma circunferência tem raio de 4 cm. Considerando π = 3, qual é o comprimento aproximado dessa circunferência?",
    explanation: "O comprimento da circunferência é calculado por C = 2 × π × r. Substituindo: C = 2 × 3 × 4 = 24 cm.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-7-mat-q013-a1", text: "12 cm", isCorrect: false },
      { id: "f2-7-mat-q013-a2", text: "18 cm", isCorrect: false },
      { id: "f2-7-mat-q013-a3", text: "24 cm", isCorrect: true },
      { id: "f2-7-mat-q013-a4", text: "36 cm", isCorrect: false },
      { id: "f2-7-mat-q013-a5", text: "48 cm", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q014",
    unit: "GEOMETRIA",
    statement: "Dois ângulos são suplementares. Se um deles mede 125°, quanto mede o outro?",
    explanation: "Ângulos suplementares somam 180°. Portanto, 180° − 125° = 55°.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-7-mat-q014-a1", text: "45°", isCorrect: false },
      { id: "f2-7-mat-q014-a2", text: "50°", isCorrect: false },
      { id: "f2-7-mat-q014-a3", text: "55°", isCorrect: true },
      { id: "f2-7-mat-q014-a4", text: "65°", isCorrect: false },
      { id: "f2-7-mat-q014-a5", text: "75°", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q015",
    unit: "GRANDEZAS_E_MEDIDAS",
    statement: "Uma torneira libera 12 litros de água por minuto. Mantendo esse ritmo, quantos litros serão liberados em 5 minutos?",
    explanation: "Multiplicamos a quantidade liberada em um minuto pelo tempo: 12 × 5 = 60 litros.",
    difficulty: "EASY",
    timeLimitSeconds: 40,
    options: [
      { id: "f2-7-mat-q015-a1", text: "17 litros", isCorrect: false },
      { id: "f2-7-mat-q015-a2", text: "50 litros", isCorrect: false },
      { id: "f2-7-mat-q015-a3", text: "55 litros", isCorrect: false },
      { id: "f2-7-mat-q015-a4", text: "60 litros", isCorrect: true },
      { id: "f2-7-mat-q015-a5", text: "72 litros", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q016",
    unit: "GRANDEZAS_E_MEDIDAS",
    statement: "Uma viagem começou às 8h35 e terminou às 11h20. Quanto tempo durou a viagem?",
    explanation: "Das 8h35 às 10h35 passaram 2 horas. Das 10h35 às 11h20 passaram 45 minutos. A duração total foi de 2 horas e 45 minutos.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-7-mat-q016-a1", text: "2 horas e 15 minutos", isCorrect: false },
      { id: "f2-7-mat-q016-a2", text: "2 horas e 35 minutos", isCorrect: false },
      { id: "f2-7-mat-q016-a3", text: "2 horas e 45 minutos", isCorrect: true },
      { id: "f2-7-mat-q016-a4", text: "3 horas e 15 minutos", isCorrect: false },
      { id: "f2-7-mat-q016-a5", text: "3 horas e 45 minutos", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q017",
    unit: "GRANDEZAS_E_MEDIDAS",
    statement: "Uma embalagem contém 2,5 kg de arroz. Quantos gramas de arroz há nessa embalagem?",
    explanation: "Como 1 kg equivale a 1.000 gramas, multiplicamos 2,5 por 1.000. O resultado é 2.500 gramas.",
    difficulty: "EASY",
    timeLimitSeconds: 40,
    options: [
      { id: "f2-7-mat-q017-a1", text: "250 g", isCorrect: false },
      { id: "f2-7-mat-q017-a2", text: "1.500 g", isCorrect: false },
      { id: "f2-7-mat-q017-a3", text: "2.000 g", isCorrect: false },
      { id: "f2-7-mat-q017-a4", text: "2.500 g", isCorrect: true },
      { id: "f2-7-mat-q017-a5", text: "25.000 g", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q018",
    unit: "ALGEBRA",
    statement: "Uma corrida de táxi cobra uma taxa fixa de R$ 6,00 mais R$ 3,00 por quilômetro percorrido. Qual será o preço de uma corrida de 8 quilômetros?",
    explanation: "O valor total é a taxa fixa somada ao preço por quilômetro: 6 + (3 × 8) = 6 + 24 = R$ 30,00.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-7-mat-q018-a1", text: "R$ 24,00", isCorrect: false },
      { id: "f2-7-mat-q018-a2", text: "R$ 27,00", isCorrect: false },
      { id: "f2-7-mat-q018-a3", text: "R$ 30,00", isCorrect: true },
      { id: "f2-7-mat-q018-a4", text: "R$ 32,00", isCorrect: false },
      { id: "f2-7-mat-q018-a5", text: "R$ 36,00", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q019",
    unit: "PROBABILIDADE_E_ESTATISTICA",
    statement: "Em uma turma, as notas de um estudante em quatro atividades foram 6, 8, 7 e 9. Qual foi a média aritmética dessas notas?",
    explanation: "Somamos as quatro notas: 6 + 8 + 7 + 9 = 30. Depois dividimos pelo número de atividades: 30 ÷ 4 = 7,5.",
    difficulty: "EASY",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-7-mat-q019-a1", text: "6,5", isCorrect: false },
      { id: "f2-7-mat-q019-a2", text: "7", isCorrect: false },
      { id: "f2-7-mat-q019-a3", text: "7,5", isCorrect: true },
      { id: "f2-7-mat-q019-a4", text: "8", isCorrect: false },
      { id: "f2-7-mat-q019-a5", text: "8,5", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q020",
    unit: "PROBABILIDADE_E_ESTATISTICA",
    statement: "Uma caixa contém 5 bolas vermelhas, 3 azuis e 2 verdes, todas do mesmo tamanho. Qual é a probabilidade de retirar uma bola azul ao acaso?",
    explanation: "Há 10 bolas no total e 3 são azuis. A probabilidade é 3/10, que corresponde a 30%.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-7-mat-q020-a1", text: "10%", isCorrect: false },
      { id: "f2-7-mat-q020-a2", text: "20%", isCorrect: false },
      { id: "f2-7-mat-q020-a3", text: "30%", isCorrect: true },
      { id: "f2-7-mat-q020-a4", text: "40%", isCorrect: false },
      { id: "f2-7-mat-q020-a5", text: "50%", isCorrect: false }
    ]
  },

  {
    id: "f2-7-mat-q021",
    unit: "NUMEROS",
    statement: "Uma loja comprou um produto por R$ 80,00 e decidiu vendê-lo por R$ 100,00. Qual foi o percentual de aumento em relação ao preço de compra?",
    explanation: "O aumento foi de R$ 20,00. Dividimos 20 por 80 e multiplicamos por 100: (20 ÷ 80) × 100 = 25%.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-7-mat-q021-a1", text: "15%", isCorrect: false },
      { id: "f2-7-mat-q021-a2", text: "20%", isCorrect: false },
      { id: "f2-7-mat-q021-a3", text: "25%", isCorrect: true },
      { id: "f2-7-mat-q021-a4", text: "30%", isCorrect: false },
      { id: "f2-7-mat-q021-a5", text: "35%", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q022",
    unit: "NUMEROS",
    statement: "Um reservatório estava com 3/4 de sua capacidade preenchida. Após o consumo de 1/4 da capacidade total, que fração do reservatório permaneceu preenchida?",
    explanation: "Subtraímos as frações, que possuem o mesmo denominador: 3/4 − 1/4 = 2/4. Simplificando, obtemos 1/2.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-7-mat-q022-a1", text: "1/4", isCorrect: false },
      { id: "f2-7-mat-q022-a2", text: "1/2", isCorrect: true },
      { id: "f2-7-mat-q022-a3", text: "2/3", isCorrect: false },
      { id: "f2-7-mat-q022-a4", text: "3/4", isCorrect: false },
      { id: "f2-7-mat-q022-a5", text: "1", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q023",
    unit: "ALGEBRA",
    statement: "A expressão 3(x + 4) representa o triplo da soma de um número com 4. Qual é o valor dessa expressão quando x = 6?",
    explanation: "Substituímos x por 6: 3(6 + 4) = 3 × 10 = 30.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-7-mat-q023-a1", text: "18", isCorrect: false },
      { id: "f2-7-mat-q023-a2", text: "24", isCorrect: false },
      { id: "f2-7-mat-q023-a3", text: "28", isCorrect: false },
      { id: "f2-7-mat-q023-a4", text: "30", isCorrect: true },
      { id: "f2-7-mat-q023-a5", text: "36", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q024",
    unit: "ALGEBRA",
    statement: "Um número somado ao seu dobro resulta em 36. Qual é esse número?",
    explanation: "Chamando o número de x, temos x + 2x = 36. Somando os termos semelhantes: 3x = 36. Dividindo por 3, encontramos x = 12.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-7-mat-q024-a1", text: "9", isCorrect: false },
      { id: "f2-7-mat-q024-a2", text: "10", isCorrect: false },
      { id: "f2-7-mat-q024-a3", text: "12", isCorrect: true },
      { id: "f2-7-mat-q024-a4", text: "14", isCorrect: false },
      { id: "f2-7-mat-q024-a5", text: "18", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q025",
    unit: "GEOMETRIA",
    statement: "Um triângulo possui lados medindo 5 cm, 5 cm e 8 cm. Como ele pode ser classificado em relação às medidas dos lados?",
    explanation: "Um triângulo com dois lados de mesma medida é chamado de isósceles. Nesse caso, os dois lados de 5 cm são iguais.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-7-mat-q025-a1", text: "Equilátero", isCorrect: false },
      { id: "f2-7-mat-q025-a2", text: "Isósceles", isCorrect: true },
      { id: "f2-7-mat-q025-a3", text: "Escaleno", isCorrect: false },
      { id: "f2-7-mat-q025-a4", text: "Retângulo", isCorrect: false },
      { id: "f2-7-mat-q025-a5", text: "Obtusângulo", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q026",
    unit: "GEOMETRIA",
    statement: "Um polígono possui 8 lados. Qual é o nome desse polígono?",
    explanation: "Os polígonos recebem nomes de acordo com a quantidade de lados. Um polígono com 8 lados é chamado de octógono.",
    difficulty: "EASY",
    timeLimitSeconds: 40,
    options: [
      { id: "f2-7-mat-q026-a1", text: "Pentágono", isCorrect: false },
      { id: "f2-7-mat-q026-a2", text: "Hexágono", isCorrect: false },
      { id: "f2-7-mat-q026-a3", text: "Heptágono", isCorrect: false },
      { id: "f2-7-mat-q026-a4", text: "Octógono", isCorrect: true },
      { id: "f2-7-mat-q026-a5", text: "Decágono", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q027",
    unit: "GRANDEZAS_E_MEDIDAS",
    statement: "Uma receita utiliza 1,5 litro de suco. Quantos mililitros correspondem a essa quantidade?",
    explanation: "Um litro equivale a 1.000 mililitros. Portanto, 1,5 × 1.000 = 1.500 mililitros.",
    difficulty: "EASY",
    timeLimitSeconds: 40,
    options: [
      { id: "f2-7-mat-q027-a1", text: "150 mL", isCorrect: false },
      { id: "f2-7-mat-q027-a2", text: "500 mL", isCorrect: false },
      { id: "f2-7-mat-q027-a3", text: "1.000 mL", isCorrect: false },
      { id: "f2-7-mat-q027-a4", text: "1.500 mL", isCorrect: true },
      { id: "f2-7-mat-q027-a5", text: "15.000 mL", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q028",
    unit: "GRANDEZAS_E_MEDIDAS",
    statement: "Uma praça quadrada possui lados de 15 metros. Qual é a área total dessa praça?",
    explanation: "A área de um quadrado é calculada multiplicando o lado por ele mesmo: 15 × 15 = 225 m².",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-7-mat-q028-a1", text: "30 m²", isCorrect: false },
      { id: "f2-7-mat-q028-a2", text: "60 m²", isCorrect: false },
      { id: "f2-7-mat-q028-a3", text: "150 m²", isCorrect: false },
      { id: "f2-7-mat-q028-a4", text: "225 m²", isCorrect: true },
      { id: "f2-7-mat-q028-a5", text: "450 m²", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q029",
    unit: "PROBABILIDADE_E_ESTATISTICA",
    statement: "Em uma pesquisa com 20 estudantes, 8 disseram preferir futebol, 6 preferiram vôlei e 6 preferiram basquete. Qual porcentagem dos estudantes prefere futebol?",
    explanation: "Dividimos 8 por 20 e multiplicamos por 100: (8 ÷ 20) × 100 = 40%.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-7-mat-q029-a1", text: "20%", isCorrect: false },
      { id: "f2-7-mat-q029-a2", text: "30%", isCorrect: false },
      { id: "f2-7-mat-q029-a3", text: "40%", isCorrect: true },
      { id: "f2-7-mat-q029-a4", text: "50%", isCorrect: false },
      { id: "f2-7-mat-q029-a5", text: "60%", isCorrect: false }
    ]
  },
  {
    id: "f2-7-mat-q030",
    unit: "PROBABILIDADE_E_ESTATISTICA",
    statement: "Um dado comum, com faces numeradas de 1 a 6, é lançado uma vez. Qual é a probabilidade de sair um número maior que 4?",
    explanation: "Os resultados maiores que 4 são 5 e 6. Existem 2 resultados favoráveis entre 6 possíveis. Assim, a probabilidade é 2/6 = 1/3.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-7-mat-q030-a1", text: "1/6", isCorrect: false },
      { id: "f2-7-mat-q030-a2", text: "1/3", isCorrect: true },
      { id: "f2-7-mat-q030-a3", text: "1/2", isCorrect: false },
      { id: "f2-7-mat-q030-a4", text: "2/3", isCorrect: false },
      { id: "f2-7-mat-q030-a5", text: "5/6", isCorrect: false }
    ]
  },

] as const;
