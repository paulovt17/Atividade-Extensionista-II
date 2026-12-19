# Quiz Educacional — Contexto do Projeto

## Objetivo
Aplicação educacional em formato de quiz/simulado, alinhada à BNCC, para apoiar estudantes no estudo de conteúdos escolares. O projeto é uma atividade extensionista e deve priorizar clareza, acessibilidade, aprendizagem e explicações didáticas.

## Stack atual
- **Backend:** Node.js 24, Fastify, TypeScript.
- **Banco/ORM:** PostgreSQL 17 (Docker) e Prisma 7.10.1.
- **Frontend:** React, Vite, TypeScript e SCSS.
- **Autenticação:** JWT em cookie, `@fastify/cookie`, `@fastify/jwt` e Argon2.
- **Comunicação frontend/backend:** `fetch` com `credentials: "include"` por meio de `frontend/src/services/api.ts`.

## Estrutura conhecida
```text
quiz-educacional/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── seed.ts
│   │   └── question-seeds/
│   └── src/
│       ├── modules/
│       │   ├── attempts/
│       │   ├── auth/
│       │   └── education/
│       └── plugins/
├── database/
│   └── docker-compose.yml
├── docs/
└── frontend/
    └── src/
        ├── contexts/
        ├── pages/
        ├── routes/
        ├── services/
        └── styles/
```

A estrutura acima é um mapa de referência, não uma autorização para mover ou renomear arquivos. Antes de alterar caminhos, confira a estrutura real do repositório.

## Funcionalidades já implementadas
- Cadastro, login e proteção de rotas.
- Navegação por etapas, anos/séries e matérias.
- Criação e execução de tentativas de treino e teste.
- Salvamento de respostas e finalização de tentativas.
- Resultado e histórico de atividades.
- Exclusão de tentativas concluídas no histórico.
- Sistema de conquistas por matéria e medalha por ano.

O estado exato deve ser confirmado pelo código e pelos testes existentes antes de iniciar uma alteração. Não reimplemente funcionalidades que já existem.

## Regras pedagógicas e de produto
- Cada ano/série possui seu próprio conjunto de questões. Nunca misturar questões de anos diferentes.
- Não incluir Arte, Educação Física ou Ensino Religioso.
- Cada combinação matéria + ano/série terá 30 questões.
- Uma atividade utiliza uma seleção de questões desse conjunto (a regra atual do sistema deve ser preservada).
- Cada questão deve ter enunciado, cinco alternativas, uma resposta correta, explicação didática, dificuldade e tempo de resposta.
- O conteúdo deve ser adequado à etapa escolar e referenciado à BNCC quando aplicável.

## Modos de atividade
### Treino
- Navegação livre entre as questões.
- Permite correção, visualização da resposta correta e explicação.
- Não exige cronômetro.

### Teste
- Navegação livre entre as questões.
- Cronômetro individual por questão; não há cronômetro global.
- Ao expirar o tempo, a questão é encerrada, mas o sistema não avança automaticamente.
- Não revelar gabarito durante a execução do teste.

## Conquistas
- A conquista de uma matéria exige pelo menos 70% no Treino **e** no Teste daquela matéria e daquele ano/série.
- A medalha do ano exige todas as conquistas de matérias daquele ano/série.
- Conquistas devem permanecer registradas mesmo que uma tentativa seja removida do histórico.

## Ambiente local conhecido
- PostgreSQL 17 em container Docker `quiz_postgres`.
- Banco `quiz_educacional`, usuário `quiz_user`, porta `5432`.
- Backend na porta `3333`; frontend Vite normalmente na `5173`.
- Não colocar credenciais, tokens ou conteúdo de `.env` na documentação, nos prompts ou em commits.

## Forma de trabalho
1. Entender o comportamento atual antes de editar.
2. Fazer uma mudança pequena e delimitada.
3. Explicar quais arquivos serão alterados e por quê.
4. Implementar sem reescrever módulos não relacionados.
5. Executar build e testes relevantes.
6. Apresentar o resultado e eventuais pendências.

Este documento é a referência de contexto do projeto. Quando o código divergir dele, sinalize a divergência e proponha atualizar a documentação; não force o código a seguir uma descrição desatualizada.
