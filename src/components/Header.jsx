import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Advanced To-Do App</h1>
      <nav className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/add">Add Task</Link>
      </nav>
    </header>
  );
};

export default Header;
