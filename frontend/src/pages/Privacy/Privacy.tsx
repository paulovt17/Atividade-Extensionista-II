
import { Link } from "react-router-dom";
import "./Privacy.scss";

function Privacy() {
  return (
    <main className="privacy-page">
      <header className="privacy-header">
        <Link to="/" className="privacy-brand">
          <img
            src="/logo-quiz-educacional.svg"
            alt="Quiz Educacional"
          />
        </Link>

        <Link to="/" className="privacy-back">
          Voltar ao início
        </Link>
      </header>

      <article className="privacy-container">
        <header className="privacy-title">
          <span>QUIZ EDUCACIONAL</span>
          <h1>Política de Privacidade</h1>
          <p>Última atualização: 28/12/2026</p>
        </header>

        <section>
          <h2>1. Apresentação</h2>
          <p>
            O Quiz Educacional é uma plataforma digital desenvolvida
            como parte de um projeto acadêmico de extensão, com
            finalidade educacional e social.
          </p>
          <p>
            Seu objetivo é ampliar as oportunidades de aprendizagem,
            oferecendo uma ferramenta para pessoas que desejam adquirir
            novos conhecimentos, revisar conteúdos escolares ou
            reforçar aquilo que já aprenderam.
          </p>
          <p>
            A plataforma utiliza atividades interativas, exercícios e
            simulados baseados em conteúdos da educação básica, tendo
            como referência a Base Nacional Comum Curricular (BNCC).
          </p>
          <p>
            Embora possa beneficiar especialmente estudantes em idade
            escolar, o Quiz Educacional não é destinado exclusivamente
            a crianças e adolescentes. Sua proposta é atender pessoas
            de diferentes idades interessadas em aprender e consolidar
            conhecimentos.
          </p>
          <p>
            Esta Política explica quais informações pessoais podem ser
            coletadas, como são utilizadas, armazenadas e protegidas,
            além de apresentar os direitos dos usuários conforme a Lei
            Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 —
            LGPD).
          </p>
        </section>

        <section>
          <h2>2. Responsável pelo tratamento dos dados</h2>
          <p>
            O Quiz Educacional é desenvolvido como parte de um projeto
            acadêmico de extensão. Sua administração técnica e
            operacional é realizada de forma independente pelo
            responsável pelo projeto.
          </p>
          <div className="privacy-contact">
            <p>
              <strong>Controlador dos dados pessoais:</strong>
              <br />
              Paulo Victor Teixeira Luz
            </p>
            <p>
              <strong>Projeto:</strong>
              <br />
              Quiz Educacional
            </p>
            <p>
              <strong>E-mail para assuntos relacionados à privacidade:</strong>
              <br />
              <a href="mailto:paulooteixeira013@gmail.com">
                paulooteixeira013@gmail.com
              </a>
            </p>
          </div>
          <p>
            O controlador é responsável pelas decisões referentes ao
            tratamento dos dados pessoais realizado pela plataforma,
            observando as disposições da LGPD.
          </p>
          <p>
            A instituição de ensino vinculada ao projeto possui
            caráter de acompanhamento acadêmico, não sendo responsável
            pela administração técnica da plataforma ou pelo tratamento
            de dados pessoais realizado de forma independente pelo
            controlador.
          </p>
        </section>

        <section>
          <h2>3. Dados pessoais tratados</h2>
          <p>
            Para permitir o funcionamento da plataforma, são tratados
            ou poderão ser tratados os seguintes dados:
          </p>
          <ul>
            <li>
              <strong>Dados cadastrais:</strong> nome e endereço de
              e-mail informados no cadastro.
            </li>
            <li>
              <strong>Dados de autenticação:</strong> senha armazenada
              em formato de hash criptográfico, sem armazenamento da
              senha original em texto puro.
            </li>
            <li>
              <strong>Dados de utilização:</strong> atividades
              realizadas, tentativas, respostas selecionadas, acertos,
              erros e desempenho.
            </li>
            <li>
              <strong>Dados de tempo:</strong> duração das atividades
              e tempo utilizado para responder às questões.
            </li>
            <li>
              <strong>Dados de progresso:</strong> conquistas,
              insígnias e resultados obtidos.
            </li>
            <li>
              <strong>Dados técnicos:</strong> registros de
              funcionamento e eventos do servidor, conforme a
              configuração dos serviços utilizados.
            </li>
          </ul>
        </section>

        <section>
          <h2>4. Finalidades do tratamento</h2>
          <p>Os dados são utilizados para:</p>
          <ul>
            <li>Criar e administrar contas de usuários.</li>
            <li>Permitir autenticação e acesso às funcionalidades.</li>
            <li>Registrar atividades e resultados dos simulados.</li>
            <li>Apresentar o histórico de desempenho.</li>
            <li>Controlar conquistas e progresso educacional.</li>
            <li>Manter a segurança e o funcionamento da plataforma.</li>
            <li>Identificar problemas técnicos e melhorar a experiência de utilização.</li>
          </ul>
          <p>
            O tratamento deverá ocorrer de acordo com as finalidades
            informadas e com as bases legais aplicáveis previstas na
            LGPD.
          </p>
        </section>

        <section>
          <h2>5. Armazenamento e segurança</h2>
          <p>
            As senhas são protegidas por meio de hash utilizando
            Argon2. Isso significa que a aplicação não armazena a senha
            original em texto puro.
          </p>
          <p>
            A autenticação utiliza um token JWT armazenado em cookie
            com configuração HttpOnly. O cookie possui validade de até
            sete dias, conforme a implementação atual.
          </p>
          <p>
            A aplicação utiliza mecanismos de autenticação para
            restringir o acesso às funcionalidades protegidas.
          </p>
          <p>
            São adotadas medidas técnicas de segurança compatíveis com
            a estrutura da plataforma. Entretanto, nenhum sistema
            conectado à internet pode garantir segurança absoluta
            contra todos os riscos.
          </p>
        </section>

        <section>
          <h2>6. Cookies</h2>
          <p>
            A plataforma utiliza um cookie denominado{" "}
            <code>quiz_token</code>, destinado à manutenção da
            autenticação do usuário.
          </p>
          <p>
            Esse cookie possui configuração HttpOnly e SameSite e,
            em ambiente de produção, a opção Secure, conforme a
            configuração do servidor.
          </p>
          <p>
            O cookie permite que o usuário permaneça autenticado
            durante o prazo de validade definido pela aplicação.
          </p>
        </section>

        <section>
          <h2>7. Compartilhamento de dados</h2>
          <p>
            A plataforma não possui, em sua implementação atual,
            ferramentas próprias de publicidade, rastreamento comercial
            ou analytics de terceiros.
          </p>
          <p>
            O funcionamento do serviço poderá envolver prestadores de
            hospedagem, infraestrutura e armazenamento necessários à
            operação, conforme os serviços escolhidos para publicação.
          </p>
          <p>
            Quando houver compartilhamento, ele deverá ser limitado
            ao necessário para a prestação desses serviços e observar
            a legislação aplicável.
          </p>
        </section>

        <section>
          <h2>8. Dados de crianças e adolescentes</h2>
          <p>
            O Quiz Educacional pode ser utilizado por pessoas de
            diferentes idades, incluindo crianças e adolescentes.
            Por esse motivo, o tratamento de dados de menores de idade
            deverá observar as disposições específicas da LGPD,
            especialmente seu artigo 14, e o princípio do melhor
            interesse da criança e do adolescente.
          </p>
          <p>
            Atualmente, o formulário de cadastro solicita nome,
            endereço de e-mail e senha, sem solicitar data de
            nascimento, documentos de identificação ou dados de
            responsáveis legais. A plataforma também não possui, nesta
            versão, um procedimento de verificação de idade ou de
            autorização de responsáveis.
          </p>
          <p>
            A ausência dessas informações no cadastro não dispensa
            o responsável pela plataforma de avaliar e cumprir as
            exigências legais aplicáveis ao tratamento de dados de
            crianças e adolescentes, inclusive quanto à base legal
            adequada e, quando exigido, ao consentimento específico
            e em destaque de pelo menos um dos responsáveis legais.
          </p>
          <p>
            O tratamento deverá considerar a proteção, a privacidade
            e o melhor interesse dos menores de idade. As medidas
            aplicáveis poderão ser atualizadas conforme a evolução
            da plataforma e as exigências legais.
          </p>
        </section>

        <section>
          <h2>9. Conservação e exclusão dos dados</h2>
          <p>
            Os dados poderão ser mantidos enquanto forem necessários
            para as finalidades educacionais e operacionais da
            plataforma ou para o cumprimento de obrigações legais.
          </p>
          <p>
            O usuário pode solicitar a exclusão da própria conta pela
            página Minha conta. Na implementação atual, a exclusão
            remove a conta e os registros relacionados, incluindo
            tentativas, respostas e conquistas vinculadas ao usuário.
          </p>
          <p>
            A exclusão não afeta conteúdos gerais da plataforma,
            como questões, matérias e conquistas disponíveis para
            todos os usuários.
          </p>
          <p>
            A conservação de eventuais registros técnicos ou cópias
            de segurança dependerá dos serviços de infraestrutura
            utilizados e deverá respeitar os prazos e as hipóteses
            legais aplicáveis.
          </p>
        </section>

        <section>
          <h2>10. Direitos dos titulares</h2>
          <p>
            Nos termos da LGPD, os titulares poderão exercer, conforme
            as condições legais aplicáveis, direitos como:
          </p>
          <ul>
            <li>Confirmação da existência de tratamento de dados.</li>
            <li>Acesso aos dados pessoais.</li>
            <li>Correção de dados incompletos, inexatos ou desatualizados.</li>
            <li>
              Anonimização, bloqueio ou eliminação de dados
              desnecessários ou tratados em desconformidade com a lei.
            </li>
            <li>Informações sobre o compartilhamento de dados.</li>
            <li>
              Revogação do consentimento, quando essa for a base legal
              utilizada.
            </li>
            <li>
              Eliminação dos dados tratados com base no consentimento,
              ressalvadas as hipóteses legais de conservação.
            </li>
          </ul>
          <p>
            As solicitações poderão ser encaminhadas pelo canal de
            contato indicado nesta política.
          </p>
        </section>

        <section>
          <h2>11. Alterações nesta política</h2>
          <p>
            Esta Política de Privacidade poderá ser atualizada para
            refletir alterações na plataforma, em seus procedimentos
            de tratamento de dados ou na legislação aplicável.
          </p>
          <p>
            A versão atualizada será disponibilizada nesta página,
            acompanhada da respectiva data de atualização.
          </p>
        </section>

        <section>
          <h2>12. Contato</h2>
          <p>
            Para dúvidas, solicitações ou questões relacionadas à
            privacidade e à proteção de dados pessoais, entre em
            contato:
          </p>
          <div className="privacy-contact">
            <p>
              <strong>Responsável:</strong>
              <br />
              Paulo Victor Teixeira Luz
            </p>
            <p>
              <strong>E-mail:</strong>
              <br />
              <a href="mailto:paulooteixeira013@gmail.com">
                paulooteixeira013@gmail.com
              </a>
            </p>
            <p>
              <strong>Projeto:</strong>
              <br />
              Quiz Educacional — Projeto de Extensão Acadêmica
            </p>
          </div>
        </section>

        <footer className="privacy-footer">
          <Link to="/">Voltar ao Quiz Educacional</Link>
        </footer>
      </article>
    </main>
  );
}

export default Privacy;
