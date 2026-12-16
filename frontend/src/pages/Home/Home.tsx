
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./Home.scss";

function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");
    setLoading(true);

    try {
      await logout();
      navigate("/login");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível sair da conta."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="home-page">
      <header className="home-header">
        <h1>Quiz Educacional</h1>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loading}
        >
          {loading ? "Saindo..." : "Sair"}
        </button>
      </header>

      <section className="home-content">
        <h2>
          Olá, {user?.name || "Estudante"}!
        </h2>

        <p>
          Seja bem-vindo ao Quiz Educacional.
        </p>

        <p>
          Em breve você poderá praticar seus conhecimentos,
          realizar testes e conquistar medalhas!
        </p>

        {error && (
          <p className="home-error" role="alert">
            {error}
          </p>
        )}
      </section>
    </main>
  );
}

export default Home;
