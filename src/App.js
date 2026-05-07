import React, { useState } from "react";
import "./App.css";

const initialData = {
  todo: [
    { id: 1, text: "Design Login Page", priority: "high" },
    { id: 2, text: "Write API Docs", priority: "medium" },
    { id: 3, text: "Fix Navbar Bug", priority: "low" },
  ],
  inProgress: [
    { id: 4, text: "Build Dashboard", priority: "high" },
    { id: 5, text: "Integrate Payment", priority: "medium" },
  ],
  done: [
    { id: 6, text: "Setup Project", priority: "low" },
    { id: 7, text: "Create Database", priority: "medium" },
  ],
};

const columnTitles = {
  todo: "To Do",
  inProgress: "In Progress",
  done: "Done",
};

const priorityOptions = ["high", "medium", "low"];

const priorityColors = {
  high:   { bg: "#fff0f0", badge: "#e74c3c", label: "🔴 High"   },
  medium: { bg: "#fffbf0", badge: "#f39c12", label: "🟡 Medium" },
  low:    { bg: "#f0fff4", badge: "#27ae60", label: "🟢 Low"    },
};

function App() {
  const [tasks, setTasks] = useState(initialData);
  const [draggedTask, setDraggedTask] = useState(null);
  const [sourceColumn, setSourceColumn] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [editText, setEditText] = useState("");
  const [editPriority, setEditPriority] = useState("medium");

  // ─── Drag & Drop ───────────────────────────────
  const handleDragStart = (task, column) => {
    setDraggedTask(task);
    setSourceColumn(column);
  };

  const handleDrop = (targetColumn) => {
    if (!draggedTask || sourceColumn === targetColumn) return;
    const sourceTasks = tasks[sourceColumn].filter((t) => t.id !== draggedTask.id);
    const targetTasks = [...tasks[targetColumn], draggedTask];
    setTasks({ ...tasks, [sourceColumn]: sourceTasks, [targetColumn]: targetTasks });
    setDraggedTask(null);
    setSourceColumn(null);
  };

  const handleDragOver = (e) => e.preventDefault();

  // ─── Add Card ──────────────────────────────────
  const handleAddCard = (column) => {
    const newTask = { id: Date.now(), text: "New Task", priority: "medium" };
    setTasks({ ...tasks, [column]: [...tasks[column], newTask] });
    setEditingTask(newTask.id);
    setEditText("New Task");
    setEditPriority("medium");
  };

  // ─── Delete Card ───────────────────────────────
  const handleDelete = (taskId, column) => {
    const updated = tasks[column].filter((t) => t.id !== taskId);
    setTasks({ ...tasks, [column]: updated });
  };

  // ─── Edit Card ─────────────────────────────────
  const handleEditClick = (task) => {
    setEditingTask(task.id);
    setEditText(task.text);
    setEditPriority(task.priority);
  };

  const handleEditSave = (taskId, column) => {
    if (!editText.trim()) return;
    const updated = tasks[column].map((t) =>
      t.id === taskId ? { ...t, text: editText, priority: editPriority } : t
    );
    setTasks({ ...tasks, [column]: updated });
    setEditingTask(null);
    setEditText("");
    setEditPriority("medium");
  };

  return (
    <div className="app">
      <h1 className="title">Drag & Drop Task Board</h1>

      {/* Priority Legend */}
      <div className="legend">
        {priorityOptions.map((p) => (
          <span key={p} className="legend-item" style={{ color: priorityColors[p].badge }}>
            {priorityColors[p].label}
          </span>
        ))}
      </div>

      <div className="board">
        {Object.keys(tasks).map((column) => (
          <div
            key={column}
            className={`column ${column}`}
            onDrop={() => handleDrop(column)}
            onDragOver={handleDragOver}
          >
            {/* Column Header */}
            <div className="column-header">
              <h2 className="column-title">{columnTitles[column]}</h2>
              <button className="btn add" onClick={() => handleAddCard(column)}>+ Add</button>
            </div>
            <div className="task-count">{tasks[column].length} tasks</div>

            {/* Cards */}
            {tasks[column].map((task) => (
              <div
                key={task.id}
                className="card"
                draggable={editingTask !== task.id}
                onDragStart={() => handleDragStart(task, column)}
                style={{ backgroundColor: priorityColors[task.priority].bg }}
              >
                {editingTask === task.id ? (
                  // ─── Edit Mode ───
                  <div className="edit-mode">
                    <input
                      className="edit-input"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleEditSave(task.id, column)}
                      autoFocus
                    />
                    {/* Priority Selector */}
                    <div className="priority-selector">
                      {priorityOptions.map((p) => (
                        <button
                          key={p}
                          className={`priority-btn ${p} ${editPriority === p ? "active" : ""}`}
                          onClick={() => setEditPriority(p)}
                        >
                          {priorityColors[p].label}
                        </button>
                      ))}
                    </div>
                    <div className="edit-buttons">
                      <button className="btn save" onClick={() => handleEditSave(task.id, column)}>Save</button>
                      <button className="btn cancel" onClick={() => setEditingTask(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  // ─── View Mode ───
                  <div className="card-content">
                    <div className="card-left">
                      <span className="card-text">{task.text}</span>
                      <span
                        className="priority-badge"
                        style={{ backgroundColor: priorityColors[task.priority].badge }}
                      >
                        {priorityColors[task.priority].label}
                      </span>
                    </div>
                    <div className="card-actions">
                      <button className="btn edit" onClick={() => handleEditClick(task)}>✏️</button>
                      <button className="btn delete" onClick={() => handleDelete(task.id, column)}>🗑️</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;