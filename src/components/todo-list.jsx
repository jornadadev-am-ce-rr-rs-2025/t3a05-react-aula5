import { TodoItem } from "./todo-item";

// data down
// [{}]
export function TodoList({ items = [], completeTask, removeTask }) {
  return (
    <div className="list">
      {items.map((item) => (
        <TodoItem
          key={item.id}
          data={item}
          completeTask={completeTask}
          removeTask={removeTask}
        />
        // props drilling
      ))}
    </div>
  );
}
