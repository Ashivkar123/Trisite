import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AdSlot from "../../../common/components/AdSlot.jsx";
import "../styles/saved-results.css";
import "../styles/tool-nav.css";
import "../../../common/styles/global.css";

export default function SavedResults() {
  const [results, setResults] = useState([
    {
      id: 1,
      tool: "Image Resizer",
      date: "2025-11-07",
      output: "Resized 1920x1080 → 1080x720",
    },
    {
      id: 2,
      tool: "Text Summarizer",
      date: "2025-11-06",
      output: "Generated summary of 250 words → 52 words",
    },
  ]);

  const handleDelete = (id) => {
    setResults(results.filter((r) => r.id !== id));
  };

  return (
    <motion.div
      className="saved-results container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="page-title">💾 Saved Results</h1>

      <div className="tool-nav">
        <Link to="../" className="btn btn-outline">🏠 All Tools</Link>
        <Link to="../create" className="btn btn-primary">➕ Add Tool</Link>
        <Link to="../trending" className="btn btn-secondary">🔥 Trending</Link>
      </div>

      <AdSlot position="top of saved results" />

      {results.length > 0 ? (
        <div className="results-list">
          {results.map((r) => (
            <div key={r.id} className="result-card">
              <h3>{r.tool}</h3>
              <p className="result-output">{r.output}</p>
              <div className="result-meta">
                <span>{r.date}</span>
                <button
                  className="btn-outline-sm"
                  onClick={() => handleDelete(r.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-text">No saved results yet.</p>
      )}

      <AdSlot position="bottom of saved results" />
    </motion.div>
  );
}
