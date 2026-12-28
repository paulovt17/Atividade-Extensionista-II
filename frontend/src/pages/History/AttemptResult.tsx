import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { api } from "../../services/api";
import "./AttemptResult.scss";

interface AttemptResultData {
  id: string;
  mode: "TRAINING" | "TEST" | "GENERAL_TEST";
  status: "IN_PROGRESS" | "COMPLETED" | "EXPIRED";
  grade: {
    name: string;
    code: string;
  };
  subject: {
    name: string;
    code: string;
  } | null;
  totalQuestions: number;
  answeredQuestions: number;
  unansweredQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  scorePercentage: number | null;
  averageTimeSeconds: number | null;
  durationSeconds: number | null;
  startedAt: string | null;
  completedAt: string | null;
}

interface TrainingReviewQuestion {
  id: string;
  number: number;
  statement: string;
  status: "CORRECTED" | "UNANSWERED";
  selectedOption: {
    text: string;
  } | null;
  isCorrect: boolean;
  correctOption: {
    text: string;
  } | null;
  explanation: string | null;
  referenceUrl: string | null;
}

interface AttemptResultResponse {
  result: AttemptResultData;
  questions?: TrainingReviewQuestion[];
}

function formatDate(date: string | null) {
  if (!date) return "Não disponível";
  return new Date(date).toLocaleString("pt-BR");
}

function formatDuration(seconds: number | null) {
  if (seconds === null) return "Não disponível";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}min ${remainingSeconds}s`;
}

function getModeLabel(mode: AttemptResultData["mode"]) {
  if (mode === "TRAINING") return "Treino";
  if (mode === "TEST") return "Teste";
  return "Teste geral";
}

function AttemptResult() {
  const { attemptId } = useParams();
  const [result, setResult] = useState<AttemptResultData | null>(null);
  const [questions, setQuestions] = useState<TrainingReviewQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const invalidAttempt = !attemptId;

  useEffect(() => {
    if (!attemptId) return;

    let cancelled = false;

    async function loadResult() {
      try {
        setLoading(true);
        setError("");

        

        const response = await api<AttemptResultResponse>(
          `/education/attempts/${attemptId}/result`
        );

        if (!cancelled) {
          setResult(response.result);
          setQuestions(response.questions ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar o resultado."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadResult();

    return () => {
      cancelled = true;
    };
  }, [attemptId]);

  return (
    <main className="attempt-result-page">
      <header className="attempt-result-header">
        <Link to="/historico" className="attempt-result-back">
          ← Voltar ao histórico
        </Link>
        <h1>Resultado da atividade</h1>
      </header>

      <section className="attempt-result-content">
        {invalidAttempt && (
          <p className="attempt-result-error" role="alert">
            Atividade não encontrada.
          </p>
        )}
        {loading && (
          <p className="attempt-result-message">Carregando resultado...</p>
        )}

        {error && !invalidAttempt && (
          <p className="attempt-result-error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && result && (
          <>
            <div className="attempt-result-summary">
              <div>
                <span className="attempt-result-mode">
                  {getModeLabel(result.mode)}
                </span>
                <h2>{result.subject?.name ?? "Teste geral"}</h2>
                <p>{result.grade.name}</p>
              </div>

              <strong className="attempt-result-score">
                {Number(result.scorePercentage ?? 0).toFixed(1)}%
              </strong>
            </div>

            <div className="attempt-result-grid">
              <div>
                <strong>{result.correctAnswers}</strong>
                <span>Acertos</span>
              </div>
              <div>
                <strong>{result.incorrectAnswers}</strong>
                <span>Erros</span>
              </div>
              <div>
                <strong>{result.unansweredQuestions}</strong>
                <span>Não respondidas</span>
              </div>
              <div>
                <strong>{result.answeredQuestions}</strong>
                <span>Respondidas</span>
              </div>
              <div>
                <strong>{result.totalQuestions}</strong>
                <span>Questões</span>
              </div>
              <div>
                <strong>{formatDuration(result.durationSeconds)}</strong>
                <span>Duração</span>
              </div>
            </div>

            <p className="attempt-result-date">
              Finalizada em {formatDate(result.completedAt)}
            </p>

            {result.mode === "TRAINING" && (
              <section className="attempt-result-review">
                <h2>Revisão das questões</h2>

                {questions.length === 0 ? (
                  <p className="attempt-result-message">
                    Não há questões para revisar.
                  </p>
                ) : (
                  questions.map((question) => (
                    <article
                      className={`attempt-result-question ${
                        question.isCorrect ? "is-correct" : "is-incorrect"
                      }`}
                      key={question.id}
                    >
                      <div className="attempt-result-question-heading">
                        <h3>Questão {question.number}</h3>
                        <span>
                          {question.status === "UNANSWERED"
                            ? "Não respondida"
                            : question.isCorrect
                              ? "Correta"
                              : "Incorreta"}
                        </span>
                      </div>

                      <p className="attempt-result-statement">
                        {question.statement}
                      </p>

                      {question.selectedOption && (
                        <p>
                          <strong>Sua resposta:</strong>{" "}
                          {question.selectedOption.text}
                        </p>
                      )}

                      {question.correctOption && (
                        <p>
                          <strong>Resposta correta:</strong>{" "}
                          {question.correctOption.text}
                        </p>
                      )}

                      {question.explanation && (
                        <p>
                          <strong>Explicação:</strong> {question.explanation}
                        </p>
                      )}

                      {question.referenceUrl && (
                        <a
                          href={question.referenceUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Consultar fonte
                        </a>
                      )}
                    </article>
                  ))
                )}
              </section>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default AttemptResult;