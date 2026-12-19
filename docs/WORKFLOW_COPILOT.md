# Fluxo de Trabalho Rápido com GitHub Copilot

## Configuração inicial
1. Abra a pasta raiz `quiz-educacional` no VS Code (não apenas `backend` ou `frontend`).
2. Confirme que o arquivo `.github/copilot-instructions.md` está na raiz do repositório.
3. Abra o Copilot Chat e use o modo de agente quando a tarefa exigir leitura/edição de vários arquivos. Para dúvidas pontuais, use o modo de pergunta/edição apropriado disponível na versão instalada.
4. Os arquivos em `.github/prompts/` podem ser chamados como prompts reutilizáveis no Copilot Chat, conforme suporte da versão/extensão instalada.

## Ciclo recomendado
- **Tarefa pequena:** pedir diagnóstico, aprovar o plano e aplicar uma alteração delimitada.
- **Bug:** usar `diagnosticar-bug.prompt.md`.
- **Funcionalidade:** usar `implementar-funcionalidade.prompt.md`.
- **Conteúdo:** usar `revisar-questoes.prompt.md`.
- **Após cada alteração:** revisar o diff e executar build/testes do pacote afetado.

## Prompts curtos úteis
### Entender antes de editar
> Analise o fluxo relacionado a [funcionalidade]. Não altere nada ainda. Mostre os arquivos envolvidos, como os dados percorrem frontend, API e banco, e o menor plano seguro.

### Implementar sem retrabalho
> Implemente [mudança] seguindo as instruções do repositório. Reutilize o que já existe, altere apenas os arquivos necessários e não faça refatorações fora do escopo. Ao final, rode as verificações relevantes.

### Revisar uma alteração
> Revise o diff atual procurando bugs, regressões, problemas de segurança, tipos incorretos e mudanças acidentais. Não modifique nada; liste os achados por prioridade.

### Investigar build
> Execute/analise o build do pacote afetado. Identifique a causa raiz dos erros e proponha a menor correção. Não esconda erros com `any`, supressões ou mudanças amplas de configuração.

## Como ganhar velocidade sem perder controle
- Uma tarefa por vez; evitar pedir ao Copilot para “melhorar tudo”.
- Pedir primeiro um plano curto quando houver mais de dois ou três arquivos envolvidos.
- Fornecer critérios de aceite claros.
- Manter contexto do projeto nas instruções versionadas, evitando colar arquitetura em toda conversa.
- Revisar alterações em lotes pequenos; não aceitar automaticamente alterações em migrations, dependências ou autenticação.
- Não deixar dois agentes editar simultaneamente os mesmos arquivos.
- Não aceitar instalação de dependências ou comandos destrutivos sem explicação e autorização.
- Ao concluir, atualizar `docs/ROADMAP.md` e a documentação afetada.

## Observação
Nomes e disponibilidade de modos/atalhos do Copilot podem variar conforme versão, plano e configuração do VS Code. Os arquivos de instruções e prompts são o contexto persistente do repositório; eles não substituem revisão humana nem testes.
