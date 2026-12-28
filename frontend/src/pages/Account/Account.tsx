
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./Account.scss";

function Account() {
  const { user, deleteAccount } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDeleteAccount() {
    const confirmed = window.confirm(
      "Tem certeza de que deseja excluir sua conta?\n\n" +
      "Essa ação é definitiva. Seus dados de conta, histórico de atividades e conquistas serão excluídos."
    );

    if (!confirmed) return;

    setError("");
    setLoading(true);

    try {
      await deleteAccount();
      navigate("/login", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível excluir sua conta."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="account-page">
      <header className="account-header">
        <Link to="/" className="account-brand">
          <img
            src="/logo-quiz-educacional.svg"
            alt="Quiz Educacional"
          />
        </Link>

        <Link to="/" className="account-back">
          Voltar ao início
        </Link>
      </header>

      <section className="account-container">
        <div className="account-heading">
          <span>CONFIGURAÇÕES</span>
          <h1>Minha conta</h1>
          <p>Consulte as informações da sua conta.</p>
        </div>

        <div className="account-card">
          <h2>Dados da conta</h2>

          <div className="account-field">
            <span>Nome</span>
            <strong>{user?.name || "Não informado"}</strong>
          </div>

          <div className="account-field">
            <span>E-mail</span>
            <strong>{user?.email || "Não informado"}</strong>
          </div>
        </div>

        <div className="account-danger">
          <h2>Excluir minha conta</h2>

          <p>
            A exclusão da conta é permanente. Seu histórico de
            atividades e suas conquistas também serão removidos.
          </p>

          {error && (
            <p className="account-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={handleDeleteAccount}
            disabled={loading}
          >
            {loading ? "Excluindo conta..." : "Excluir minha conta"}
          </button>
        </div>
      </section>
    </main>
  );
}

export default Account;
