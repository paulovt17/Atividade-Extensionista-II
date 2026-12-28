# 🎓 Quiz Educacional

**Aprender pode ser mais acessível, interessante e motivador.**

O Quiz Educacional é uma plataforma de aprendizagem desenvolvida como projeto acadêmico, com o propósito de contribuir para a democratização do acesso à educação e oferecer uma alternativa de estudo para pessoas que não possuem condições de acessar recursos educacionais de qualidade, mas desejam ampliar seus conhecimentos e melhorar seu desempenho escolar.

A proposta é transformar o aprendizado em uma experiência mais dinâmica e acessível, utilizando questionários interativos, simulados e um sistema de conquistas para incentivar os usuários a continuarem estudando.

---

## 💡 Nossa proposta

A educação de qualidade ainda não está igualmente acessível a todos. Muitos estudantes enfrentam dificuldades para encontrar materiais de estudo, plataformas adequadas ou métodos de aprendizagem que despertem seu interesse.

Além disso, ambientes educacionais tradicionais frequentemente apresentam interfaces repetitivas e pouco estimulantes, o que pode tornar a experiência de estudo cansativa para pessoas que já possuem dificuldades de aprendizagem ou pouca motivação.

Pensando nisso, nasceu o Quiz Educacional.

Nosso objetivo é oferecer uma plataforma que se distancie dos modelos visuais educacionais convencionais, adotando uma identidade moderna, elegante e intuitiva, sem abrir mão da organização e da seriedade necessárias para uma ferramenta de aprendizagem.

Acreditamos que estudar não precisa ser uma experiência monótona. Por isso, buscamos aproximar a aprendizagem da dinâmica de um jogo, incentivando o estudante a testar seus conhecimentos, reconhecer seus erros, compreender suas dificuldades e evoluir continuamente.

## 🎯 Objetivos do projeto

- **Democratizar o acesso ao aprendizado:** oferecer uma ferramenta gratuita de apoio aos estudos.
- **Incentivar a autonomia:** permitir que cada usuário estude e pratique no próprio ritmo.
- **Aprender por tentativa e erro:** utilizar perguntas, respostas e explicações para transformar erros em oportunidades de aprendizagem.
- **Preparar para avaliações:** simular a dinâmica de provas e avaliações escolares.
- **Estimular a continuidade dos estudos:** utilizar conquistas e recompensas para reconhecer o progresso dos usuários.
- **Valorizar a experiência do usuário:** oferecer uma interface moderna, intuitiva e visualmente agradável.

## 📚 Como funciona?

O Quiz Educacional utiliza como referência a **Base Nacional Comum Curricular (BNCC)** para organizar os conteúdos e desenvolver questões compatíveis com as etapas escolares.

A plataforma é dividida em três etapas:

- Ensino Fundamental I — 1º ao 5º ano.
- Ensino Fundamental II — 6º ao 9º ano.
- Ensino Médio — 1ª à 3ª série.

Cada etapa disponibiliza disciplinas e atividades correspondentes ao respectivo nível de ensino.

### 📝 Modos de aprendizagem

**Treino**

Um ambiente de prática no qual o estudante pode responder às questões, navegar livremente entre elas e consultar as explicações para compreender melhor o conteúdo.

**Teste**

Uma experiência semelhante a uma avaliação escolar, com tempo individual para responder cada questão e acompanhamento do desempenho ao final da atividade.

**Teste Final**

Um simulado geral com questões de diferentes disciplinas da etapa escolar selecionada, permitindo avaliar o desempenho de maneira mais abrangente.

### 🏆 Sistema de conquistas

Para tornar a experiência mais motivadora, a plataforma conta com um sistema de conquistas.

Os usuários podem desbloquear reconhecimentos ao alcançar determinados resultados nas atividades. As conquistas incentivam a dedicação, valorizam o progresso e tornam a evolução nos estudos mais perceptível.

### 📊 Histórico de desempenho

O usuário também pode consultar suas atividades anteriores, acompanhar resultados e observar sua evolução ao longo do tempo.

Dessa forma, a plataforma não se limita a apresentar perguntas e respostas: ela oferece recursos para que o estudante acompanhe sua própria trajetória de aprendizagem.

---

## Instalação e execução

### Pré-requisitos

Antes de começar, instale:

