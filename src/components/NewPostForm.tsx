import { useState } from "react";
import type { FormEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
}

export function NewPostForm({ onCreate }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;
  const counterClass = remaining < 0
    ? "post-form__counter is-over"
    : remaining < 20
      ? "post-form__counter is-warning"
      : "post-form__counter";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = PostSchema.safeParse({ content });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }

    onCreate(result.data.content);
    setContent("");
    setError(null);
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <label className="sr-only" htmlFor="new-post-content">
        Contenu du post
      </label>
      <textarea
        id="new-post-content"
        name="content"
        rows={3}
        placeholder="Quoi de neuf ?"
        value={content}
        onChange={(event) => {
          setContent(event.currentTarget.value);
          setError(null);
        }}
        aria-invalid={error !== null}
        aria-describedby={error ? "new-post-error new-post-counter" : "new-post-counter"}
      />

      {error && (
        <p id="new-post-error" className="post-form__error" role="alert">
          {error}
        </p>
      )}

      <div className="post-form__footer">
        <span id="new-post-counter" className={counterClass}>
          {remaining} caractères restants
        </span>
        <button className="btn btn--primary" type="submit" disabled={!content.trim()}>
          Poster
        </button>
      </div>
    </form>
  );
}