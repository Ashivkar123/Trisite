import React from "react";
import { Link } from "react-router-dom";
import { blogs } from "../data/blogs.js";
import "../styles/trending-section.css";

export default function TrendingSection() {
  const trending = blogs.slice(0, 2); // top 2 mock trending

  return (
    <section className="trending-section">
      <h3 className="trending-heading">🔥 Trending Articles</h3>

      <div className="trending-grid">
        {trending.map((blog) => (
          <Link
            key={blog.id}
            to={`/blog/post/${blog.slug}`}
            className="trending-card"
          >
            <div className="trending-thumbnail-wrapper">
              <img
                src={blog.thumbnail}
                alt={blog.title}
                className="trending-thumbnail"
              />
            </div>

            <div className="trending-content">
              <h4 className="trending-title">{blog.title}</h4>
              <p className="trending-meta">
                {new Date(blog.date).toLocaleDateString()}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
