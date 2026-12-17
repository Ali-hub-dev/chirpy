import { useId, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import "./AuthForm.css";

export function LoginPage() {
  const { login } = useAuth();
  const id = useId();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);
    try {
      // Pas de navigate ici : l'état passe à "authed" et GuestRoute redirige.
      await login(username, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setPending(false);
    }
  }

  return (
    <Layout header={<Header />}>
      <section className="auth">
        <h2 className="auth__title">Connexion</h2>
        <form className="auth__form" onSubmit={handleSubmit}>
          <Field htmlFor={`${id}-username`} label="Identifiant">
            <input
              id={`${id}-username`}
              name="username"
              autoComplete="username"
              autoCapitalize="none"
              required
              value={username}
              onChange={(event) => setUsername(event.currentTarget.value)}
            />
          </Field>
          <Field htmlFor={`${id}-password`} label="Mot de passe">
            <input
              id={`${id}-password`}
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.currentTarget.value)}
            />
          </Field>
          {error && <p className="error-message" role="alert">{error}</p>}
          <button className="btn btn--primary" type="submit" disabled={pending}>
            {pending ? "Connexion…" : "Se connecter"}
          </button>
        </form>
        <p className="auth__switch">
          Pas encore de compte ? <Link to="/register">Créer un compte</Link>
        </p>
      </section>
    </Layout>
  );
}
