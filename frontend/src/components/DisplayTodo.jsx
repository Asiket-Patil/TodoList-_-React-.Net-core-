import axios from "axios";

export default function DisplayTodo({ todos, refresh }) {
 const handleDelete = async (id) => {
  try {
    const confirmDelete = confirm("Do you want to delete this todo?");
    if (!confirmDelete) return; // ❌ Stop if user cancels

    await axios.delete(`https://localhost:7004/api/todo/${id}`);
    refresh(); // ✅ Reload from backend
  } catch (err) {
    console.error("Error deleting todo:", err);
    alert("Failed to delete todo");
  }
};


  const handleMarkDone = async (todo) => {
    try {
      const updatedTodo = { ...todo, description:"welcome", status: true };
      await axios.put(`https://localhost:7004/api/todo/${todo.id}`, updatedTodo);
      refresh(); // ✅ Reload from backend
    } catch (err) {
      console.error("Error updating todo:", err);
      alert("Failed to update status");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-4">
      {todos.length === 0 ? (
        <p className="text-center text-gray-500">No Todos Available</p>
      ) : (
        todos.map((todo) => (
          <div key={todo.id} className="p-4 mb-2 bg-white rounded shadow flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold">{todo.title}</h2>
              <p>{todo.description}</p>
              <p className="text-sm text-gray-600">Due: {new Date(todo.dueDate).toLocaleDateString()}</p>
              <p>Status: {todo.status ? "✅ Done" : "❌ Pending"}</p>
            </div>
            <div className="flex gap-2">
              {!todo.status && (
                <button
                  onClick={() => handleMarkDone(todo)}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Mark Done
                </button>
              )}
              <button
                onClick={() => handleDelete(todo.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
