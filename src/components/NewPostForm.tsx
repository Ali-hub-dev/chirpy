import { useId, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string, onCreated: () => void) => void;
  isPending: boolean;
  serverError: string | null;
}

export function NewPostForm({ onCreate, isPending, serverError }: NewPostFormProps) {
  const fieldId = useId();
  const [content, setContent] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const error = validationError ?? serverError;
  const remaining = MAX_POST_LENGTH - content.length;
  const counterClass = remaining < 0
    ? "post-form__counter is-over"
    : remaining < 20
      ? "post-form__counter is-warning"
      : "post-form__counter";
  const describedBy = [
    `${fieldId}-hint`,
    `${fieldId}-counter`,
    error ? `${fieldId}-error` : null,
  ].filter(Boolean).join(" ");

  function submitPost() {
    if (isPending) return;

    const result = PostSchema.safeParse({ content });

    if (!result.success) {
      setValidationError(result.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }

    setValidationError(null);
    // Le texte n'est effacé que si le serveur a accepté le post.
    onCreate(result.data.content, () => setContent(""));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitPost();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || (!event.ctrlKey && !event.metaKey) || event.nativeEvent.isComposing) {
      return;
    }

    event.preventDefault();
    if (!event.repeat && content.trim()) {
      submitPost();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field
        htmlFor={fieldId}
        label="Votre message"
        hint={`${MAX_POST_LENGTH} caractères maximum. Ctrl + Entrée ou Cmd + Entrée pour poster.`}
        error={error}
      >
        <textarea
          id={fieldId}
          name="content"
          rows={3}
          placeholder="Quoi de neuf ?"
          value={content}
          readOnly={isPending}
          onChange={(event) => {
            setContent(event.currentTarget.value);
            setValidationError(null);
          }}
          onKeyDown={handleKeyDown}
          aria-invalid={error !== null}
          aria-describedby={describedBy}
        />
      </Field>

      <div className="post-form__footer">
        <span id={`${fieldId}-counter`} className={counterClass}>
          {remaining} caractères restants
        </span>
        <button className="btn btn--primary" type="submit" disabled={isPending || !content.trim()}>
          {isPending ? "Envoi…" : "Poster"}
        </button>
      </div>
    </form>
  );
}
