import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import { Link } from "react-router-dom";

const TodoItem = ({ todo }) => {
  const { dispatch } = useContext(TodoContext);

  return (
    <div
      className={`p-4 rounded shadow flex justify-between items-center ${
        todo.completed ? "bg-green-100" : "bg-white"
      }`}
    >
      <div>
        <h2
          className={`font-bold ${
            todo.completed ? "line-through text-gray-500" : ""
          }`}
        >
          {todo.title}
        </h2>
        <p className="text-sm text-gray-600">{todo.description}</p>
      </div>

      <div className="space-x-2">
        <button
          onClick={() =>
            dispatch({ type: "TOGGLE_TODO", payload: todo.id })
          }
          className="px-2 py-1 bg-yellow-400 rounded"
        >
          Toggle
        </button>

        <Link
          to={`/edit/${todo.id}`}
          className="px-2 py-1 bg-blue-500 text-white rounded"
        >
          Edit
        </Link>

        <button
          onClick={() =>
            dispatch({ type: "DELETE_TODO", payload: todo.id })
          }
          className="px-2 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
