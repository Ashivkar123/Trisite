import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./styles/index.css";

export default function ForumIndex() {
  return (
    <motion.div
      className="forum-index container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="page-title">💬 Welcome to the Forum</h1>
      <p className="page-desc">
        Join discussions, share knowledge, and connect with like-minded people.
      </p>
      <div className="forum-buttons">
        <Link to="/forum/create" className="btn btn-primary">
          📝 Create Thread
        </Link>
        <Link to="/forum/premium" className="btn btn-outline">
          🔒 Premium Access
        </Link>
      </div>
    </motion.div>
  );
}
