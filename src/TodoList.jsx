import { useState } from "react";
import "./index.css";

export default function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!task.trim()) return;
    setTasks([...tasks, task]);
    setTask("");
  }

  function handleRemove(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Todo List</h1>
        <form onSubmit={handleSubmit} className="form-inline">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="input"
          />
          <button type="submit" className="btn">
            Add
          </button>
        </form>

        <ul className="todo-list">
          {tasks.map((t, index) => (
            <li key={index} className="todo-item">
              <span>{t}</span>
              <button
                onClick={() => handleRemove(index)}
                className="btn-remove"
              >
                ✖
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
