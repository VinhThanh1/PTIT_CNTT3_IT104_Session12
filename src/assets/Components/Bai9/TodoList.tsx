import TodoItem from "./TodoItem";

export default function TodoList() {
  return (
    <ul className="list-group mb-0">
      <TodoItem text="Cras justo odio" done />
      <TodoItem text="Cras justo odio" />
    </ul>
  );
}
