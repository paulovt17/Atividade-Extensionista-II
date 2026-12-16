
import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import { api } from "../../../services/api";
import "./Subject.scss";

interface SubjectResponse {
  grade: {
    id: string;
    name: string;
    code: string;
    stage: {
      name: string;
      code: string;
    };
  };
  subject: {
    id: string;
    name: string;
    code: string;
  };
}

const subjectDetails: Record<
  string,
  { icon: string; description: string }
> = {
  portugues: {
    icon: "📖",
    description: "Desenvolva suas habilidades de leitura, escrita e interpretação.",
  },
  matematica: {
    icon: "🔢",
    description: "Pratique números, operações e raciocínio lógico.",
  },
  ciencias: {
    icon: "🔬",
    description: "Explore a natureza, o corpo humano e o mundo ao seu redor.",
  },
};

function Subject() {
  const { ano, materia } = useParams();

  const gradeCode =
    ano && /^[1-5]$/.test(ano) ? `${ano}-ano` : null;

  const subjectCode =
    materia && /^[a-z-]+$/.test(materia) ? materia : null;

  const [data, setData] = useState<SubjectResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!gradeCode || !subjectCode) {
      setLoading(false);
      return;
    }

    let active = true;

    async function loadSubject() {
      try {
        setLoading(true);
        setError("");

        const response = await api<SubjectResponse>(
          `/education/grades/${gradeCode}/subjects/${subjectCode}`
        );

        if (active) {
          setData(response);
        }
      } catch (error) {
        if (active) {
          setError(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar a matéria."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSubject();

    return () => {
      active = false;
    };
  }, [gradeCode, subjectCode]);

  if (!gradeCode) {
    return <Navigate to="/fundamental-1" replace />;
  }

  if (!subjectCode) {
    return <Navigate to={`/fundamental-1/${ano}`} replace />;
  }

  const details = subjectDetails[subjectCode];

  return (
    <main className="subject-page">
      <header className="subject-header">
        <Link
          to={`/fundamental-1/${ano}`}
          className="subject-back"
        >
          ← Voltar para matérias
        </Link>

        <span>Quiz Educacional</span>
      </header>

      <section className="subject-content">
        {loading && (
          <p className="subject-message">
            Carregando matéria...
          </p>
        )}

        {!loading && error && (
          <div className="subject-error">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Tentar novamente
            </button>
          </div>
        )}

        {!loading && !error && data && (
          <>
            <div className="subject-intro">
              <span className="subject-eyebrow">
                {data.grade.stage.name.toUpperCase()} • {data.grade.name.toUpperCase()}
              </span>

              <span className="subject-icon">
                {details?.icon ?? "📚"}
              </span>

              <h1>{data.subject.name}</h1>

              <p>
                {details?.description ??
                  "Escolha uma atividade para começar a aprender."}
              </p>
            </div>

            <div className="subject-modes">
              <article className="mode-card">
                <span className="mode-icon">📚</span>

                <h2>Modo Treino</h2>

                <p>
                  Aprenda no seu ritmo, confira as respostas
                  corretas e leia explicações para compreender
                  cada questão.
                </p>

                <span className="mode-status">
                  Em desenvolvimento
                </span>
              </article>

              <article className="mode-card">
                <span className="mode-icon">⏱️</span>

                <h2>Modo Teste</h2>

                <p>
                  Teste seus conhecimentos com tempo limitado,
                  acompanhe seu desempenho e veja seu resultado
                  ao final.
                </p>

                <span className="mode-status">
                  Em desenvolvimento
                </span>
              </article>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default Subject;
