import { useEffect, useState } from "react";
import axios from "axios";
import TodoName from "./components/TodoName";
import AddTodo from "./components/AddTodo";
import DisplayTodo from "./components/DisplayTodo";

export default function App() {
  const [todos, setTodos] = useState([]);

  // ✅ Fetch from backend only
  const fetchTodos = async () => {
    try {
      const res = await axios.get("https://localhost:7004/api/todo");
      setTodos(res.data);
    } catch (err) {
      console.error("Error fetching todos:", err);
    }
  };

  // ✅ After any action, just refresh list
  const refreshTodos = () => fetchTodos();

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <TodoName />
      {/* Pass refreshTodos so AddTodo can call it after API success */}
      <AddTodo onAdded={refreshTodos} />
      {/* Pass refreshTodos so DisplayTodo can call it after delete/update */}
      <DisplayTodo todos={todos} refresh={refreshTodos} />
    </div>
  );
}
