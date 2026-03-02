import { useState } from "react";
import { TodoForm } from "./components/todo-form";
import { TodoList } from "./components/todo-list";
import "./styles/main.css";

function App() {
  const [lista, setLista] = useState([]);

  function onAddTask(task) {
    // console.log("tudo certo!", task);
    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      time: new Date().toLocaleTimeString("pt-br", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    // const novaLista = [...lista, newTask]; // imutabilidade
    setLista((prevList) => [...prevList, newTask]);
  }

  // marcar como concluido
  function completeTask(id) {
    const taskExits = lista.find((item) => item.id === id);

    if (!taskExits) {
      alert("Item não encontrado!");
    }

    setLista((prevList) => {
      const newList = prevList.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            completed: !item.completed,
          };
        }

        return item;
      });

      return newList;
    });
    // console.log(id);
  }
  // remover tarefa
  function removeTask(id) {
    const taskExits = lista.find((item) => item.id === id);

    if (!taskExits) {
      alert("Item não encontrado!");
    }

    // setLista((prevList) => prevList.filter((item) => item.id !== id));
    setLista((prevList) => {
      const newList = prevList.filter((item) => item.id !== id);

      return newList;
    });
  }

  return (
    <div className="container">
      <h1 className="title">LabTodo</h1>

      {/* Todo Formulário */}
      <TodoForm onAddTask={onAddTask} />
      {/* Todo Lista */}
      <TodoList
        items={lista}
        completeTask={completeTask}
        removeTask={removeTask}
      />
    </div>
  );
}

export default App;
