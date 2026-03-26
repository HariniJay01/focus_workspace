import { useState, useEffect } from "react";

function TaskManager() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });

  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, { text: input, done: false }]);
      setInput("");
    }
  };

  const toggle = (i) => {
    const newTasks = [...tasks];
    newTasks[i].done = !newTasks[i].done;
    setTasks(newTasks);
  };

  const del = (i) => {
    setTasks(tasks.filter((_, idx) => idx !== i));
  };

  const edit = (i) => {
    const newText = prompt("Edit task:", tasks[i].text);
    if (newText) {
      const newTasks = [...tasks];
      newTasks[i].text = newText;
      setTasks(newTasks);
    }
  };

  const completed = tasks.filter((t) => t.done).length;

  return (
    <div className="card">
      <h2>✅ Tasks</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add task"
      />
      <button onClick={addTask}>Add</button>

      <p>Completed: {completed}</p>
      <p>Pending: {tasks.length - completed}</p>

      <ul>
        {tasks.map((t, i) => (
          <li key={i} style={{ textDecoration: t.done ? "line-through" : "" }}>
            {t.text}
            <button onClick={() => toggle(i)}>✔</button>
            <button onClick={() => edit(i)}>✏️</button>
            <button onClick={() => del(i)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;