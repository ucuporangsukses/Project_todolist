import React from "react";

export default function TodoItem({ todo, onToggle, onDelete }) {
  const itemStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff",
    padding: "10px 15px",
    borderRadius: "8px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
    marginBottom: "10px",
  };

  const textStyle = {
    textDecoration: todo.completed ? "line-through" : "none",
    opacity: todo.completed ? 0.6 : 1,
    cursor: "pointer",
  };

  return (
    <li style={itemStyle}>
      <span style={textStyle} onClick={() => onToggle(todo.id)}>
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        style={{
          backgroundColor: "#ef4444",
          color: "white",
          border: "none",
          borderRadius: "6px",
          padding: "5px 10px",
          cursor: "pointer",
        }}
      >
        Hapus
      </button>
    </li>
  );
}
