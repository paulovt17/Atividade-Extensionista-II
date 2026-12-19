# Especificação do Banco de Questões

## Unidade de organização
A unidade editorial é **uma matéria em um ano/série específico**. Cada conjunto terá 30 questões. Questões de anos diferentes não podem ser misturadas.

## Campos de conteúdo esperados
Cada questão deve conter, no mínimo:
- identificador estável;
- etapa, ano/série e matéria;
- enunciado;
- cinco alternativas;
- indicação de uma única alternativa correta;
- explicação didática;
- nível de dificuldade;
- tempo de resposta.

Quando o modelo atual suportar, registrar também:
- código da habilidade BNCC;
- unidade temática;
- objeto de conhecimento;
- metadados de origem/revisão.

Não adicionar campos ao banco sem antes conferir `backend/prisma/schema.prisma` e avaliar se uma migration é realmente necessária.

## Distribuição editorial
A quantidade de 30 questões por conjunto é requisito do projeto. A distribuição por dificuldade deve ser definida e aplicada de forma consistente durante a produção; não alterar a regra de seleção usada pelo sistema sem necessidade.

## Padrão de qualidade
- Uma única alternativa correta, sem ambiguidade.
- Distratores plausíveis, mas incorretos.
- Linguagem adequada à idade/ano escolar.
- Explicação que ensine o raciocínio, não apenas repita o gabarito.
- Evitar enunciados excessivamente longos e cálculos extensos nos testes de Matemática/Física, conforme a decisão pedagógica do projeto.
- Evitar repetição de habilidade, enunciado ou resposta entre questões do mesmo conjunto.
- Revisar consistência entre enunciado, alternativas, gabarito e explicação.

## Processo de produção
1. Definir os conteúdos/habilidades do conjunto.
2. Planejar a distribuição das 30 questões.
3. Produzir em lotes de aproximadamente 10 questões.
4. Revisar tecnicamente e pedagogicamente cada lote.
5. Conferir o formato de dados esperado pelo seed atual.
6. Integrar sem duplicar identificadores nem apagar dados existentes.
7. Executar seed e validar a quantidade persistida.

## Integração técnica
Antes de criar ou alterar arquivos de seed:
- ler o seed runner atual;
- ler um conjunto existente que já funciona;
- preservar convenções de IDs, relações e opções;
- verificar se a operação é idempotente;
- não substituir ou apagar conjuntos existentes sem autorização explícita.

## Regras dos modos
- Treino: pode mostrar correção, resposta correta e explicação.
- Teste: não mostrar gabarito durante a tentativa; usar o cronômetro individual já definido.
