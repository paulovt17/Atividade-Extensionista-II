import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { api } from "../../../services/api";
import "./Attempt.scss";

interface AttemptQuestionSummary {
  id: string;
  number: number;
  status: "PENDING" | "IN_PROGRESS" | "ANSWERED" | "CORRECTED" | "EXPIRED";
}

interface AttemptOverview {
  id: string;
  mode: "TRAINING" | "TEST" | "GENERAL_TEST";
  status: "IN_PROGRESS" | "COMPLETED" | "EXPIRED";
  totalQuestions: number;
  answeredQuestions: number;
  pendingQuestions: number;
  expiredQuestions: number;
  correctAnswers: number;
  scorePercentage: number | null;
  averageTimeSeconds: number | null;
  startedAt: string | null;
  completedAt: string | null;
}

interface AttemptOverviewResponse {
  attempt: AttemptOverview;
  questions: AttemptQuestionSummary[];
}

interface AttemptOption {
  id: string;
  text: string;
  displayOrder: number;
}

interface Correction {
  isCorrect: boolean;
  correctOption: {
    id: string;
    text: string;
  } | null;
  explanation: string;
  referenceUrl: string | null;
}

interface QuestionTimer {
  timeLimitSeconds: number;
  startedAt: string;
  deadlineAt: string;
  remainingSeconds: number;
}

interface AttemptQuestion {
  id: string;
  displayOrder: number;
  statement: string;
  difficulty: string;
  status: "PENDING" | "CORRECTED" | "IN_PROGRESS" | "ANSWERED" | "EXPIRED";
  options: AttemptOption[];
  selectedOptionId: string | null;
  correction?: Correction | null;
  timer?: QuestionTimer;
}

interface AttemptQuestionResponse {
  question: AttemptQuestion;
}

interface AnswerResponse {
  message: string;
  status: "CORRECTED" | "ANSWERED";
  correction?: Correction;
}

interface AttemptResult {
  attemptId: string;
  mode: "TRAINING" | "TEST" | "GENERAL_TEST";
  status: string;
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unansweredQuestions: number;
  scorePercentage: number;
  averageTimeSeconds: number | null;
  completedAt: string;
}

interface AttemptSubjectResult {
  id: string;
  name: string;
  code: string;
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unansweredQuestions: number;
  scorePercentage: number;
}

interface AttemptResultResponse {
  result: AttemptResult;
  subjects?: AttemptSubjectResult[];
}

type Segment = "fundamental-1" | "fundamental-2" | "ensino-medio";

interface AttemptProps {
  segment?: Segment;
}

