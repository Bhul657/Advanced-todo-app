import TodoItem from "./TodoItem";

const TodoList = ({ todos }) => {
  if (todos.length === 0)
    return <p className="text-center mt-4">No tasks found.</p>;

  return (
    <div className="space-y-4 mt-4">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
