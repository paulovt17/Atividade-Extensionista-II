# Instruções do GitHub Copilot — Quiz Educacional

## Antes de alterar código
1. Leia `docs/PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md` e `docs/ROADMAP.md` quando a tarefa envolver arquitetura ou regras do projeto.
2. Inspecione os arquivos diretamente relacionados à tarefa. Não presuma que a documentação substitui o código.
3. Identifique o menor conjunto de arquivos necessário para a mudança.
4. Informe brevemente o plano e os arquivos que pretende alterar antes de mudanças amplas.

## Restrições obrigatórias
- Não reescrever funcionalidades existentes que já estejam funcionando.
- Não mudar stack, arquitetura, rotas, nomes de modelos ou estrutura de pastas sem necessidade demonstrada.
- Não misturar questões de anos/séries diferentes.
- Não alterar as regras já definidas de Treino, Teste, cronômetro e conquistas.
- Não editar `generated/prisma`, `node_modules`, `dist` ou migrations já aplicadas.
- Não ler, imprimir, copiar ou modificar valores secretos de `.env`.
- Não instalar dependências sem justificar a necessidade.
- Não criar arquivos redundantes nem duplicar serviços, hooks ou componentes existentes.
- Não inventar scripts: confira os `package.json`.

## Regras funcionais que devem ser preservadas
- Cada conjunto matéria + ano/série contém 30 questões.
- Cada questão tem cinco alternativas e uma resposta correta.
- Treino permite correção, gabarito e explicação; não exige cronômetro.
- Teste tem cronômetro individual por questão, sem cronômetro geral.
- Quando o tempo da questão expira, ela encerra sem avanço automático.
- Conquista de matéria exige pelo menos 70% no Treino e no Teste da mesma matéria/ano.
- Medalha anual exige todas as conquistas de matérias daquele ano.
- Excluir uma tentativa do histórico não pode apagar conquistas.

## Padrões de implementação
- Backend: seguir os módulos Fastify existentes e suas validações.
- Frontend: reutilizar `services/api.ts`, AuthContext, rotas e padrões de componentes atuais.
- Respeitar TypeScript estrito e os tipos já definidos.
- Manter autenticação e autorização no backend.
- Tratar loading, erro, vazio e sucesso na interface.
- Preferir alterações pequenas e fáceis de revisar.

## Processo de execução
1. Resuma o problema em uma frase.
2. Liste os arquivos que precisam mudar e a razão.
3. Implemente somente o escopo solicitado.
4. Revise o diff procurando mudanças acidentais.
5. Rode os builds/testes relevantes.
6. Informe os comandos executados, resultados e pendências.

## Quando faltar contexto
Pesquise no próprio repositório antes de perguntar. Não peça ao usuário para reenviar arquivos que já estão no projeto. Se uma informação realmente não puder ser verificada, diga exatamente o que falta e faça uma única pergunta objetiva.

## Documentação
Atualize os documentos em `docs/` quando uma decisão de arquitetura, regra funcional ou etapa do roadmap mudar. Não invente decisões ausentes.
