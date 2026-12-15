import type { FormEvent } from "react";

export function Form() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const content = String(formData.get("content") ?? "");
    console.log(content);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Contenu
        <input name="content" />
      </label>
      <button type="submit">OK</button>
    </form>
  );
}