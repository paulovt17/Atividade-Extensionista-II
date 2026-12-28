
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { api } from "../../services/api";
import "./Home.scss";

interface SubjectAchievement {
  id: string;
  name: string;
  description: string;
  achievedAt: string;
  grade: string;
  gradeCode: string;
  stage: string;
  subject: string;
  threshold: number;
}

interface GradeBadge {
  id: string;
  name: string;
  description: string;
  achievedAt: string;
  grade: string;
}

interface AchievementsResponse {
  subjectAchievements: SubjectAchievement[];
  gradeBadges: GradeBadge[];
}

const learningLevels = [
  {
    id: "fundamental-1",
    icon: "🚀",
    title: "Ensino Fundamental 1",
    description: "Aprenda e pratique conteúdos do 1º ao 5º ano.",
    years: "1º ao 5º ano",
  },
  {
    id: "fundamental-2",
    icon: "📚",
    title: "Ensino Fundamental 2",
    description: "Desenvolva seus conhecimentos do 6º ao 9º ano.",
    years: "6º ao 9º ano",
  },
  {
    id: "medio",
    icon: "🎓",
    title: "Ensino Médio",
    description: "Prepare-se e aprofunde seus conhecimentos.",
    years: "1ª à 3ª série",
  },
];

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("pt-BR");
}

function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [achievements, setAchievements] =
    useState<AchievementsResponse>({
      subjectAchievements: [],
      gradeBadges: [],
    });

  const [achievementsLoading, setAchievementsLoading] = useState(true);
  const [achievementsError, setAchievementsError] = useState("");

  useEffect(() => {
    async function loadAchievements() {
      try {
        const data = await api<AchievementsResponse>(
          "/education/achievements"
        );

        setAchievements(data);
      } catch (err) {
        setAchievementsError(
          err instanceof Error
            ? err.message
            : "Não foi possível carregar suas conquistas."
        );
      } finally {
        setAchievementsLoading(false);
      }
    }

    loadAchievements();
  }, []);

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

  const totalAchievements =
    achievements.subjectAchievements.length +
    achievements.gradeBadges.length;

  return (
    <main className="home-page">
      
      <header className="home-header">
        <div className="home-brand">
          <img
            src="/logo-quiz-educacional.svg"
            alt="Quiz Educacional"
            className="home-brand-logo"
          />
        </div>

        <div className="home-user">
          <span className="home-user-name">
            Olá, {user?.name || "Estudante"}!
          </span>

          <Link to="/minha-conta" className="home-account-link">
            Minha conta
          </Link>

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

                <span className="level-card-action">Acessar →</span>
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

            if (level.id === "fundamental-2") {
              return (
                <Link
                  to="/fundamental-2"
                  className="level-card"
                  key={level.id}
                >
                  {content}
                </Link>
              );
            }

            if (level.id === "medio") {
              return (
                <Link
                  to="/ensino-medio"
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
        <div className="achievement-header">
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

          {!achievementsLoading && (
            <span className="achievement-count">
              {totalAchievements}{" "}
              {totalAchievements === 1 ? "conquista" : "conquistas"}
            </span>
          )}
        </div>

        {achievementsLoading && (
          <p className="achievement-message">
            Carregando suas conquistas...
          </p>
        )}

        {achievementsError && (
          <p className="achievement-error" role="alert">
            {achievementsError}
          </p>
        )}

        {!achievementsLoading && !achievementsError && (
          <>
            {totalAchievements === 0 ? (
              <div className="achievement-empty">
                <span>🎯</span>
                <p>
                  Você ainda não desbloqueou conquistas.
                  Continue estudando para ganhar sua primeira medalha!
                </p>
              </div>
            ) : (
              <div className="achievement-list">
                {achievements.subjectAchievements.map((achievement) => (
                  <article
                    className="achievement-card"
                    key={achievement.id}
                  >
                    <span className="achievement-card-icon">🥇</span>

                    <div>
                      <h3>{achievement.name}</h3>
                      <p>{achievement.description}</p>
                      <span>
                        {achievement.stage} • {achievement.grade}
                      </span>
                      <small>
                        Conquistada em {formatDate(achievement.achievedAt)}
                      </small>
                    </div>
                  </article>
                ))}

                {achievements.gradeBadges.map((badge) => (
                  <article
                    className="achievement-card grade-badge-card"
                    key={badge.id}
                  >
                    <span className="achievement-card-icon">🏆</span>

                    <div>
                      <h3>{badge.name}</h3>
                      <p>{badge.description}</p>
                      <span>{badge.grade}</span>
                      <small>
                        Conquistada em {formatDate(badge.achievedAt)}
                      </small>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </section>

      {error && (
        <p className="home-error" role="alert">
          {error}
        </p>
      )}

      <footer className="home-footer">
        <p>Projeto Quiz Educacional — Paulo Victor Teixeira Luz - RU:5358413</p>

        <Link to="/privacidade">Política de Privacidade</Link>
      </footer>
    </main>
  );
}

export default Home;
