
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./Register.scss";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("As senhas não são iguais.");
      return;
    }

    if (password.length < 8) {
      setError("A senha deve possuir pelo menos 8 caracteres.");
      return;
    }

    setLoading(true);

    try {
      await register({
        name,
        email,
        password,
      });

      navigate("/login", {
        replace: true,
        state: {
          success: "Conta criada com sucesso! Agora você já pode entrar.",
        },
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível criar sua conta."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="register-page">
      <section className="register-card">
        <div className="register-header">
          <img
            src="/logo-quiz-educacional.svg"
            alt="Quiz Educacional"
            className="register-logo"
          />
          <p>Crie sua conta e comece a aprender.</p>
        </div>

        <div className="register-content">
          <h2>Criar conta</h2>
          <p className="register-description">
            Preencha os dados abaixo para se cadastrar.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nome</label>
              <input
                id="name"
                type="text"
                placeholder="Digite seu nome"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                minLength={2}
                maxLength={100}
                required
              />
            </div>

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
                placeholder="Crie uma senha"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirmar senha</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Digite a senha novamente"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                autoComplete="new-password"
                required
              />
            </div>

            {error && (
              <p className="register-error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="register-success" role="status">
                {success}
              </p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Criando conta..." : "Criar conta"}
            </button>
          </form>

          <p className="register-privacy">
            Seus dados são utilizados para criar sua conta,
            permitir seu acesso e registrar seu progresso na plataforma.
            Consulte nossa{" "}
            <Link to="/privacidade">Política de Privacidade</Link>.
          </p>

          <p className="register-login">
            Já possui uma conta?{" "}
            <Link to="/login">Entrar</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Register;
