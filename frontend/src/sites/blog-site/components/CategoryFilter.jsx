import React from "react";
import "../styles/category-filter.css";

export default function CategoryFilter({ categories, active, setActive }) {
  return (
    <div className="category-filter">
      <button
        className={`filter-btn ${active === "All" ? "active" : ""}`}
        onClick={() => setActive("All")}
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`filter-btn ${active === cat ? "active" : ""}`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
