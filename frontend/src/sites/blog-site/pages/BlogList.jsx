import React, { useState } from "react";
import { blogs } from "../data/blogs.js";
import BlogCard from "../components/BlogCard.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import "../styles/blog-list.css";

export default function BlogList() {
  const categories = [...new Set(blogs.map((b) => b.category))];
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? blogs : blogs.filter((b) => b.category === active);

  return (
    <section className="blog-list-section container">
      <header className="blog-list-header">
        <h2 className="blog-list-title">📝 All Blog Posts</h2>
        <p className="blog-list-subtitle">
          Filter and explore articles by category.
        </p>
      </header>

      <CategoryFilter
        categories={categories}
        active={active}
        setActive={setActive}
      />

      <div className="blog-list-grid">
        {filtered.map((b) => (
          <BlogCard key={b.id} blog={b} />
        ))}
      </div>
    </section>
  );
}
