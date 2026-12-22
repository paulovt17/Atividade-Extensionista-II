
export const questions = [
  {
    id: "f2-8-mat-q001",
    unit: "NUMEROS",
    statement: "Uma fábrica produziu 2⁴ peças pela manhã e 2³ peças à tarde. Quantas peças foram produzidas ao todo?",
    explanation: "Calculamos as potências: 2⁴ = 16 e 2³ = 8. Somando os resultados: 16 + 8 = 24 peças.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-8-mat-q001-a1", text: "16 peças", isCorrect: false },
      { id: "f2-8-mat-q001-a2", text: "20 peças", isCorrect: false },
      { id: "f2-8-mat-q001-a3", text: "24 peças", isCorrect: true },
      { id: "f2-8-mat-q001-a4", text: "32 peças", isCorrect: false },
      { id: "f2-8-mat-q001-a5", text: "64 peças", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q002",
    unit: "NUMEROS",
    statement: "Uma cidade possui aproximadamente 0,00045 milhão de habitantes. Qual é esse número escrito na forma decimal comum?",
    explanation: "Um milhão corresponde a 1.000.000. Multiplicando 0,00045 por 1.000.000, obtemos 450 habitantes.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-8-mat-q002-a1", text: "45 habitantes", isCorrect: false },
      { id: "f2-8-mat-q002-a2", text: "450 habitantes", isCorrect: true },
      { id: "f2-8-mat-q002-a3", text: "4.500 habitantes", isCorrect: false },
      { id: "f2-8-mat-q002-a4", text: "45.000 habitantes", isCorrect: false },
      { id: "f2-8-mat-q002-a5", text: "450.000 habitantes", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q003",
    unit: "NUMEROS",
    statement: "Uma dívida de R$ 180,00 foi dividida igualmente entre 6 pessoas. Considerando a dívida como um número negativo, qual é a parte correspondente a cada pessoa?",
    explanation: "Dividimos −180 por 6. O resultado é −30. Cada pessoa fica responsável por uma dívida de R$ 30,00.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-8-mat-q003-a1", text: "−R$ 20,00", isCorrect: false },
      { id: "f2-8-mat-q003-a2", text: "−R$ 25,00", isCorrect: false },
      { id: "f2-8-mat-q003-a3", text: "−R$ 30,00", isCorrect: true },
      { id: "f2-8-mat-q003-a4", text: "R$ 30,00", isCorrect: false },
      { id: "f2-8-mat-q003-a5", text: "R$ 36,00", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q004",
    unit: "NUMEROS",
    statement: "Uma receita utiliza 3/4 de xícara de farinha. Para preparar o dobro da receita, qual quantidade de farinha será necessária?",
    explanation: "Dobrar 3/4 significa multiplicar por 2: 2 × 3/4 = 6/4. Simplificando, obtemos 3/2, ou 1 xícara e meia.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-8-mat-q004-a1", text: "3/4 de xícara", isCorrect: false },
      { id: "f2-8-mat-q004-a2", text: "1 xícara", isCorrect: false },
      { id: "f2-8-mat-q004-a3", text: "1 xícara e 1/4", isCorrect: false },
      { id: "f2-8-mat-q004-a4", text: "1 xícara e 1/2", isCorrect: true },
      { id: "f2-8-mat-q004-a5", text: "2 xícaras", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q005",
    unit: "ALGEBRA",
    statement: "Qual é o valor da expressão 3x + 5 quando x = 4?",
    explanation: "Substituímos x por 4: 3 × 4 + 5 = 12 + 5 = 17.",
    difficulty: "EASY",
    timeLimitSeconds: 40,
    options: [
      { id: "f2-8-mat-q005-a1", text: "12", isCorrect: false },
      { id: "f2-8-mat-q005-a2", text: "15", isCorrect: false },
      { id: "f2-8-mat-q005-a3", text: "17", isCorrect: true },
      { id: "f2-8-mat-q005-a4", text: "20", isCorrect: false },
      { id: "f2-8-mat-q005-a5", text: "25", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q006",
    unit: "ALGEBRA",
    statement: "Uma estudante resolveu a equação 5x − 7 = 18. Qual valor ela encontrou para x?",
    explanation: "Somamos 7 aos dois lados: 5x = 25. Em seguida, dividimos por 5: x = 5.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-8-mat-q006-a1", text: "3", isCorrect: false },
      { id: "f2-8-mat-q006-a2", text: "4", isCorrect: false },
      { id: "f2-8-mat-q006-a3", text: "5", isCorrect: true },
      { id: "f2-8-mat-q006-a4", text: "6", isCorrect: false },
      { id: "f2-8-mat-q006-a5", text: "7", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q007",
    unit: "ALGEBRA",
    statement: "O preço de um caderno é x reais. Uma pessoa comprou 3 cadernos e pagou R$ 36,00. Qual equação representa essa situação?",
    explanation: "Se cada caderno custa x reais, três cadernos custam 3x. Como o total pago foi R$ 36,00, a equação é 3x = 36.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-8-mat-q007-a1", text: "x + 3 = 36", isCorrect: false },
      { id: "f2-8-mat-q007-a2", text: "3x = 36", isCorrect: true },
      { id: "f2-8-mat-q007-a3", text: "x − 3 = 36", isCorrect: false },
      { id: "f2-8-mat-q007-a4", text: "36x = 3", isCorrect: false },
      { id: "f2-8-mat-q007-a5", text: "3 + x = 36x", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q008",
    unit: "GEOMETRIA",
    statement: "Um retângulo possui 12 cm de comprimento e 5 cm de largura. Qual é a medida de sua diagonal?",
    explanation: "Pelo teorema de Pitágoras, a diagonal é a hipotenusa: d² = 12² + 5² = 144 + 25 = 169. Portanto, d = 13 cm.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-8-mat-q008-a1", text: "10 cm", isCorrect: false },
      { id: "f2-8-mat-q008-a2", text: "12 cm", isCorrect: false },
      { id: "f2-8-mat-q008-a3", text: "13 cm", isCorrect: true },
      { id: "f2-8-mat-q008-a4", text: "15 cm", isCorrect: false },
      { id: "f2-8-mat-q008-a5", text: "17 cm", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q009",
    unit: "GEOMETRIA",
    statement: "Um polígono regular possui 6 lados iguais. Qual é a soma de seus ângulos internos?",
    explanation: "A soma dos ângulos internos de um polígono de n lados é (n − 2) × 180°. Para 6 lados: (6 − 2) × 180° = 720°.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-8-mat-q009-a1", text: "360°", isCorrect: false },
      { id: "f2-8-mat-q009-a2", text: "540°", isCorrect: false },
      { id: "f2-8-mat-q009-a3", text: "600°", isCorrect: false },
      { id: "f2-8-mat-q009-a4", text: "720°", isCorrect: true },
      { id: "f2-8-mat-q009-a5", text: "900°", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q010",
    unit: "GEOMETRIA",
    statement: "Um círculo possui raio de 5 cm. Considerando π = 3,14, qual é a sua área aproximada?",
    explanation: "A área do círculo é A = π × r². Substituindo: A = 3,14 × 5² = 3,14 × 25 = 78,5 cm².",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-8-mat-q010-a1", text: "31,4 cm²", isCorrect: false },
      { id: "f2-8-mat-q010-a2", text: "50 cm²", isCorrect: false },
      { id: "f2-8-mat-q010-a3", text: "75 cm²", isCorrect: false },
      { id: "f2-8-mat-q010-a4", text: "78,5 cm²", isCorrect: true },
      { id: "f2-8-mat-q010-a5", text: "100 cm²", isCorrect: false }
    ]
  },

  {
    id: "f2-8-mat-q011",
    unit: "ALGEBRA",
    statement: "A soma de dois números consecutivos é igual a 41. Quais são esses números?",
    explanation: "Representamos os números por x e x + 1. Então, x + x + 1 = 41. Assim, 2x = 40 e x = 20. Os números são 20 e 21.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-8-mat-q011-a1", text: "18 e 23", isCorrect: false },
      { id: "f2-8-mat-q011-a2", text: "19 e 22", isCorrect: false },
      { id: "f2-8-mat-q011-a3", text: "20 e 21", isCorrect: true },
      { id: "f2-8-mat-q011-a4", text: "20 e 22", isCorrect: false },
      { id: "f2-8-mat-q011-a5", text: "21 e 22", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q012",
    unit: "ALGEBRA",
    statement: "Um serviço de entrega cobra R$ 8,00 de taxa fixa mais R$ 2,50 por quilômetro percorrido. Qual expressão representa o preço de uma entrega de x quilômetros?",
    explanation: "O preço total é a soma da taxa fixa de R$ 8,00 com R$ 2,50 multiplicados pela quantidade x de quilômetros. A expressão é 8 + 2,5x.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-8-mat-q012-a1", text: "8x + 2,5", isCorrect: false },
      { id: "f2-8-mat-q012-a2", text: "8 + 2,5x", isCorrect: true },
      { id: "f2-8-mat-q012-a3", text: "2,5 + 8x", isCorrect: false },
      { id: "f2-8-mat-q012-a4", text: "8 − 2,5x", isCorrect: false },
      { id: "f2-8-mat-q012-a5", text: "10,5x", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q013",
    unit: "ALGEBRA",
    statement: "Observe a sequência: 2, 6, 18, 54, ... Qual é o próximo termo?",
    explanation: "Cada termo é obtido multiplicando o anterior por 3. Portanto, 54 × 3 = 162.",
    difficulty: "EASY",
    timeLimitSeconds: 40,
    options: [
      { id: "f2-8-mat-q013-a1", text: "108", isCorrect: false },
      { id: "f2-8-mat-q013-a2", text: "124", isCorrect: false },
      { id: "f2-8-mat-q013-a3", text: "150", isCorrect: false },
      { id: "f2-8-mat-q013-a4", text: "162", isCorrect: true },
      { id: "f2-8-mat-q013-a5", text: "216", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q014",
    unit: "GEOMETRIA",
    statement: "Um triângulo retângulo possui catetos medindo 6 cm e 8 cm. Qual é a medida da hipotenusa?",
    explanation: "Pelo teorema de Pitágoras, h² = 6² + 8² = 36 + 64 = 100. Portanto, h = 10 cm.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    options: [
      { id: "f2-8-mat-q014-a1", text: "8 cm", isCorrect: false },
      { id: "f2-8-mat-q014-a2", text: "9 cm", isCorrect: false },
      { id: "f2-8-mat-q014-a3", text: "10 cm", isCorrect: true },
      { id: "f2-8-mat-q014-a4", text: "12 cm", isCorrect: false },
      { id: "f2-8-mat-q014-a5", text: "14 cm", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q015",
    unit: "GEOMETRIA",
    statement: "Um polígono regular possui 9 lados. Quantas diagonais ele possui?",
    explanation: "A quantidade de diagonais de um polígono é calculada por n(n − 3) ÷ 2. Para n = 9: 9 × 6 ÷ 2 = 27 diagonais.",
    difficulty: "HARD",
    timeLimitSeconds: 70,
    options: [
      { id: "f2-8-mat-q015-a1", text: "18 diagonais", isCorrect: false },
      { id: "f2-8-mat-q015-a2", text: "21 diagonais", isCorrect: false },
      { id: "f2-8-mat-q015-a3", text: "24 diagonais", isCorrect: false },
      { id: "f2-8-mat-q015-a4", text: "27 diagonais", isCorrect: true },
      { id: "f2-8-mat-q015-a5", text: "36 diagonais", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q016",
    unit: "GEOMETRIA",
    statement: "Um prisma reto possui duas bases triangulares e três faces laterais retangulares. Quantas faces ele possui ao todo?",
    explanation: "O prisma possui 2 bases triangulares e 3 faces laterais. Portanto, 2 + 3 = 5 faces.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-8-mat-q016-a1", text: "3 faces", isCorrect: false },
      { id: "f2-8-mat-q016-a2", text: "4 faces", isCorrect: false },
      { id: "f2-8-mat-q016-a3", text: "5 faces", isCorrect: true },
      { id: "f2-8-mat-q016-a4", text: "6 faces", isCorrect: false },
      { id: "f2-8-mat-q016-a5", text: "8 faces", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q017",
    unit: "GRANDEZAS_E_MEDIDAS",
    statement: "Uma caixa em formato de paralelepípedo possui 4 cm de comprimento, 3 cm de largura e 5 cm de altura. Qual é seu volume?",
    explanation: "O volume do paralelepípedo é o produto das três dimensões: 4 × 3 × 5 = 60 cm³.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-8-mat-q017-a1", text: "12 cm³", isCorrect: false },
      { id: "f2-8-mat-q017-a2", text: "20 cm³", isCorrect: false },
      { id: "f2-8-mat-q017-a3", text: "45 cm³", isCorrect: false },
      { id: "f2-8-mat-q017-a4", text: "60 cm³", isCorrect: true },
      { id: "f2-8-mat-q017-a5", text: "120 cm³", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q018",
    unit: "GRANDEZAS_E_MEDIDAS",
    statement: "Uma piscina retangular mede 10 metros de comprimento, 4 metros de largura e 2 metros de profundidade. Qual é sua capacidade em metros cúbicos?",
    explanation: "Calculamos o volume multiplicando comprimento, largura e profundidade: 10 × 4 × 2 = 80 m³.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-8-mat-q018-a1", text: "16 m³", isCorrect: false },
      { id: "f2-8-mat-q018-a2", text: "40 m³", isCorrect: false },
      { id: "f2-8-mat-q018-a3", text: "60 m³", isCorrect: false },
      { id: "f2-8-mat-q018-a4", text: "80 m³", isCorrect: true },
      { id: "f2-8-mat-q018-a5", text: "100 m³", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q019",
    unit: "PROBABILIDADE_E_ESTATISTICA",
    statement: "As idades de cinco participantes de uma atividade são 12, 14, 13, 15 e 16 anos. Qual é a mediana dessas idades?",
    explanation: "Primeiro organizamos os valores em ordem crescente: 12, 13, 14, 15, 16. Como há cinco valores, a mediana é o número central: 14.",
    difficulty: "EASY",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-8-mat-q019-a1", text: "12 anos", isCorrect: false },
      { id: "f2-8-mat-q019-a2", text: "13 anos", isCorrect: false },
      { id: "f2-8-mat-q019-a3", text: "14 anos", isCorrect: true },
      { id: "f2-8-mat-q019-a4", text: "15 anos", isCorrect: false },
      { id: "f2-8-mat-q019-a5", text: "16 anos", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q020",
    unit: "PROBABILIDADE_E_ESTATISTICA",
    statement: "Uma pesquisa registrou a quantidade de livros lidos por quatro estudantes: 2, 3, 3 e 5. Qual é a moda desse conjunto de dados?",
    explanation: "A moda é o valor que aparece com maior frequência. O número 3 aparece duas vezes, enquanto os demais aparecem uma vez. Portanto, a moda é 3.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-8-mat-q020-a1", text: "2", isCorrect: false },
      { id: "f2-8-mat-q020-a2", text: "2,5", isCorrect: false },
      { id: "f2-8-mat-q020-a3", text: "3", isCorrect: true },
      { id: "f2-8-mat-q020-a4", text: "4", isCorrect: false },
      { id: "f2-8-mat-q020-a5", text: "5", isCorrect: false }
    ]
  },

  {
    id: "f2-8-mat-q021",
    unit: "NUMEROS",
    statement: "Uma loja aumentou o preço de um produto de R$ 200,00 em 15%. Qual passou a ser o preço do produto?",
    explanation: "Calculamos 15% de 200: 0,15 × 200 = 30. Somamos o aumento ao preço inicial: 200 + 30 = R$ 230,00.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 55,
    options: [
      { id: "f2-8-mat-q021-a1", text: "R$ 215,00", isCorrect: false },
      { id: "f2-8-mat-q021-a2", text: "R$ 220,00", isCorrect: false },
      { id: "f2-8-mat-q021-a3", text: "R$ 225,00", isCorrect: false },
      { id: "f2-8-mat-q021-a4", text: "R$ 230,00", isCorrect: true },
      { id: "f2-8-mat-q021-a5", text: "R$ 250,00", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q022",
    unit: "NUMEROS",
    statement: "Uma pessoa percorreu 2,4 km pela manhã e 1,75 km à tarde. Qual foi a distância total percorrida?",
    explanation: "Alinhamos as casas decimais e somamos: 2,40 + 1,75 = 4,15 km.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-8-mat-q022-a1", text: "3,15 km", isCorrect: false },
      { id: "f2-8-mat-q022-a2", text: "3,95 km", isCorrect: false },
      { id: "f2-8-mat-q022-a3", text: "4,05 km", isCorrect: false },
      { id: "f2-8-mat-q022-a4", text: "4,15 km", isCorrect: true },
      { id: "f2-8-mat-q022-a5", text: "4,25 km", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q023",
    unit: "ALGEBRA",
    statement: "Um retângulo tem largura igual a x e comprimento igual a x + 3. Se seu perímetro é 30 cm, qual é a largura?",
    explanation: "O perímetro é 2x + 2(x + 3) = 30. Desenvolvendo: 2x + 2x + 6 = 30. Então, 4x = 24 e x = 6 cm.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 70,
    options: [
      { id: "f2-8-mat-q023-a1", text: "4 cm", isCorrect: false },
      { id: "f2-8-mat-q023-a2", text: "5 cm", isCorrect: false },
      { id: "f2-8-mat-q023-a3", text: "6 cm", isCorrect: true },
      { id: "f2-8-mat-q023-a4", text: "7 cm", isCorrect: false },
      { id: "f2-8-mat-q023-a5", text: "8 cm", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q024",
    unit: "ALGEBRA",
    statement: "A soma de três números pares consecutivos é 42. Qual é o maior desses números?",
    explanation: "Representamos os números por x, x + 2 e x + 4. Temos x + (x + 2) + (x + 4) = 42. Assim, 3x + 6 = 42, 3x = 36 e x = 12. Os números são 12, 14 e 16.",
    difficulty: "HARD",
    timeLimitSeconds: 75,
    options: [
      { id: "f2-8-mat-q024-a1", text: "12", isCorrect: false },
      { id: "f2-8-mat-q024-a2", text: "14", isCorrect: false },
      { id: "f2-8-mat-q024-a3", text: "15", isCorrect: false },
      { id: "f2-8-mat-q024-a4", text: "16", isCorrect: true },
      { id: "f2-8-mat-q024-a5", text: "18", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q025",
    unit: "GEOMETRIA",
    statement: "Um terreno triangular possui base de 12 metros e altura de 7 metros. Qual é sua área?",
    explanation: "A área de um triângulo é calculada por base × altura ÷ 2. Assim: 12 × 7 ÷ 2 = 42 m².",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-8-mat-q025-a1", text: "19 m²", isCorrect: false },
      { id: "f2-8-mat-q025-a2", text: "36 m²", isCorrect: false },
      { id: "f2-8-mat-q025-a3", text: "42 m²", isCorrect: true },
      { id: "f2-8-mat-q025-a4", text: "84 m²", isCorrect: false },
      { id: "f2-8-mat-q025-a5", text: "96 m²", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q026",
    unit: "GEOMETRIA",
    statement: "Dois ângulos opostos pelo vértice são formados pelo cruzamento de duas retas. Se um deles mede 68°, quanto mede o outro?",
    explanation: "Ângulos opostos pelo vértice possuem medidas iguais. Portanto, o outro ângulo também mede 68°.",
    difficulty: "EASY",
    timeLimitSeconds: 40,
    options: [
      { id: "f2-8-mat-q026-a1", text: "22°", isCorrect: false },
      { id: "f2-8-mat-q026-a2", text: "68°", isCorrect: true },
      { id: "f2-8-mat-q026-a3", text: "90°", isCorrect: false },
      { id: "f2-8-mat-q026-a4", text: "112°", isCorrect: false },
      { id: "f2-8-mat-q026-a5", text: "122°", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q027",
    unit: "GRANDEZAS_E_MEDIDAS",
    statement: "Uma caixa-d'água possui capacidade de 2,5 m³. Quantos litros de água ela pode armazenar?",
    explanation: "Um metro cúbico equivale a 1.000 litros. Portanto, 2,5 × 1.000 = 2.500 litros.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 50,
    options: [
      { id: "f2-8-mat-q027-a1", text: "250 litros", isCorrect: false },
      { id: "f2-8-mat-q027-a2", text: "1.500 litros", isCorrect: false },
      { id: "f2-8-mat-q027-a3", text: "2.000 litros", isCorrect: false },
      { id: "f2-8-mat-q027-a4", text: "2.500 litros", isCorrect: true },
      { id: "f2-8-mat-q027-a5", text: "25.000 litros", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q028",
    unit: "GRANDEZAS_E_MEDIDAS",
    statement: "Uma embalagem tem formato de cubo com arestas de 4 cm. Qual é o volume dessa embalagem?",
    explanation: "O volume de um cubo é calculado elevando a medida da aresta ao cubo: 4 × 4 × 4 = 64 cm³.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-8-mat-q028-a1", text: "16 cm³", isCorrect: false },
      { id: "f2-8-mat-q028-a2", text: "32 cm³", isCorrect: false },
      { id: "f2-8-mat-q028-a3", text: "48 cm³", isCorrect: false },
      { id: "f2-8-mat-q028-a4", text: "64 cm³", isCorrect: true },
      { id: "f2-8-mat-q028-a5", text: "80 cm³", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q029",
    unit: "PROBABILIDADE_E_ESTATISTICA",
    statement: "Em uma turma de 30 estudantes, 18 praticam algum esporte. Se um estudante for escolhido ao acaso, qual é a probabilidade de ele praticar esporte?",
    explanation: "A probabilidade é a razão entre os casos favoráveis e o total: 18/30. Simplificando por 6, obtemos 3/5, equivalente a 60%.",
    difficulty: "MEDIUM",
    timeLimitSeconds: 55,
    options: [
      { id: "f2-8-mat-q029-a1", text: "30%", isCorrect: false },
      { id: "f2-8-mat-q029-a2", text: "40%", isCorrect: false },
      { id: "f2-8-mat-q029-a3", text: "50%", isCorrect: false },
      { id: "f2-8-mat-q029-a4", text: "60%", isCorrect: true },
      { id: "f2-8-mat-q029-a5", text: "80%", isCorrect: false }
    ]
  },
  {
    id: "f2-8-mat-q030",
    unit: "PROBABILIDADE_E_ESTATISTICA",
    statement: "As temperaturas registradas em cinco dias foram 22 °C, 24 °C, 23 °C, 25 °C e 26 °C. Qual foi a amplitude térmica desse período?",
    explanation: "A amplitude é a diferença entre o maior e o menor valor. Assim, 26 − 22 = 4 °C.",
    difficulty: "EASY",
    timeLimitSeconds: 45,
    options: [
      { id: "f2-8-mat-q030-a1", text: "2 °C", isCorrect: false },
      { id: "f2-8-mat-q030-a2", text: "3 °C", isCorrect: false },
      { id: "f2-8-mat-q030-a3", text: "4 °C", isCorrect: true },
      { id: "f2-8-mat-q030-a4", text: "5 °C", isCorrect: false },
      { id: "f2-8-mat-q030-a5", text: "6 °C", isCorrect: false }
    ]
  },

] as const;
