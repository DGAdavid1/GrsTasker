import React, { useState, useEffect } from "react";

export default function App() {
const [tasks, setTasks] = useState(() => {
  try {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
});
;

  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      done: false,
      isNew: true,
    };

    setTasks((prev) => [...prev, newTask]);
    setInputValue("");
  };

  const handleToggle = (id) => {
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    setTasks(updated);
  };

  const handleDelete = (id) => {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true; 
  });


  const filters = ["all", "active", "completed"]

  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col justify-center mt-12 w-full">
        <div className="w-full h-3/5 flex justify-center">
          <img src="logo_cu-removebg-preview.png" alt="logo" />
        </div>

        <div className="title-box">
          <h1 className="title-gradient">To do List</h1>
          <p className="subtitle-muted">Stay organized and productive</p>
        </div>

        <div className="flex flex-col justify-center items-center gap-32">
          <div className="flex flex-col justify-center items-center mt-8">
            <div className="mb-8 md:w-[200%]">
              <form className="relative" onSubmit={handleAdd}>
                <div className="form-wrapper">
                  <div className="form-inner flex items-center gap-2 p-2">
                    <input
                      className="form-input"
                      placeholder="Add a new task..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                    />
                    <button
                      aria-label="Add task"
                      className="form-button"
                      type="submit"
                      disabled={inputValue.trim() === ""}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-plus h-5 w-5"
                      >
                        <path d="M5 12h14"></path>
                        <path d="M12 5v14"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <div className="butoane flex justify-center gap-2">
              {filters.map(f => (
                <button
                  key={f}
                  id={f}
                  onClick={() => setFilter(f)}
                  className={filter === f ? "active" : ""}
                >
                  <span>{f[0].toUpperCase() + f.slice(1)}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            id="container-tasks"
            className="flex flex-col gap-4 items-center h-auto w-full"
          >
            {filteredTasks.length === 0 ? (
              <div className="text-gray-500 text-center mt-4">
                {filter === "completed"
                  ? "No completed tasks yet"
                  : filter === "active"
                  ? "No active tasks"
                  : "No tasks yet"}
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div
                  key={task.id}
                  id="child"
                  className={`flex items-center justify-between p-3 rounded w-1/2 shadow-sm ${
                    task.isNew ? "fade-in-left" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => handleToggle(task.id)} 
                      className="cursor-pointer h-5 w-5"
                    />
                    <span
                      className={`text-lg select-none ${
                        task.done ? "line-through text-gray-500" : ""
                      }`}
                    >
                      {task.text}
                    </span>
                  </div>
                  <button
                    aria-label={`Delete ${task.text}`}
                    onClick={() => handleDelete(task.id)}
                    className="cursor-pointer bg-transparent border-none outline-none"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className="w-5 h-5 text-red-500 hover:text-red-700"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 7h12m-9 4v6m6-6v6M9 3h6a1 1 0 011 1v1H8V4a1 1 0 011-1zM4 7h16l-1 12a2 2 0 01-2 2H7a2 2 0 01-2-2L4 7z"
                      />
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
