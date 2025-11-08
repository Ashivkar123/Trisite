import React from "react";
import { Link } from "react-router-dom";
import { blogs } from "../data/blogs.js";
import BlogCard from "../components/BlogCard.jsx";
import AdSlot from "../../../common/components/AdSlot.jsx";
import { useAuth } from "../../../common/contexts/AuthContext.jsx";
import { motion } from "framer-motion";
import "../styles/blog-home.css";

export default function BlogHome() {
  const { user } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="container blog-home"
    >
      {/* === HEADER / HERO SECTION === */}
      <section className="blog-home-header">
        <h1 className="blog-home-title">📰 Blog</h1>
        <p className="blog-home-subtitle">
          Explore trending articles about AI, development, and tech insights —
          or share your own stories with the world.
        </p>

        {/* === Conditional Button === */}
        <div className="blog-actions">
          {user ? (
            <Link to="/blog/create" className="btn btn-primary">
              ✍️ Write a Blog
            </Link>
          ) : (
            <Link to="/auth/login" className="btn btn-outline">
              🔐 Login to Write
            </Link>
          )}
        </div>
      </section>

      {/* === AD SLOT === */}
      <AdSlot position="top of blog home" />

      {/* === BLOG LIST === */}
      <section className="blog-home-grid">
        {blogs.length > 0 ? (
          blogs.map((b) => <BlogCard key={b.id} blog={b} />)
        ) : (
          <p className="text-center text-gray-500 mt-6">
            No blogs found. Be the first to write one!
          </p>
        )}
      </section>

      {/* === Floating Write Button (For Logged-in Users) === */}
      {user && (
        <Link to="/blog/create" className="fab-create-blog" title="Write a Blog">
          ✍️
        </Link>
      )}
    </motion.div>
  );
}
