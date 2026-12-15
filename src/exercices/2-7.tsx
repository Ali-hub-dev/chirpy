import { useState } from "react";

export function Todos() {
  const [todos, setTodos] = useState([
    { id: "a", text: "Apprendre React" },
    { id: "b", text: "Finir le TP" },
    { id: "c", text: "Se reposer" },
  ]);

  function remove(id: string) {
    setTodos((previous) => previous.filter((todo) => todo.id !== id));
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <input aria-label={`Tâche ${todo.id}`} defaultValue={todo.text} />
          <button type="button" onClick={() => remove(todo.id)}>
            Supprimer
          </button>
        </li>
      ))}
    </ul>
  );
}