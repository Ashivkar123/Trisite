import React from "react";
import { Link } from "react-router-dom";
import "../styles/blog-card.css";

export default function BlogCard({ blog }) {
  return (
    <div className="blog-card">
      <img
        src={blog.thumbnail}
        alt={blog.title}
        className="blog-card-thumbnail"
      />

      <div className="blog-card-content">
        <Link to={`/blog/post/${blog.slug}`} className="blog-card-title">
          {blog.title}
        </Link>

        <p className="blog-card-meta">
          By {blog.author} • {new Date(blog.date).toLocaleDateString()}
        </p>

        <p className="blog-card-excerpt">{blog.excerpt}</p>

        <Link to={`/blog/post/${blog.slug}`} className="blog-card-link">
          Read More →
        </Link>
      </div>
    </div>
  );
}
