import React, { useState } from "react";

function TodoApp() {
  const [text, setText] = useState("");
  const [task, setTask] = useState([]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;

    const newTask = {
      id: Date.now(),
      name: text,
      completed: false,
    };

    setTask([...task, newTask]);
    setText("");
  };

  const handleDelete = (id) => {
    setTask(task.filter((t) => t.id !== id));
  };

  const handleEdit = (id) => {
    const newName = prompt("Enter new task name");
    if (newName && newName.trim() !== "") {
      setTask(task.map((t) => (t.id === id ? { ...t, name: newName } : t)));
    }
  };

  const handleToggle = (id) => {
    setTask(
      task.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-lg bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
          Todo App
        </h1>

        <form onSubmit={handleAdd} className="flex gap-2 mb-6">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a task..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
          >
            Add
          </button>
        </form>

        <ul className="space-y-2">
          {task.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center border border-gray-200 rounded-md px-3 py-2"
            >
              <span
                className={`flex-1 ${
                  t.completed ? "line-through text-gray-400" : "text-gray-700"
                }`}
              >
                {t.name}
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => handleToggle(t.id)}
                  className="px-3 py-1 text-sm bg-green-500 hover:bg-green-600 text-white rounded-md"
                >
                  {t.completed ? "Undo" : "Done"}
                </button>

                <button
                  onClick={() => handleEdit(t.id)}
                  className="px-3 py-1 text-sm bg-yellow-500 hover:bg-yellow-600 text-white rounded-md"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(t.id)}
                  className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoApp;
