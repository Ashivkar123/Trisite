import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { blogs } from "../data/blogs.js";
import "../styles/blog.global.css";
import "../styles/category.css";

export default function Category() {
  const { slug } = useParams();
  const posts = blogs.filter((p) => p.categorySlug === slug);
  const categoryName = posts[0]?.category || "Category";

  return (
    <motion.div
      className="blog-category container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="page-title">📂 {categoryName}</h1>
      {posts.length > 0 ? (
        <div className="blog-grid">
          {posts.map((post) => (
            <div key={post.id} className="blog-card">
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link to={`/blog/${post.slug}`} className="btn btn-outline btn-sm">
                Read More →
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-text">No posts found in this category.</p>
      )}
    </motion.div>
  );
}
