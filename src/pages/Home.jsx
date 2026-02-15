import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoList from "../components/TodoList";

const Home = () => {
  const { todos } = useContext(TodoContext);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "completed") return todo.completed;
      if (filter === "pending") return !todo.completed;
      return true;
    })
    .filter((todo) =>
      todo.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="p-6">
      <div className="flex gap-4 mb-4">
        <select
          className="border p-2"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>

        <input
          type="text"
          placeholder="Search..."
          className="border p-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <TodoList todos={filteredTodos} />
    </div>
  );
};

export default Home;
