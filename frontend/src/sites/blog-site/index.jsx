import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../blog-site/styles/blog.global.css";
import "./styles/index.css";

export default function BlogIndex() {
  return (
    <motion.div
      className="blog-index container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="page-title">📰 Welcome to the Blog</h1>
      <p className="page-desc">
        Explore articles on AI, coding, design, and tech news.
      </p>
      <div className="blog-links">
        <Link to="/blog/categories" className="btn btn-primary btn-lg">
          Browse Categories
        </Link>
        <Link to="/blog/authors" className="btn btn-outline btn-lg">
          Meet Our Authors
        </Link>
      </div>
    </motion.div>
  );
}
