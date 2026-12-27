
import { Link } from "react-router-dom";
import "./Fundamental1.scss";

type Segment = "fundamental-1" | "fundamental-2" | "ensino-medio";

interface FundamentalProps {
  segment?: Segment;
}

function Fundamental1({ segment = "fundamental-1" }: FundamentalProps) {
  const years =
    segment === "fundamental-1"
      ? [
          { number: 1, label: "1º ano" },
          { number: 2, label: "2º ano" },
          { number: 3, label: "3º ano" },
          { number: 4, label: "4º ano" },
          { number: 5, label: "5º ano" },
        ]
      : segment === "fundamental-2"
        ? [
          { number: 6, label: "6º ano" },
          { number: 7, label: "7º ano" },
          { number: 8, label: "8º ano" },
          { number: 9, label: "9º ano" },
        ]
        : [
          { number: 1, label: "1ª série", code: "1-serie" },
          { number: 2, label: "2ª série", code: "2-serie" },
          { number: 3, label: "3ª série", code: "3-serie" },
        ];

  return (
    <main className="fundamental-page">
      <header className="fundamental-header">
        <Link to="/" className="fundamental-back">
          ← Voltar para Home
        </Link>

        <img
          src="/logo-quiz-educacional.svg"
          alt="Quiz Educacional"
          className="fundamental-logo"
        />
      </header>

      <section className="fundamental-content">
        <div className="fundamental-intro">
          <span className="fundamental-eyebrow">
            {segment === "fundamental-1"
              ? "ENSINO FUNDAMENTAL 1"
              : segment === "fundamental-2"
                ? "ENSINO FUNDAMENTAL 2"
                : "ENSINO MÉDIO"}
          </span>

          <h1>Escolha seu ano escolar</h1>

          <p>
            Selecione o ano que você está estudando para
            acessar as matérias e começar a praticar.
          </p>
        </div>

        <div className="fundamental-years">
          {years.map((year) => {
            const yearPath = "code" in year ? year.code : year.number;

            return (
              <Link
                to={`/${segment}/${yearPath}`}
                className="year-card"
                key={yearPath}
              >
                <span className="year-card-icon">📚</span>

                <h2>{year.label}</h2>

                <p>Ver matérias</p>

                <span className="year-card-arrow">→</span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Fundamental1;
