# Roadmap de Conclusão — Quiz Educacional

Este documento registra o estado do projeto e organiza as etapas finais necessárias para sua conclusão e publicação.

O objetivo é finalizar, revisar e publicar a plataforma sem adicionar funcionalidades desnecessárias ou refazer partes que já estão funcionando.

## 1. Funcionalidades implementadas

- [x] Ambiente local com Docker e PostgreSQL.
- [x] Backend Fastify + TypeScript.
- [x] Frontend React + Vite + TypeScript.
- [x] Prisma e estrutura do banco de dados.
- [x] Cadastro, login e autenticação por cookie.
- [x] Navegação por etapas, anos, séries e matérias.
- [x] Modos Treino e Teste.
- [x] Cronômetro individual por questão no modo Teste.
- [x] Salvamento e finalização manual das atividades.
- [x] Resultados e histórico de atividades.
- [x] Exclusão de atividades concluídas.
- [x] Sistema de conquistas e medalhas.
- [x] Aviso de privacidade no cadastro.
- [x] Funcionalidade de exclusão de conta.
- [x] Página de Política de Privacidade.
- [x] Testes das funcionalidades de cadastro, exclusão de conta e navegação da política de privacidade.

## 2. Plano de conclusão

### Etapa 1 — Aviso de privacidade no cadastro
- [x] Apresentar aviso sobre a utilização dos dados pessoais.
- [x] Disponibilizar link para a Política de Privacidade.
- [x] Testar a exibição e o funcionamento do link.

### Etapa 2 — Exclusão de conta
- [x] Implementar a exclusão da conta autenticada.
- [x] Remover os registros relacionados à conta, conforme as regras do sistema.
- [x] Encerrar a sessão após a exclusão.
- [x] Testar a funcionalidade com uma conta descartável.

### Etapa 3 — Política de Privacidade
- [x] Criar a página de Política de Privacidade.
- [x] Descrever os dados coletados e suas finalidades.
- [x] Informar os procedimentos de segurança, retenção e exclusão.
- [x] Informar os direitos dos titulares e o canal de contato.
- [x] Disponibilizar acesso pelo cadastro e pelo rodapé.
- [x] Testar a página e seus links.

**Observação:** antes da disponibilização pública, é necessário avaliar juridicamente o tratamento de dados pessoais, especialmente de crianças e adolescentes, considerando o art. 14 da LGPD e o princípio do melhor interesse. A política informativa não substitui essa avaliação.

### Etapa 4 — Revisão da documentação
- [ ] Revisar e atualizar o README.md.
- [ ] Atualizar este ROADMAP.md.
- [ ] Conferir a documentação de arquitetura.
- [ ] Conferir o mapa curricular.
- [ ] Conferir a especificação do banco de questões.
- [ ] Revisar o contexto e as instruções de trabalho com GitHub Copilot.
- [ ] Remover orientações desatualizadas ou contraditórias.

### Etapa 5 — Limpeza e revisão técnica
- [ ] Verificar arquivos e pastas sem utilização.
- [ ] Remover somente arquivos comprovadamente desnecessários.
- [ ] Verificar componentes, imagens, estilos e imports sem utilização.
- [ ] Revisar dependências e identificar pacotes não utilizados.
- [ ] Conferir arquivos de configuração e variáveis de ambiente.
- [ ] Preservar migrations, seeds e arquivos necessários ao funcionamento.
- [ ] Executar os builds do backend e frontend após a limpeza.
- [ ] Conferir o estado final do Git.

### Etapa 6 — Preparação e realização do deploy
- [ ] Definir os provedores de hospedagem do frontend, backend e banco de dados.
- [ ] Configurar as variáveis de ambiente de produção.
- [ ] Gerar um novo segredo para autenticação.
- [ ] Configurar CORS e cookies para os domínios de produção.
- [ ] Preparar o banco PostgreSQL de produção.
- [ ] Aplicar as migrations de produção.
- [ ] Executar os seeds necessários, quando aplicável.
- [ ] Publicar o backend.
- [ ] Publicar o frontend.
- [ ] Testar cadastro, login, atividades, resultados, histórico e exclusão de conta no ambiente publicado.
- [ ] Verificar erros, comunicação com a API e persistência dos dados.
- [ ] Conferir a Política de Privacidade conforme os serviços efetivamente utilizados.

## 3. Critério de conclusão

O projeto será considerado concluído quando:

- Todas as etapas do plano estiverem finalizadas.
- Os builds de produção estiverem funcionando.
- As funcionalidades principais tiverem sido testadas.
- A aplicação estiver publicada e acessível.
- O banco de produção estiver configurado corretamente.
- A documentação estiver atualizada.
- As configurações de segurança e privacidade tiverem sido revisadas.

## 4. Orientação de desenvolvimento

Durante esta fase, priorizar correções necessárias, estabilidade, segurança e publicação.

Evitar adicionar funcionalidades novas, realizar refatorações amplas ou alterar partes já funcionais sem uma necessidade identificada.

**Regra:** não marcar uma tarefa como concluída sem que sua execução tenha sido verificada ou confirmada.