function Attempt({ segment = "fundamental-1" }: AttemptProps) {
  const { attemptId, ano, serie, materia } = useParams();
  const anoOuSerie = ano ?? serie;
  const navigate = useNavigate();

  const [attempt, setAttempt] = useState<AttemptOverview | null>(null);
  const [questions, setQuestions] = useState<AttemptQuestionSummary[]>([]);
  const [currentQuestionId, setCurrentQuestionId] = useState<string | null>(
    null
  );
  const [currentQuestion, setCurrentQuestion] =
    useState<AttemptQuestion | null>(null);

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);

  const [result, setResult] = useState<AttemptResult | null>(null);
  const [subjectResults, setSubjectResults] = useState<
    AttemptSubjectResult[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [questionLoading, setQuestionLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [error, setError] = useState("");
  const invalidAttempt = !attemptId;

const isTraining = attempt?.mode === "TRAINING";
const isTest = attempt !== null && attempt.mode !== "TRAINING";
const isGeneralTest = attempt?.mode === "GENERAL_TEST";

  useEffect(() => {
    if (!attemptId) return;

    let cancelled = false;

    async function loadAttempt() {
      try {
        setLoading(true);
        setError("");

        const response = await api<AttemptOverviewResponse>(
          `/education/attempts/${attemptId}`
        );

        if (cancelled) return;

        setAttempt(response.attempt);
        setQuestions(response.questions);

        if (response.attempt.status === "COMPLETED") {
          const resultResponse = await api<AttemptResultResponse>(
            `/education/attempts/${attemptId}/result`
          );

          if (!cancelled) {
            setResult(resultResponse.result);
            setSubjectResults(resultResponse.subjects ?? []);
          }

          return;
        }

        if (response.questions.length > 0) {
          if (response.attempt.mode !== "TRAINING") {
            const firstUnresolvedQuestion = response.questions.find(
              (question) =>
                question.status === "PENDING" ||
                question.status === "IN_PROGRESS"
            );

            const questionToOpen =
              firstUnresolvedQuestion ??
              response.questions[response.questions.length - 1];

            setCurrentQuestionId(questionToOpen.id);
          } else {
            setCurrentQuestionId(response.questions[0].id);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar a atividade."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadAttempt();

    return () => {
      cancelled = true;
    };
  }, [attemptId]);


  useEffect(() => {
    if (!attemptId || !currentQuestionId) return;

    let cancelled = false;

    async function loadQuestion() {
      try {
        setQuestionLoading(true);
        setError("");
        setCurrentQuestion(null);
        setSelectedOptionId(null);
        setRemainingSeconds(null);

        const response = await api<AttemptQuestionResponse>(
          `/education/attempts/${attemptId}/questions/${currentQuestionId}`
        );

        if (cancelled) return;

        setCurrentQuestion(response.question);
        setSelectedOptionId(response.question.selectedOptionId);

        if (response.question.timer) {
          setRemainingSeconds(response.question.timer.remainingSeconds);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar esta questão."
          );
        }
      } finally {
        if (!cancelled) {
          setQuestionLoading(false);
        }
      }
    }

    loadQuestion();

    return () => {
      cancelled = true;
    };
  }, [attemptId, currentQuestionId]);

  const deadlineAt = currentQuestion?.timer?.deadlineAt;

  useEffect(() => {
    if (
      !isTest ||
      !attemptId ||
      !currentQuestionId ||
      !deadlineAt ||
      currentQuestion.status === "ANSWERED" ||
      currentQuestion.status === "CORRECTED" ||
      currentQuestion.status === "EXPIRED"
    ) {
      return;
    }

    const deadlineTime = Date.parse(deadlineAt);
    let zeroStateHandled = false;
    let syncInProgress = false;

    async function synchronizeExpiredQuestion() {
      if (syncInProgress) return;

      syncInProgress = true;

      try {
        const [questionResponse, overviewResponse] = await Promise.all([
          api<AttemptQuestionResponse>(
            `/education/attempts/${attemptId}/questions/${currentQuestionId}`
          ),
          api<AttemptOverviewResponse>(
            `/education/attempts/${attemptId}`
          ),
        ]);

        setCurrentQuestion(questionResponse.question);
        setSelectedOptionId(questionResponse.question.selectedOptionId);

        if (questionResponse.question.timer) {
          setRemainingSeconds(
            questionResponse.question.timer.remainingSeconds
          );
        }

        setQuestions(overviewResponse.questions);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Não foi possível sincronizar o tempo da questão."
        );
      } finally {
        syncInProgress = false;
      }
    }

    function updateRemainingTime() {
      const remaining = Number.isNaN(deadlineTime)
        ? 0
        : Math.max(0, Math.ceil((deadlineTime - Date.now()) / 1000));

      setRemainingSeconds(remaining);

      if (remaining === 0) {
        setCurrentQuestion((previous) =>
          previous ? { ...previous, status: "EXPIRED" } : previous
        );

        if (!zeroStateHandled) {
          zeroStateHandled = true;
          void synchronizeExpiredQuestion();
        }
      }
    }

    function synchronizeWhenVisible() {
      updateRemainingTime();

      if (document.visibilityState === "visible") {
        void synchronizeExpiredQuestion();
      }
    }

    updateRemainingTime();

    const interval = window.setInterval(updateRemainingTime, 250);
    document.addEventListener("visibilitychange", synchronizeWhenVisible);
    window.addEventListener("focus", synchronizeWhenVisible);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", synchronizeWhenVisible);
      window.removeEventListener("focus", synchronizeWhenVisible);
    };
  }, [
    isTest,
    attemptId,
    currentQuestionId,
    currentQuestion?.id,
    currentQuestion?.status,
    deadlineAt,
  ]);

  async function submitAnswer() {
    if (
      !attemptId ||
      !currentQuestionId ||
      !selectedOptionId ||
      !currentQuestion ||
      submitting
    ) {
      return;
    }

    if (
      currentQuestion.status === "CORRECTED" ||
      currentQuestion.status === "ANSWERED" ||
      currentQuestion.status === "EXPIRED" ||
      (isTest && remainingSeconds !== null && remainingSeconds <= 0)
    ) {
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const response = await api<AnswerResponse>(
        `/education/attempts/${attemptId}/questions/${currentQuestionId}/answer`,
        {
          method: "POST",
          body: JSON.stringify({ selectedOptionId }),
        }
      );

      if (response.status === "CORRECTED") {
        setCurrentQuestion((previous) =>
          previous
            ? {
                ...previous,
                status: "CORRECTED",
                correction: response.correction ?? null,
              }
            : previous
        );

        setQuestions((previous) =>
          previous.map((question) =>
            question.id === currentQuestionId
              ? { ...question, status: "CORRECTED" }
              : question
          )
        );
      } else {
        setCurrentQuestion((previous) =>
          previous ? { ...previous, status: "ANSWERED" } : previous
        );

        setQuestions((previous) =>
          previous.map((question) =>
            question.id === currentQuestionId
              ? { ...question, status: "ANSWERED" }
              : question
          )
        );
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Não foi possível enviar a resposta."
      );
    } finally {
      setSubmitting(false);
    }
  }



  async function finishAttempt() {
    if (!attemptId || finishing) return;

    const confirmed = window.confirm(
      "Deseja realmente finalizar a atividade? Questões não respondidas serão consideradas incorretas."
    );

    if (!confirmed) return;

    try {
      setFinishing(true);
      setError("");

      const response = await api<AttemptResultResponse>(
        `/education/attempts/${attemptId}/finish`,
        { method: "POST" }
      );

      setResult(response.result);

      // O Teste Final também precisa dos resultados separados por matéria.
      if (response.result.mode === "GENERAL_TEST") {
        const resultResponse = await api<AttemptResultResponse>(
          `/education/attempts/${attemptId}/result`
        );

        setSubjectResults(resultResponse.subjects ?? []);
      }

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível finalizar a atividade."
      );
    } finally {
      setFinishing(false);
    }
  }


  function formatTime(seconds: number | null) {
    if (seconds === null) return "--:--";

    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(
      2,
      "0"
    )}`;
  }

  function formatAverageTime(seconds: number | null) {
    if (seconds === null) return "Não disponível";

    return `${Math.floor(seconds / 60)} min ${seconds % 60} s`;
  }

  function goBackToSubject() {
    if (isGeneralTest) {
      navigate(`/${segment}/${anoOuSerie}`);
      return;
    }

    navigate(`/${segment}/${anoOuSerie}/${materia}`);
  }

  if (invalidAttempt) {
    return (
      <main className="attempt-page">
        <p className="attempt-error">Atividade não encontrada.</p>
        <button
          type="button"
          className="attempt-secondary-button"
          onClick={goBackToSubject}
        >
          Voltar
        </button>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="attempt-page">
        <p className="attempt-loading">Carregando atividade...</p>
      </main>
    );
  }

  if (result) {
    return (
      <main className="attempt-page">
        <section className="attempt-result">
          <span className="attempt-result-icon">🏆</span>
          <h1>
            {result.mode === "GENERAL_TEST"
              ? "Teste Final concluído!"
              : "Atividade finalizada!"}
          </h1>

          <p className="attempt-result-subtitle">
            {result.mode === "GENERAL_TEST"
              ? "Confira seu desempenho geral e por matéria."
              : "Confira seu desempenho nesta atividade."}
          </p>

          <div className="attempt-score">
            <strong>{Number(result.scorePercentage).toFixed(1)}%</strong>
            <span>de aproveitamento</span>
          </div>

          <div className="attempt-result-grid">
            <div>
              <strong>{result.totalQuestions}</strong>
              <span>Total de questões</span>
            </div>
            <div>
              <strong>{result.answeredQuestions}</strong>
              <span>Respondidas</span>
            </div>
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

            {result.mode !== "TRAINING" && (
              <div>
                <strong>
                  {formatAverageTime(result.averageTimeSeconds)}
                </strong>
                <span>Tempo médio</span>
              </div>
            )}
          </div>

          {result.mode === "GENERAL_TEST" && (
            <section className="attempt-subject-results">
              <h2>Desempenho por matéria</h2>

              {subjectResults.length === 0 ? (
                <p>Não foi possível carregar o desempenho por matéria.</p>
              ) : (
                <div className="attempt-subject-results-list">
                  {subjectResults.map((subject) => (
                    <article
                      key={subject.id}
                      className="attempt-subject-result-card"
                    >
                      <div className="attempt-subject-result-header">
                        <h3>{subject.name}</h3>
                        <strong>
                          {Number(subject.scorePercentage).toFixed(1)}%
                        </strong>
                      </div>

                      <div className="attempt-subject-result-progress">
                        <div
                          style={{
                            width: `${subject.scorePercentage}%`,
                          }}
                        />
                      </div>

                      <div className="attempt-subject-result-stats">
                        <span>
                          Acertos: {subject.correctAnswers}/{subject.totalQuestions}
                        </span>

                        <span>Erros: {subject.incorrectAnswers}</span>

                        <span>Não respondidas: {subject.unansweredQuestions}</span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          <button
            type="button"
            className="attempt-primary-button"
            onClick={goBackToSubject}
          >
            {result.mode === "GENERAL_TEST"
              ? "Voltar para o ano/série"
              : "Voltar para a matéria"}
          </button>
        </section>
      </main>
    );
  }

  if (!attempt) {
    return (
      <main className="attempt-page">
        <p className="attempt-error">
          {error || "Não foi possível encontrar esta atividade."}
        </p>
        <button
          type="button"
          className="attempt-secondary-button"
          onClick={goBackToSubject}
        >
          Voltar
        </button>
      </main>
    );
  }

  const currentNumber =
    questions.find((question) => question.id === currentQuestionId)?.number ??
    0;

  const questionAlreadyAnswered =
    currentQuestion?.status === "CORRECTED" ||
    currentQuestion?.status === "ANSWERED";

  const questionExpired =
    currentQuestion?.status === "EXPIRED" ||
    (isTest && remainingSeconds !== null && remainingSeconds <= 0);

  const questionResolved = questionAlreadyAnswered || questionExpired;

  const nextTestQuestion = questions.find(
    (question) => question.number === currentNumber + 1
  );

  const canAdvanceTest =
    isTest && questionResolved && currentNumber < attempt.totalQuestions;

  const canFinishTest =
    isTest &&
    questionResolved &&
    currentNumber === attempt.totalQuestions;

    const answeredCount = questions.filter(
      (question) =>
        question.status === "ANSWERED" ||
        question.status === "CORRECTED"
    ).length;

    const expiredCount = questions.filter(
      (question) => question.status === "EXPIRED"
    ).length;

    const resolvedCount = answeredCount + expiredCount;

    const remainingCount = Math.max(
      0,
      attempt.totalQuestions - resolvedCount
    );

    const progressPercentage =
      attempt.totalQuestions > 0
        ? (resolvedCount / attempt.totalQuestions) * 100
        : 0;

  return (
    <main className="attempt-page">
      <header className="attempt-header">
        <div>
          <button
            type="button"
            className="attempt-back-button"
            onClick={goBackToSubject}
          >
            {isGeneralTest
              ? "← Voltar para o ano/série"
              : "← Voltar para a matéria"}
          </button>

          <h1>
            {isTraining
              ? "Modo Treino"
              : isGeneralTest
                ? "Teste Final"
                : "Modo Teste"}
          </h1>

          <p>
            Questão {currentNumber} de {attempt.totalQuestions}
          </p>
        </div>

        {isTest && (
          <div
            className={`attempt-timer ${
              remainingSeconds !== null && remainingSeconds <= 10
                ? "attempt-timer-warning"
                : ""
            }`}
          >
            <span>Tempo restante</span>
            <strong>{formatTime(remainingSeconds)}</strong>
          </div>
        )}
      </header>

      <section
        className={`attempt-layout ${
          isTest ? "attempt-layout-test" : ""
        }`}
      >
        {isTraining && (
        <aside className="attempt-sidebar">
          <h2>Questões</h2>
          <p>Selecione uma questão para navegar.</p>

          <div className="attempt-question-navigation">
            {questions.map((question) => (
              <button
                type="button"
                key={question.id}
                className={[
                  "attempt-question-number",
                  currentQuestionId === question.id
                    ? "attempt-question-active"
                    : "",
                  question.status === "CORRECTED" ||
                  question.status === "ANSWERED"
                    ? "attempt-question-answered"
                    : "",
                  question.status === "EXPIRED"
                    ? "attempt-question-expired"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setCurrentQuestionId(question.id)}
                aria-label={`Ir para questão ${question.number}`}
              >
                {question.number}
              </button>
            ))}
          </div>

          <div className="attempt-legend">
            <span>
              <i className="legend-pending" /> Não respondida
            </span>
            <span>
              <i className="legend-answered" /> Respondida
            </span>
            {isTest && (
              <span>
                <i className="legend-expired" /> Tempo esgotado
              </span>
            )}
          </div>

          <button
            type="button"
            className="attempt-finish-button"
            onClick={finishAttempt}
            disabled={finishing}
          >
            {finishing ? "Finalizando..." : "Finalizar atividade"}
          </button>
        </aside>
        )}

        {isTest && (
          <aside className="attempt-progress-sidebar">
            <h2>Seu progresso</h2>

            <div className="attempt-progress-total">
              <strong>
                {resolvedCount} de {attempt.totalQuestions}
              </strong>
              <span>questões concluídas</span>
            </div>

            <div
              className="attempt-progress-track"
              role="progressbar"
              aria-valuenow={resolvedCount}
              aria-valuemin={0}
              aria-valuemax={attempt.totalQuestions}
              aria-label="Progresso do teste"
            >
              <div
                className="attempt-progress-fill"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <div className="attempt-progress-stats">
              <div>
                <span className="attempt-progress-dot answered" />
                <span>Respondidas</span>
                <strong>{answeredCount}</strong>
              </div>

              <div>
                <span className="attempt-progress-dot expired" />
                <span>Tempo esgotado</span>
                <strong>{expiredCount}</strong>
              </div>

              <div>
                <span className="attempt-progress-dot pending" />
                <span>Restantes</span>
                <strong>{remainingCount}</strong>
              </div>
            </div>

            <div className="attempt-progress-divider" />

            <p className="attempt-progress-tip">
              Continue respondendo às questões para concluir seu teste.
            </p>
          </aside>
        )}

        <section className="attempt-question-panel">
          {error && <p className="attempt-error">{error}</p>}

          {questionLoading || !currentQuestion ? (
            <p className="attempt-loading">Carregando questão...</p>
          ) : (
            <>
              <div className="attempt-question-heading">
                <span>Questão {currentNumber}</span>
                <span>
                  {isTraining
                    ? "Treino"
                    : isGeneralTest
                      ? "Teste Final"
                      : "Teste"} •{" "}
                  {currentQuestion.difficulty}
                </span>
              </div>

              <h2 className="attempt-question-statement">
                {currentQuestion.statement}
              </h2>

              <div className="attempt-options">
                {currentQuestion.options.map((option, index) => (
                  <button
                    type="button"
                    key={option.id}
                    className={[
                      "attempt-option",
                      selectedOptionId === option.id
                        ? "attempt-option-selected"
                        : "",
                      questionAlreadyAnswered &&
                      currentQuestion.correction?.correctOption?.id ===
                        option.id
                        ? "attempt-option-correct"
                        : "",
                      questionAlreadyAnswered &&
                      selectedOptionId === option.id &&
                      currentQuestion.correction?.isCorrect === false
                        ? "attempt-option-incorrect"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => setSelectedOptionId(option.id)}
                    disabled={questionAlreadyAnswered || questionExpired}
                  >
                    <span className="attempt-option-letter">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option.text}</span>
                  </button>
                ))}
              </div>

              {questionExpired && (
                <p className="attempt-feedback attempt-feedback-warning">
                  O tempo desta questão terminou. Você não pode mais respondê-la.
                </p>
              )}

              {currentQuestion.status === "CORRECTED" &&
                currentQuestion.correction && (
                  <div
                    className={`attempt-feedback ${
                      currentQuestion.correction.isCorrect
                        ? "attempt-feedback-success"
                        : "attempt-feedback-error"
                    }`}
                  >
                    <h3>
                      {currentQuestion.correction.isCorrect
                        ? "Muito bem! Resposta correta."
                        : "Não foi dessa vez. Vamos aprender!"}
                    </h3>

                    {currentQuestion.correction.correctOption && (
                      <p>
                        <strong>Resposta correta:</strong>{" "}
                        {currentQuestion.correction.correctOption.text}
                      </p>
                    )}

                    <p>
                      <strong>Explicação:</strong>{" "}
                      {currentQuestion.correction.explanation}
                    </p>

                    {currentQuestion.correction.referenceUrl && (
                      <a
                        href={currentQuestion.correction.referenceUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Consultar fonte
                      </a>
                    )}
                  </div>
                )}

              {currentQuestion.status === "ANSWERED" && isTest && (
                <p className="attempt-feedback attempt-feedback-success">
                  Resposta registrada. O resultado será apresentado ao finalizar
                  o teste.
                </p>
              )}

              {!questionAlreadyAnswered && !questionExpired && (
                <button
                  type="button"
                  className="attempt-primary-button"
                  onClick={submitAnswer}
                  disabled={!selectedOptionId || submitting}
                >
                  {submitting
                    ? "Enviando..."
                    : isTraining
                      ? "Corrigir resposta"
                      : "Enviar resposta"}
                </button>
              )}

              <div className="attempt-navigation-buttons">
                {isTraining && (
                  <>
                    <button
                      type="button"
                      className="attempt-secondary-button"
                      disabled={currentNumber <= 1}
                      onClick={() => {
                        const previous = questions[currentNumber - 2];
                        if (previous) setCurrentQuestionId(previous.id);
                      }}
                    >
                      Questão anterior
                    </button>

                    <button
                      type="button"
                      className="attempt-secondary-button"
                      disabled={currentNumber >= questions.length}
                      onClick={() => {
                        const next = questions[currentNumber];
                        if (next) setCurrentQuestionId(next.id);
                      }}
                    >
                      Próxima questão
                    </button>
                  </>
                )}

                {isTest && canAdvanceTest && nextTestQuestion && (
                  <button
                    type="button"
                    className="attempt-primary-button"
                    onClick={() => setCurrentQuestionId(nextTestQuestion.id)}
                  >
                    Próxima questão
                  </button>
                )}

                {isTest && canFinishTest && (
                  <button
                    type="button"
                    className="attempt-primary-button"
                    onClick={finishAttempt}
                    disabled={finishing}
                  >
                    {finishing ? "Finalizando..." : "Finalizar teste"}
                  </button>
                )}
              </div>
            </>
          )}
        </section>
      </section>
    </main>
  );
}

export default Attempt;