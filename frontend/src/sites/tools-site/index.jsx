import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/index.css";

export default function ToolsIndex() {
  return (
    <motion.div
      className="tools-index container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="page-title">🧰 Tools Hub</h1>
      <p className="page-desc">
        Use free online AI, SEO, and developer tools — all in one integrated
        workspace.
      </p>
      <div className="tools-buttons">
        <Link to="/tools/trending" className="btn btn-primary">
          🔥 Trending Tools
        </Link>
        <Link to="/tools/saved" className="btn btn-outline">
          💾 Saved Results
        </Link>
      </div>
    </motion.div>
  );
}
