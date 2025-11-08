import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { blogs } from "../data/blogs.js";
import "../styles/author.css";

export default function Author() {
  const { name } = useParams();
  const posts = blogs.filter(
    (p) => p.author.toLowerCase() === decodeURIComponent(name).toLowerCase()
  );

  return (
    <motion.div
      className="author-page container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="page-title">✍️ Posts by {decodeURIComponent(name)}</h1>
      {posts.length > 0 ? (
        <div className="blog-grid">
          {posts.map((post) => (
            <div key={post.id} className="blog-card">
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link
                to={`/blog/${post.slug}`}
                className="btn btn-outline btn-sm"
              >
                Read More →
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-text">No posts by this author.</p>
      )}
    </motion.div>
  );
}
