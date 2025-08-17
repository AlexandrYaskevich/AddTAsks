import { useState } from "react";
import AddTask from "./AddTask.jsx";


export default function TaskApp() {
  const [tasks, setTasks] = useState(initialTasks);
  const [editTaskId, setEditTaskId] = useState(null); 
  const [editText, setEditText] = useState("");

  function NewTask(value) {
    if (value.trim().length > 0)
      setTasks([
        ...tasks,
        {
          id: nextId++,
          text: value,
          done: false,
        },
      ]);
  }

  function ChangeDone(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function DeleteTsk(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

 
  function handleEditClick(id, currentText) {
    setEditTaskId(id);
    setEditText(currentText);
  }

  function handleEditChange(e) {
    setEditText(e.target.value);
  }


  function handleSave() {
    if (editTaskId !== null) {
      setTasks(
        tasks.map((t) => (t.id === editTaskId ? { ...t, text: editText } : t))
      );
      setEditTaskId(null);
    }
  }

  return (
    <div className="app">
      <div>
      <h1>Prague itinerary</h1>
      <AddTask NewTask={NewTask} />

      {tasks.map((t) => {
        return (
          <li className="tasks">
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => ChangeDone(t.id)}
            />

            {editTaskId === t.id ? (
              <>
                <input value={editText} onChange={handleEditChange} />
                <button onClick={handleSave}>Save</button>
                <button onClick={() => setEditTaskId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span style={{ marginLeft: "8px" }}>{t.text}</span>
                <button
                  onClick={() => handleEditClick(t.id, t.text)}
                  style={{ marginLeft: "8px" }}
                >
                  change task
                </button>
              </>
            )}

            <button onClick={() => DeleteTsk(t.id)}>delete task</button>
          </li>
        );
      })}
      </div>
    </div>
  );
}

let nextId = 3;
const initialTasks = [
  { id: 0, text: "Visit Kafka Museum", done: true },
  { id: 1, text: "Watch a puppet show", done: false },
  { id: 2, text: "Lennon Wall pic", done: false },
];

