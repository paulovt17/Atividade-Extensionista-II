
import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./Login.scss";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const location = useLocation();

  const success = location.state?.success as string | undefined;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login({
        email,
        password,
      });

      navigate("/");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível realizar o login."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-header">
          <img
            src="/logo-quiz-educacional.svg"
            alt="Quiz Educacional"
            className="login-logo"
          />
          <p>Aprenda, pratique e conquiste novos conhecimentos.</p>
        </div>

        <div className="login-content">
          <h2>Entrar</h2>
          <p className="login-description">
            Acesse sua conta para continuar aprendendo.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Senha</label>
              <input
                id="password"
                type="password"
                placeholder="Digite sua senha"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {success && (
              <p className="login-success" role="status">
                {success}
              </p>
            )}

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <p className="login-register">
            Ainda não possui uma conta?{" "}
            <Link to="/cadastro">Criar conta</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
