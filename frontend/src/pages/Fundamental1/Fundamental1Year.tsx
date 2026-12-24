
import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import { api } from "../../services/api";
import "./Fundamental1Year.scss";

interface Subject {
  id: string;
  name: string;
  code: string;
}

interface GradeResponse {
  grade: {
    id: string;
    name: string;
    code: string;
    stage: {
      name: string;
      code: string;
    };
  };
  subjects: Subject[];
}

const subjectDetails: Record<
  string,
  { icon: string; description: string }
> = {
  portugues: {
    icon: "📖",
    description: "Leitura, interpretação de textos e gramática.",
  },
  matematica: {
    icon: "🔢",
    description: "Números, operações e raciocínio lógico.",
  },
  ciencias: {
    icon: "🔬",
    description: "Natureza, corpo humano e meio ambiente.",
  },
  historia: {
    icon: "🏛️",
    description: "Sociedades, tempos históricos e transformações.",
  },
  geografia: {
    icon: "🌎",
    description: "Espaço, território, população e paisagens.",
  },
  fisica: {
    icon: "⚛️",
    description: "Movimento, energia, matéria e fenômenos físicos.",
  },
  quimica: {
    icon: "🧪",
    description: "Substâncias, reações e transformações da matéria.",
  },
  biologia: {
    icon: "🧬",
    description: "Seres vivos, células, genética e ecologia.",
  },
  sociologia: {
    icon: "👥",
    description: "Sociedade, culturas, instituições e relações sociais.",
  },
  filosofia: {
    icon: "💭",
    description: "Conhecimento, ética, política e pensamento crítico.",
  },
  ingles: {
    icon: "🌐",
    description: "Leitura, escrita, comunicação e vocabulário em inglês.",
  },
};

type Segment = "fundamental-1" | "fundamental-2" | "ensino-medio";

interface Fundamental1YearProps {
  segment?: Segment;
}

function Fundamental1Year({ segment = "fundamental-1" }: Fundamental1YearProps) {
  const { ano, serie } = useParams();
  const anoOuSerie = ano ?? serie;

  const gradeNumber = segment === "ensino-medio" ? null : Number(anoOuSerie);

  const gradeCode =
    anoOuSerie &&
    ((segment === "fundamental-1" && /^[1-5]$/.test(anoOuSerie)) ||
      (segment === "fundamental-2" && /^[6-9]$/.test(anoOuSerie)) ||
      (segment === "ensino-medio" && /^1-serie$|^2-serie$|^3-serie$/.test(anoOuSerie)))
      ? (segment === "ensino-medio" ? anoOuSerie : `${gradeNumber}-ano`)
      : null;

  const [data, setData] = useState<GradeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!gradeCode) {
      setLoading(false);
      return;
    }

    let active = true;

    async function loadSubjects() {
      try {
        setLoading(true);
        setError("");

        const response = await api<GradeResponse>(
          `/education/grades/${gradeCode}/subjects`
        );

        if (active) {
          setData(response);
        }
      } catch (error) {
        if (active) {
          setError(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar as matérias."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSubjects();

    return () => {
      active = false;
    };
  }, [gradeCode]);

  if (!gradeCode) {
    return <Navigate to={`/${segment}`} replace />;
  }

  return (
    <main className="fundamental-page">
      <header className="fundamental-header">
        <Link to={`/${segment}`} className="fundamental-back">
          ← Voltar para os anos
        </Link>

        <span>Quiz Educacional</span>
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

          <h1>
            {data
              ? data.grade.name
              : segment === "ensino-medio"
                ? anoOuSerie?.replace("-serie", "ª série")
                : `${gradeNumber}º ano`}
          </h1>

          <p>
            Escolha uma matéria para acessar as atividades e
            começar a aprender.
          </p>
        </div>

        {loading && (
          <p className="subjects-message">
            Carregando matérias...
          </p>
        )}

        {!loading && error && (
          <div className="subjects-error">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Tentar novamente
            </button>
          </div>
        )}

        {!loading && !error && data && (
          <div className="fundamental-subjects">
            {data.subjects.map((subject) => {
              const details = subjectDetails[subject.code];

              return (
                <Link
                  to={`/${segment}/${anoOuSerie}/${subject.code}`}
                  className="subject-card"
                  key={subject.id}
                >
                  <span className="subject-card-icon">
                    {details?.icon ?? "📚"}
                  </span>

                  <h2>{subject.name}</h2>

                  <p>
                    {details?.description ??
                      "Conteúdos e atividades desta matéria."}
                  </p>

                  <span className="subject-card-status">
                    Acessar matéria →
                  </span>
                </Link>
              );
            })}
          </div>
        )}

        {!loading && !error && data?.subjects.length === 0 && (
          <p className="subjects-message">
            Ainda não existem matérias cadastradas para este ano.
          </p>
        )}
      </section>
    </main>
  );
}

export default Fundamental1Year;
