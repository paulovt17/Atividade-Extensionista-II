
import { Link } from "react-router-dom";
import "./Fundamental1.scss";

type Segment = "fundamental-1" | "fundamental-2";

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
      : [
          { number: 6, label: "6º ano" },
          { number: 7, label: "7º ano" },
          { number: 8, label: "8º ano" },
          { number: 9, label: "9º ano" },
        ];

  return (
    <main className="fundamental-page">
      <header className="fundamental-header">
        <Link to="/" className="fundamental-back">
          ← Voltar para Home
        </Link>

        <span>Quiz Educacional</span>
      </header>

      <section className="fundamental-content">
        <div className="fundamental-intro">
          <span className="fundamental-eyebrow">
            {segment === "fundamental-1"
              ? "ENSINO FUNDAMENTAL 1"
              : "ENSINO FUNDAMENTAL 2"}
          </span>

          <h1>Escolha seu ano escolar</h1>

          <p>
            Selecione o ano que você está estudando para
            acessar as matérias e começar a praticar.
          </p>
        </div>

        <div className="fundamental-years">
          {years.map((year) => (
            <Link
              to={`/${segment}/${year.number}`}
              className="year-card"
              key={year.number}
            >
              <span className="year-card-icon">📚</span>

              <h2>{year.label}</h2>

              <p>Ver matérias</p>

              <span className="year-card-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Fundamental1;
