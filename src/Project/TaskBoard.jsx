import { useState, useEffect } from "react";

export default function App() {
  // --- 1. STATE ---
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newTitle, setNewTitle] = useState("");
  const [filter, setFilter] = useState("all"); // "all" | "pending" | "completed"

  // --- 2. FETCH INITIAL TODOS ---
  useEffect(() => {
    const controller = new AbortController();

    async function fetchTodos() {
      setLoading(true);
      setError(null);

      try {
        // Grab the first 20 todos so the list stays easy to scan
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=20",
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

        const data = await res.json();
        setTodos(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchTodos();
    return () => controller.abort();
  }, []); // Runs once on mount

  // --- 3. CRUD HANDLERS (Immutably updating state) ---
  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function handleAdd(e) {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;

    const newTodo = {
      id: Date.now(), // Unique local ID for React keys
      userId: 1,
      title: trimmed,
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
    setNewTitle("");
  }

  function handleDelete(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // --- 4. DERIVED STATE ---
  const completedCount = todos.filter((t) => t.completed).length;
  const pendingCount = todos.length - completedCount;

  const visibleTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true;
  });

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      <h1>TaskBoard</h1>

      {/* Stats */}
      <p style={{ color: "#555" }}>
        Total: <strong>{todos.length}</strong> • Pending:{" "}
        <strong>{pendingCount}</strong> • Completed:{" "}
        <strong>{completedCount}</strong>
      </p>

      {/* Add Form */}
      <form onSubmit={handleAdd} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" style={{ padding: "8px 16px" }}>
          Add
        </button>
      </form>

      {/* Status Filter Buttons */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["all", "pending", "completed"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            style={{
              padding: "6px 12px",
              fontWeight: filter === status ? "bold" : "normal",
              background: filter === status ? "#222" : "#eee",
              color: filter === status ? "#fff" : "#222",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              textTransform: "capitalize",
            }}
          >
            {status}
          </button>
        ))}
      </div>

      {/* UI States */}
      {loading && <p>Loading tasks...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {!loading && !error && (
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
          {visibleTodos.map((todo) => (
            <li
              key={todo.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: 12,
                border: "1px solid #ddd",
                borderRadius: 8,
              }}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo.id)}
              />
              <span
                style={{
                  flex: 1,
                  textDecoration: todo.completed ? "line-through" : "none",
                  color: todo.completed ? "#888" : "#111",
                }}
              >
                {todo.title}
              </span>
              <button
                onClick={() => handleDelete(todo.id)}
                style={{ color: "#c00", cursor: "pointer" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}