
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import "./History.scss";

interface HistoryAttempt {
  id: string;
  mode: "TRAINING" | "TEST" | "GENERAL_TEST";
  status: "IN_PROGRESS" | "COMPLETED" | "EXPIRED";
  totalQuestions: number;
  correctAnswers: number;
  scorePercentage: number | null;
  averageTimeSeconds: number | null;
  startedAt: string | null;
  completedAt: string | null;
  grade: {
    name: string;
    code: string;
  };
  subject: {
    name: string;
    code: string;
  } | null;
}

interface HistoryResponse {
  attempts: HistoryAttempt[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

function formatDate(date: string | null) {
  if (!date) return "Data não disponível";
  return new Date(date).toLocaleString("pt-BR");
}

function getModeLabel(mode: HistoryAttempt["mode"]) {
  if (mode === "TRAINING") return "Treino";
  if (mode === "TEST") return "Teste";
  return "Teste geral";
}

function History() {
  const navigate = useNavigate();
  const [attempts, setAttempts] = useState<HistoryAttempt[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadHistory() {
      try {
        setLoading(true);
        setError("");

        const response = await api<HistoryResponse>(
          `/education/attempts?page=${page}&limit=10`
        );

        if (cancelled) return;

        setAttempts(response.attempts);
        setTotalPages(response.pagination.totalPages || 1);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar seu histórico."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadHistory();

    return () => {
      cancelled = true;
    };
  }, [page]);

  async function handleDelete(attempt: HistoryAttempt) {
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir esta atividade?\n\n${
        attempt.subject?.name || "Teste geral"
      } - ${attempt.grade.name}\n\nEssa ação não poderá ser desfeita.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(attempt.id);
      setError("");

      await api(
        `/education/attempts/${attempt.id}`,
        {
          method: "DELETE",
        }
      );

      const remainingAttempts = attempts.filter(
        (item) => item.id !== attempt.id
      );

      setAttempts(remainingAttempts);

      if (remainingAttempts.length === 0 && page > 1) {
        setPage((current) => current - 1);
      } else {
        // Atualiza os dados e a quantidade de páginas.
        const response = await api<HistoryResponse>(
          `/education/attempts?page=${page}&limit=10`
        );

        setAttempts(response.attempts);
        setTotalPages(response.pagination.totalPages || 1);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível excluir esta atividade."
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="history-page">
      <header className="history-header">
        <Link to="/" className="history-back">
          ← Voltar para o início
        </Link>

        <h1>Meu histórico</h1>
        <p>Acompanhe suas atividades e seus resultados.</p>
      </header>

      <section className="history-content">
        {loading && (
          <p className="history-message">Carregando histórico...</p>
        )}

        {error && (
          <p className="history-error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && attempts.length === 0 && (
          <div className="history-empty">
            <span>📚</span>
            <h2>Nenhuma atividade encontrada</h2>
            <p>
              Quando você concluir seus treinos e testes,
              eles aparecerão aqui.
            </p>
            <Link to="/fundamental-1">
              Começar a estudar
            </Link>
          </div>
        )}

        {!loading && attempts.length > 0 && (
          <>
            <div className="history-summary">
              <span>
                {attempts.length} atividades nesta página
              </span>
              <span>
                {attempts.filter(
                  (item) => item.status === "COMPLETED"
                ).length}{" "}
                concluídas
              </span>
            </div>

            <div className="history-list">
              {attempts.map((attempt) => (
                <article
                  className={`history-card ${
                    attempt.status === "COMPLETED" ? "history-card-clickable" : ""
                  }`}
                  key={attempt.id}
                  onClick={() => {
                    if (attempt.status === "COMPLETED") {
                      navigate(`/historico/${attempt.id}`);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (
                      attempt.status === "COMPLETED" &&
                      (event.key === "Enter" || event.key === " ")
                    ) {
                      event.preventDefault();
                      navigate(`/historico/${attempt.id}`);
                    }
                  }}
                  role={attempt.status === "COMPLETED" ? "link" : undefined}
                  tabIndex={attempt.status === "COMPLETED" ? 0 : undefined}
                >
                  <div className="history-card-info">
                    <div className="history-card-heading">
                      <h2>
                        {attempt.subject?.name || "Teste geral"}
                      </h2>

                      <span
                        className={`history-mode history-mode-${attempt.mode.toLowerCase()}`}
                      >
                        {getModeLabel(attempt.mode)}
                      </span>
                    </div>

                    <p>{attempt.grade.name}</p>

                    <span className="history-date">
                      {formatDate(
                        attempt.completedAt || attempt.startedAt
                      )}
                    </span>

                    <div className="history-stats">
                      <span>
                        {attempt.correctAnswers} acertos
                      </span>
                      <span>
                        {attempt.totalQuestions} questões
                      </span>
                    </div>
                  </div>

                  <div className="history-card-result">
                    <strong>
                      {attempt.status === "COMPLETED"
                        ? `${Number(
                            attempt.scorePercentage ?? 0
                          ).toFixed(1)}%`
                        : "Em andamento"}
                    </strong>

                    {attempt.status === "COMPLETED" ? (
                      <>

                        <button
                          type="button"
                          className="history-delete"
                          disabled={deletingId !== null}
                          onClick={() => handleDelete(attempt)}
                        >
                          {deletingId === attempt.id
                            ? "Excluindo..."
                            : "Excluir"}
                        </button>
                      </>
                    ) : (
                      <span className="history-status">
                        {attempt.status === "EXPIRED"
                          ? "Expirada"
                          : "Não finalizada"}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="history-pagination">
                <button
                  type="button"
                  disabled={page <= 1 || loading}
                  onClick={() =>
                    setPage((current) => current - 1)
                  }
                >
                  ← Anterior
                </button>

                <span>
                  Página {page} de {totalPages}
                </span>

                <button
                  type="button"
                  disabled={page >= totalPages || loading}
                  onClick={() =>
                    setPage((current) => current + 1)
                  }
                >
                  Próxima →
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default History;
