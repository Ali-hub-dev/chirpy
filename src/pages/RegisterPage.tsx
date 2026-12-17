import { useId, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link } from "react-router";
import { z } from "zod";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { RegisterSchema } from "../schemas/auth";
import type { RegisterInput } from "../schemas/auth";
import "./AuthForm.css";

type FieldName = keyof RegisterInput;

const FIELDS: { name: FieldName; label: string; type: string; autoComplete: string; hint: string }[] = [
  {
    name: "username",
    label: "Identifiant",
    type: "text",
    autoComplete: "username",
    hint: "3 à 20 caractères : lettres, chiffres et _",
  },
  {
    name: "displayName",
    label: "Nom affiché",
    type: "text",
    autoComplete: "name",
    hint: "40 caractères maximum",
  },
  {
    name: "password",
    label: "Mot de passe",
    type: "password",
    autoComplete: "new-password",
    hint: "Au moins 6 caractères",
  },
];

export function RegisterPage() {
  const { register } = useAuth();
  const id = useId();

  const [values, setValues] = useState<RegisterInput>({
    username: "",
    displayName: "",
    password: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldName, string[]>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function handleChange(name: FieldName, event: ChangeEvent<HTMLInputElement>) {
    const { value } = event.currentTarget;
    setValues((previous) => ({ ...previous, [name]: value }));
    setFieldErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const result = RegisterSchema.safeParse(values);
    if (!result.success) {
      setFieldErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setPending(true);
    try {
      const { username, password, displayName } = result.data;
      // Comme pour la connexion, c'est GuestRoute qui redirige vers /feed.
      await register(username, password, displayName);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setPending(false);
    }
  }

  return (
    <Layout header={<Header />}>
      <section className="auth">
        <h2 className="auth__title">Créer un compte</h2>
        <form className="auth__form" onSubmit={handleSubmit} noValidate>
          {FIELDS.map(({ name, label, type, autoComplete, hint }) => {
            const fieldId = `${id}-${name}`;
            const error = fieldErrors[name]?.[0];

            return (
              <Field key={name} htmlFor={fieldId} label={label} hint={hint} error={error}>
                <input
                  id={fieldId}
                  name={name}
                  type={type}
                  autoComplete={autoComplete}
                  value={values[name]}
                  onChange={(event) => handleChange(name, event)}
                  aria-invalid={error !== undefined}
                  aria-describedby={error ? `${fieldId}-hint ${fieldId}-error` : `${fieldId}-hint`}
                />
              </Field>
            );
          })}
          {serverError && <p className="error-message" role="alert">{serverError}</p>}
          <button className="btn btn--primary" type="submit" disabled={pending}>
            {pending ? "Création…" : "Créer mon compte"}
          </button>
        </form>
        <p className="auth__switch">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </section>
    </Layout>
  );
}
