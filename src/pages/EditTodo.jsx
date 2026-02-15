import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";
import { useParams, useNavigate } from "react-router-dom";

const EditTodo = () => {
  const { id } = useParams();
  const { todos, dispatch } = useContext(TodoContext);
  const navigate = useNavigate();

  const existingTodo = todos.find((todo) => todo.id === id);

  const [title, setTitle] = useState(existingTodo?.title || "");
  const [description, setDescription] = useState(
    existingTodo?.description || ""
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "UPDATE_TODO",
      payload: {
        ...existingTodo,
        title,
        description,
      },
    });

    navigate("/");
  };

  return (
    <div className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          required
          type="text"
          className="border p-2 w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Update Task
        </button>
      </form>
    </div>
  );
};

export default EditTodo;
