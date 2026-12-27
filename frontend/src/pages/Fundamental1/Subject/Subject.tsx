
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";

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

interface ProgressResponse {
  grade: {
    name: string;
    code: string;
  };
  subject: {
    name: string;
    code: string;
  };
  threshold: number;
  training: {
    attempts: number;
    bestScore: number | null;
    passed: boolean;
  };
  test: {
    attempts: number;
    bestScore: number | null;
    passed: boolean;
  };
  achievement: {
    unlocked: boolean;
    achievedAt: string | null;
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
  historia: {
    icon: "🏛️",
    description: "Conheça sociedades, acontecimentos e processos históricos.",
  },
  geografia: {
    icon: "🌎",
    description: "Estude território, população, natureza e paisagens.",
  },
  fisica: {
    icon: "⚛️",
    description: "Estude movimento, energia e fenômenos físicos.",
  },
  quimica: {
    icon: "🧪",
    description: "Estude substâncias, transformações e reações.",
  },
  biologia: {
    icon: "🧬",
    description: "Estude seres vivos, células, genética e ecologia.",
  },
  sociologia: {
    icon: "👥",
    description: "Estude sociedade, cultura e relações sociais.",
  },
  filosofia: {
    icon: "💭",
    description: "Estude conhecimento, ética e pensamento crítico.",
  },
  ingles: {
    icon: "🌐",
    description: "Estude leitura, escrita e comunicação em inglês.",
  },
};

interface StartAttemptResponse {
  message: string;
  attempt: {
    id: string;
    mode: "TRAINING" | "TEST";
    status: string;
    totalQuestions: number;
    startedAt: string;
    questions: {
      id: string;
      displayOrder: number;
    }[];
  };
}

type Segment = "fundamental-1" | "fundamental-2" | "ensino-medio";

interface SubjectProps {
  segment?: Segment;
}

function Subject({ segment = "fundamental-1" }: SubjectProps) {
  const { ano, serie, materia } = useParams();
  const anoOuSerie = ano ?? serie;
  const navigate = useNavigate();

  const [startingMode, setStartingMode] = useState<
    "TRAINING" | "TEST" | null
  >(null);

  const [startError, setStartError] = useState("");

  const gradeCode =
    anoOuSerie &&
    ((segment === "fundamental-1" && /^[1-5]$/.test(anoOuSerie)) ||
      (segment === "fundamental-2" && /^[6-9]$/.test(anoOuSerie)) ||
      (segment === "ensino-medio" && /^1-serie$|^2-serie$|^3-serie$/.test(anoOuSerie)))
      ? (segment === "ensino-medio" ? anoOuSerie : `${anoOuSerie}-ano`)
      : null;

  const subjectCode =
    materia && /^[a-z-]+$/.test(materia) ? materia : null;

  const [data, setData] = useState<SubjectResponse | null>(null);
  const [progress, setProgress] = useState<ProgressResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [progressLoading, setProgressLoading] = useState(true);

  const [error, setError] = useState("");
  const [progressError, setProgressError] = useState("");

  useEffect(() => {
    if (!gradeCode || !subjectCode) {
      setLoading(false);
      setProgressLoading(false);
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

    async function loadProgress() {
      try {
        setProgressLoading(true);
        setProgressError("");

        const response = await api<ProgressResponse>(
          `/education/grades/${gradeCode}/subjects/${subjectCode}/progress`
        );

        if (active) {
          setProgress(response);
        }
      } catch (error) {
        if (active) {
          setProgressError(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar seu progresso."
          );
        }
      } finally {
        if (active) {
          setProgressLoading(false);
        }
      }
    }

    loadSubject();
    loadProgress();

    return () => {
      active = false;
    };
  }, [gradeCode, subjectCode]);

  async function startAttempt(mode: "TRAINING" | "TEST") {
    if (!gradeCode || !subjectCode || startingMode) return;

    try {
      setStartingMode(mode);
      setStartError("");

      const response = await api<StartAttemptResponse>(
        `/education/grades/${gradeCode}/subjects/${subjectCode}/attempts`,
        {
          method: "POST",
          body: JSON.stringify({ mode }),
        }
      );

      navigate(
        `/${segment}/${anoOuSerie}/${materia}/atividade/${response.attempt.id}`
      );
    } catch (error) {
      setStartError(
        error instanceof Error
          ? error.message
          : "Não foi possível iniciar a atividade."
      );
    } finally {
      setStartingMode(null);
    }
  }

  if (!gradeCode) {
    return <Navigate to={`/${segment}`} replace />;
  }

  if (!subjectCode) {
    return <Navigate to={`/${segment}/${anoOuSerie}`} replace />;
  }

  const details = subjectDetails[subjectCode];

  function formatScore(score: number | null) {
    return score === null ? "—" : `${Number(score).toFixed(1)}%`;
  }

  function formatDate(date: string | null) {
    if (!date) return "";

    return new Date(date).toLocaleDateString("pt-BR");
  }

  return (
    <main className="subject-page">
      <header className="subject-header">
        <Link
          to={`/${segment}/${anoOuSerie}`}
          className="subject-back"
        >
          ← Voltar para matérias
        </Link>

        <img
          src="/logo-quiz-educacional.svg"
          alt="Quiz Educacional"
          className="subject-header-logo"
        />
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
                {data.grade.stage.name.toUpperCase()} •{" "}
                {data.grade.name.toUpperCase()}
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

                <button
                  className="mode-status"
                  onClick={() => startAttempt("TRAINING")}
                  disabled={startingMode !== null}
                >
                  {startingMode === "TRAINING"
                    ? "Preparando atividade..."
                    : "Começar treino"}
                </button>
              </article>

              <article className="mode-card">
                <span className="mode-icon">⏱️</span>

                <h2>Modo Teste</h2>

                <p>
                  Teste seus conhecimentos com tempo limitado,
                  acompanhe seu desempenho e veja seu resultado
                  ao final.
                </p>

                <button
                  className="mode-status"
                  onClick={() => startAttempt("TEST")}
                  disabled={startingMode !== null}
                >
                  {startingMode === "TEST"
                    ? "Preparando atividade..."
                    : "Começar teste"}
                </button>
              </article>
            </div>
            
            {startError && (
              <div className="subject-error">
                <p>{startError}</p>
              </div>
            )}

            <section className="subject-progress">
              <div className="progress-heading">
                <h2>Seu progresso</h2>
                <p>
                  Acompanhe seu desempenho nesta matéria.
                </p>
              </div>
              <Link
                to="/historico"
                className="subject-history-link"
              >
                📋 Consultar meu histórico
              </Link>

              {progressLoading && (
                <p className="subject-message">
                  Carregando seu progresso...
                </p>
              )}

              {!progressLoading && progressError && (
                <div className="subject-error">
                  <p>{progressError}</p>
                  <button onClick={() => window.location.reload()}>
                    Tentar novamente
                  </button>
                </div>
              )}

              {!progressLoading && !progressError && progress && (
                <>
                  <div className="progress-cards">
                    <article className="progress-card">
                      <span className="progress-card-icon">📚</span>
                      <h3>Treino</h3>

                      <p>
                        Tentativas:{" "}
                        <strong>{progress.training.attempts}</strong>
                      </p>

                      <p>
                        Melhor resultado:{" "}
                        <strong>
                          {formatScore(progress.training.bestScore)}
                        </strong>
                      </p>

                      <span
                        className={
                          progress.training.passed
                            ? "progress-status approved"
                            : "progress-status pending"
                        }
                      >
                        {progress.training.passed
                          ? "Aprovado"
                          : "Meta não atingida"}
                      </span>
                    </article>

                    <article className="progress-card">
                      <span className="progress-card-icon">⏱️</span>
                      <h3>Teste</h3>

                      <p>
                        Tentativas:{" "}
                        <strong>{progress.test.attempts}</strong>
                      </p>

                      <p>
                        Melhor resultado:{" "}
                        <strong>
                          {formatScore(progress.test.bestScore)}
                        </strong>
                      </p>

                      <span
                        className={
                          progress.test.passed
                            ? "progress-status approved"
                            : "progress-status pending"
                        }
                      >
                        {progress.test.passed
                          ? "Aprovado"
                          : "Meta não atingida"}
                      </span>
                    </article>
                  </div>

                  <article className="subject-achievement">
                    <span className="achievement-icon">
                      {progress.achievement.unlocked ? "🏆" : "🔒"}
                    </span>

                    <div>
                      <h3>
                        Conquista de {data.subject.name}
                      </h3>

                      <p>
                        Alcance pelo menos {progress.threshold}% no
                        Treino e no Teste para desbloquear esta conquista.
                      </p>

                      <span
                        className={
                          progress.achievement.unlocked
                            ? "achievement-status unlocked"
                            : "achievement-status locked"
                        }
                      >
                        {progress.achievement.unlocked
                          ? "Conquista desbloqueada"
                          : "Conquista pendente"}
                      </span>

                      {progress.achievement.achievedAt && (
                        <p className="achievement-date">
                          Desbloqueada em{" "}
                          {formatDate(progress.achievement.achievedAt)}
                        </p>
                      )}
                    </div>
                  </article>
                </>
              )}
            </section>
          </>
        )}
      </section>
    </main>
  );
}

export default Subject;
