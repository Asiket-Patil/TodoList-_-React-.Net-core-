import { useState } from "react";
import axios from "axios";

export default function AddTodo({ onAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !dueDate) return alert("Fill all fields");

    const newTodo = { title, description, dueDate, status: false };

    try {
      await axios.post("https://localhost:7004/api/todo", newTodo);
      onAdded(); // ✅ Refresh todos from backend
      setTitle("");
      setDescription("");
      setDueDate("");
    } catch (err) {
      console.error("Error adding todo:", err);
      alert("Failed to add todo");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded shadow-md max-w-md mx-auto">
      <input
        type="text"
        placeholder="Title"
        className="border p-2 w-full mb-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Description"
        className="border p-2 w-full mb-2"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>
      <input
        type="date"
        className="border p-2 w-full mb-2"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Add Todo
      </button>
    </form>
  );
}
