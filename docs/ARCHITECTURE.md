# Arquitetura e Organização

## Visão geral

```text
React + Vite + TypeScript
        |
        | fetch / cookies (credentials: include)
        v
Fastify + TypeScript
        |
        v
Prisma 7
        |
        v
PostgreSQL 17 (Docker)
```

## Responsabilidades

### Frontend
- `pages/`: telas e fluxos de navegação.
- `contexts/`: estado compartilhado, incluindo autenticação.
- `routes/`: definição de rotas e proteção de acesso.
- `services/api.ts`: comunicação HTTP com a API.
- `styles/`: estilos globais; estilos específicos ficam junto às páginas/componentes conforme o padrão atual.

### Backend
- `modules/auth/`: cadastro, login e autenticação.
- `modules/education/`: etapas, anos/séries, matérias e conteúdo educacional.
- `modules/attempts/`: tentativas, respostas, resultados, histórico e conquistas.
- `plugins/`: integração de plugins do Fastify.

### Persistência
- `prisma/schema.prisma`: modelos, relações, enums e restrições.
- `prisma/migrations/`: histórico versionado de alterações do banco.
- `prisma/seed.ts` e `prisma/question-seeds/`: carga inicial e conjuntos de questões.

## Convenções importantes
- Respeitar a arquitetura modular que já existe.
- Reutilizar `api.ts` no frontend; evitar criar uma segunda camada HTTP sem necessidade.
- Manter validação de entrada no backend com os schemas já adotados.
- Manter autenticação/autorização no servidor; não confiar apenas em proteções visuais do frontend.
- Não expor hash de senha, tokens ou dados sensíveis nas respostas da API.
- Não editar arquivos gerados do Prisma manualmente.
- Não editar migrations já aplicadas para corrigir o passado. Criar uma nova migration para mudanças de schema.
- Não alterar `.env` nem imprimir seu conteúdo.

## Fluxo de uma tentativa
1. O frontend solicita a criação da tentativa para a matéria e ano/série selecionados.
2. O backend valida o usuário, a matéria e o modo solicitado.
3. A tentativa e os dados necessários para preservar a atividade são persistidos.
4. O frontend permite navegar pelas questões e enviar respostas.
5. O backend salva as respostas e calcula o resultado ao finalizar.
6. O resultado alimenta histórico e regras de conquistas.

Preservar o comportamento de snapshots, ordem e alternativas já implementado. Antes de modificar o fluxo, inspecionar os serviços e modelos existentes.

## Verificações
Executar os scripts definidos nos `package.json` de cada aplicação. No mínimo, para mudanças relevantes:
- Backend: build TypeScript.
- Frontend: build TypeScript/Vite.
- Banco: validar schema e gerar Prisma Client quando houver alteração de schema.
- Testes automatizados existentes e testes manuais do fluxo afetado.

Não inventar nomes de scripts. Conferir `package.json` antes de executar.
