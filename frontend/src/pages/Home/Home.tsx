
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./Home.scss";

const learningLevels = [
  {
    id: "fundamental-1",
    icon: "📚",
    title: "Ensino Fundamental 1",
    description: "Aprenda e pratique conteúdos do 1º ao 5º ano.",
    years: "1º ao 5º ano",
  },
  {
    id: "fundamental-2",
    icon: "🎓",
    title: "Ensino Fundamental 2",
    description: "Desenvolva seus conhecimentos do 6º ao 9º ano.",
    years: "6º ao 9º ano",
  },
  {
    id: "medio",
    icon: "🚀",
    title: "Ensino Médio",
    description: "Prepare-se e aprofunde seus conhecimentos.",
    years: "1ª à 3ª série",
  },
];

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
        <div className="home-brand">
          <span className="home-brand-icon">🧠</span>
          <h1>Quiz Educacional</h1>
        </div>

        <div className="home-user">
          <span className="home-user-name">
            Olá, {user?.name || "Estudante"}!
          </span>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
          >
            {loading ? "Saindo..." : "Sair"}
          </button>
        </div>
      </header>

      <section className="home-welcome">
        <div>
          <span className="home-eyebrow">
            SEU ESPAÇO DE APRENDIZADO
          </span>

          <h2>Vamos aprender algo novo hoje?</h2>

          <p>
            Escolha seu nível de ensino e comece a praticar
            seus conhecimentos.
          </p>
        </div>

        <div className="home-welcome-icon" aria-hidden="true">
          📖
        </div>
      </section>

      <section className="home-levels">
        <div className="home-section-heading">
          <div>
            <h2>Escolha seu nível de ensino</h2>
            <p>Selecione uma etapa para continuar.</p>
          </div>
        </div>

        <div className="home-level-grid">

          {learningLevels.map((level) => {
            const content = (
              <>
                <div className="level-card-icon" aria-hidden="true">
                  {level.icon}
                </div>

                <span className="level-card-years">
                  {level.years}
                </span>

                <h3>{level.title}</h3>

                <p>{level.description}</p>

                <span className="level-card-action">
                  {level.id === "fundamental-1" ? "Acessar →" : "Em breve"}
                </span>
              </>
            );

            if (level.id === "fundamental-1") {
              return (
                <Link
                  to="/fundamental-1"
                  className="level-card"
                  key={level.id}
                >
                  {content}
                </Link>
              );
            }

            return (
              <article className="level-card" key={level.id}>
                {content}
              </article>
            );
          })}

        </div>
      </section>

      <section className="home-achievements">
        <div className="achievement-icon" aria-hidden="true">
          🏆
        </div>

        <div className="achievement-content">
          <h2>Minhas conquistas</h2>
          <p>
            Acompanhe suas medalhas e descubra o que você
            pode conquistar durante seus estudos.
          </p>
        </div>

        <span className="achievement-status">
          Em breve
        </span>
      </section>

      {error && (
        <p className="home-error" role="alert">
          {error}
        </p>
      )}

      <footer className="home-footer">
        <p>Quiz Educacional — Aprender é uma conquista!</p>
      </footer>
    </main>
  );
}

export default Home;
