# Roadmap de Desenvolvimento

Este roadmap registra o estado conhecido do projeto e organiza o trabalho restante. Atualize os itens conforme forem concluídos; não recomece etapas já implementadas.

## Concluído / funcional segundo os testes já realizados
- [x] Ambiente local, Docker e PostgreSQL.
- [x] Backend Fastify + TypeScript e frontend React + Vite + TypeScript.
- [x] Prisma e primeira estrutura de banco/migrations.
- [x] Cadastro, login, sessão por cookie e rotas protegidas.
- [x] Navegação por etapas/anos/séries e matérias.
- [x] Fluxo de criação e execução de atividades.
- [x] Modos Treino e Teste com as regras de navegação e cronômetro definidas.
- [x] Salvamento/finalização e apresentação de resultados.
- [x] Histórico, detalhe de resultado e exclusão de atividades concluídas.
- [x] Conquistas por matéria e medalha anual com limite de 70%.

## Próximas prioridades

### 1. Fechar a experiência das telas existentes
- [ ] Confirmar que o acesso ao histórico está disponível dentro da página de cada matéria, e não na Home.
- [ ] Revisar estados de carregamento, erro, vazio e sucesso nas telas de matéria, atividade, resultado e histórico.
- [ ] Fazer uma rodada de testes ponta a ponta: cadastro/login, iniciar treino, responder, finalizar, consultar resultado, iniciar teste, expirar questão, finalizar e conferir conquistas.
- [ ] Corrigir apenas problemas reproduzidos; evitar refatorações amplas durante correções funcionais.

### 2. Consolidar a base de conteúdo
- [ ] Conferir o formato atual dos seeds e preservar a estrutura já utilizada.
- [ ] Fechar o mapa curricular aprovado para cada etapa.
- [ ] Garantir 30 questões por combinação matéria + ano/série.
- [ ] Produzir e revisar questões em lotes pequenos, preferencialmente 10 por vez.
- [ ] Verificar gabaritos, qualidade dos distratores, explicações, adequação etária e alinhamento curricular.

### 3. Qualidade e segurança
- [ ] Revisar validações e autorização dos endpoints.
- [ ] Revisar tratamento de erros e mensagens no frontend.
- [ ] Conferir que exclusão de histórico não remove conquistas.
- [ ] Criar/expandir testes automatizados para regras de tentativas e conquistas.
- [ ] Revisar acessibilidade, responsividade e desempenho.

### 4. Preparação para entrega extensionista
- [ ] Documentar instalação e execução local.
- [ ] Documentar arquitetura, banco e regras pedagógicas.
- [ ] Preparar dados de demonstração sem credenciais reais.
- [ ] Validar o fluxo completo com usuários de teste.
- [ ] Preparar material de apresentação e relatório do projeto.

## Regra para atualizar este roadmap
Ao concluir uma tarefa, marque-a como concluída e registre observações importantes. Se surgir uma nova tarefa, inclua-a na seção apropriada. Não marcar como concluído sem teste ou confirmação do usuário.
