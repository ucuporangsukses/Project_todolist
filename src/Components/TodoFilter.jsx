import React from "react";

export default function TodoFilter({ currentFilter, onFilterChange }) {
  const filters = ["All", "Active", "Completed"];

  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "10px", margin: "20px 0" }}>
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: currentFilter === filter ? "2px solid #007bff" : "1px solid #ccc",
            background: currentFilter === filter ? "#007bff" : "#fff",
            color: currentFilter === filter ? "#fff" : "#000",
            cursor: "pointer",
            fontWeight: currentFilter === filter ? "bold" : "normal",
          }}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