- [Node.js 24](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- npm (incluído na instalação do Node.js)

### 1. Clonar o repositório

```bash
git clone https://github.com/paulovt17/Atividade-Extensionista-II.git quiz-educacional
cd quiz-educacional
```

### 2. Iniciar o banco de dados

Na raiz do projeto, entre na pasta `database` e inicie o PostgreSQL:

```bash
cd database
docker compose up -d
```

O projeto utiliza PostgreSQL 17, executado em um container Docker, com a porta 5432 e volume persistente para armazenamento dos dados.

Depois, volte para a raiz do projeto:
cd ..

### 3. Configurar o backend

Entre na pasta do backend:

```bash
cd backend
npm install
```

Crie um arquivo `.env` baseado no `.env.example` e configure as variáveis necessárias:

- `DATABASE_URL`: endereço de conexão com o PostgreSQL.
- `JWT_SECRET`: chave secreta utilizada na autenticação.
- `PORT`: porta do servidor backend.
- `NODE_ENV`: ambiente de execução.
- `FRONTEND_URL`: endereço de origem permitido para comunicação com o frontend.

Não compartilhe o arquivo `.env` nem publique suas credenciais.

### 4. Preparar o banco de dados

Ainda dentro da pasta `backend`, execute:

```bash
npx prisma migrate deploy
```

Em seguida, cadastre as etapas escolares, matérias, anos/séries e conquistas:

```bash
npm run seed
```

Para carregar o banco de questões:

```bash
npm run seed:questions
```

### 5. Iniciar o backend

Em ambiente de desenvolvimento:

```bash
npm run dev
```

O servidor será iniciado na porta configurada no arquivo `.env` (3333 por padrão).

### 6. Configurar e iniciar o frontend

Abra outro terminal, volte à raiz do projeto e entre na pasta do frontend:

```bash
cd frontend
npm install
```

Crie o arquivo `.env` com base no `.env.example` e configure:

- `VITE_API_URL`: endereço da API do backend.

No ambiente local, o valor padrão é `http://localhost:3333`.

Depois execute:

```bash
npm run dev
```

O Vite disponibilizará o endereço local exibido no terminal, normalmente:

```text
http://localhost:5173
```

### 7. Gerar a versão de produção

Na raiz do projeto, execute os comandos:

```bash
# Backend
cd backend
npm run build

# Frontend
cd ../frontend
npm run build
```

Os arquivos compilados do frontend ficam na pasta `frontend/dist`.
O backend gera seus arquivos compilados na pasta backend/dist.

**Observação:** a execução local exige o PostgreSQL ativo e as variáveis de ambiente corretamente configuradas. O carregamento das questões depende da disponibilidade dos arquivos de seed correspondentes.

## 🛠️ Tecnologias utilizadas

O projeto foi desenvolvido utilizando tecnologias modernas de desenvolvimento web, com separação entre frontend e backend.

### Frontend
- React
- TypeScript
- Vite
- SCSS
- React Router

### Backend
- Node.js
- Fastify
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT para autenticação
- Argon2 para proteção de senhas

### Infraestrutura e ferramentas
- Docker
- Git
- npm

---

## ⚙️ Funcionalidades

- Cadastro e autenticação de usuários.
- Navegação por etapas e anos escolares.
- Conteúdos organizados por disciplina.
- Questões de múltipla escolha.
- Atividades de treino e teste.
- Simulados gerais por etapa escolar.
- Cronômetro individual por questão nos testes.
- Explicações para auxiliar na compreensão das respostas.
- Resultados e indicadores de desempenho.
- Histórico de atividades.
- Sistema de conquistas e recompensas.
- Interface responsiva.

---

## 🚀 Objetivo social

Mais do que desenvolver uma aplicação web, o Quiz Educacional representa uma iniciativa acadêmica que busca utilizar a tecnologia como instrumento de transformação social.

O projeto parte da ideia de que o acesso ao conhecimento não deveria depender exclusivamente da condição financeira do estudante.

Queremos contribuir para que pessoas que possuem menos oportunidades encontrem na tecnologia uma ferramenta complementar de estudo, preparação e desenvolvimento pessoal.

A plataforma não pretende substituir professores, escolas ou outras formas de ensino. Sua finalidade é oferecer mais uma possibilidade de aprendizagem, acessível e motivadora.

**Acreditamos que todo estudante merece a oportunidade de aprender, evoluir e descobrir seu próprio potencial.**

---

## 🎓 Sobre o projeto

O Quiz Educacional foi desenvolvido como parte de uma atividade acadêmica de extensão do curso de **Análise e Desenvolvimento de Sistemas**, unindo conhecimentos de desenvolvimento de software a uma proposta de impacto educacional e social.

O desenvolvimento envolveu planejamento, modelagem de dados, implementação de funcionalidades, construção da interface e organização de conteúdos educacionais.

---

```markdown
---

## 🔒 Política de privacidade

A plataforma disponibiliza uma Política de Privacidade com informações sobre os dados pessoais utilizados, suas finalidades, medidas de segurança e direitos dos usuários.

Acesse a página `/privacidade` diretamente pela plataforma.

## 📄 Licença e uso

Este projeto foi desenvolvido para fins acadêmicos e educacionais.

A disponibilização do código neste repositório não representa, por si só, a concessão de uma licença aberta de uso, modificação ou redistribuição.

---

**Quiz Educacional — Conhecimento ao seu alcance.**
