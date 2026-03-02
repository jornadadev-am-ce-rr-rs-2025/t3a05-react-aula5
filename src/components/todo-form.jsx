import { useState } from "react";

export function TodoForm({ onAddTask }) {
  const [state, setState] = useState("");

  function onSubmit(event) {
    event.preventDefault();

    if (state.trim().length === 0) {
      alert("Informe o nome da tarefa");
    }

    onAddTask(state);
    setState("");
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Nome da tarefa"
        value={state}
        onChange={(event) => setState(event.target.value)}
      />

      <button type="submit">Adicionar</button>
    </form>
  );
}
