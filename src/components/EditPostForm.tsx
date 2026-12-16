import { useId, useState } from "react";
import type { FormEvent } from "react";
import { useEditPost } from "../hooks/useEditPost";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import type { Post } from "../types";
import { Field } from "./Field";
import "./EditPostForm.css";

interface EditPostFormProps {
  post: Post;
  onClose: () => void;
}

export function EditPostForm({ post, onClose }: EditPostFormProps) {
  const fieldId = useId();
  const editPost = useEditPost();
  const [content, setContent] = useState(post.content);
  const [validationError, setValidationError] = useState<string | null>(null);

  const error = validationError ?? editPost.error?.message ?? null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = PostSchema.safeParse({ content });

    if (!result.success) {
      setValidationError(result.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }

    // Le formulaire ne se ferme que si le serveur a accepté.
    editPost.mutate({ postId: post.id, content: result.data.content }, { onSuccess: onClose });
  }

  return (
    <form className="edit-form" onSubmit={handleSubmit} noValidate>
      <Field
        htmlFor={fieldId}
        label="Modifier le post"
        hint={`${content.length} / ${MAX_POST_LENGTH} caractères`}
        error={error}
      >
        <textarea
          id={fieldId}
          name="content"
          rows={3}
          value={content}
          readOnly={editPost.isPending}
          onChange={(event) => {
            setContent(event.currentTarget.value);
            setValidationError(null);
          }}
          aria-invalid={error !== null}
          aria-describedby={error ? `${fieldId}-hint ${fieldId}-error` : `${fieldId}-hint`}
        />
      </Field>
      <div className="edit-form__footer">
        <button className="btn btn--primary btn--sm" type="submit" disabled={editPost.isPending}>
          {editPost.isPending ? "Enregistrement…" : "Enregistrer"}
        </button>
        <button
          className="btn btn--outline btn--sm"
          type="button"
          onClick={onClose}
          disabled={editPost.isPending}
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
