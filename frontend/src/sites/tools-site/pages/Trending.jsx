import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { toolsData } from "../data/tools.js";
import AdSlot from "../../../common/components/AdSlot.jsx";
import "../styles/trending.css";
import "../styles/tool-nav.css";
import "../../../common/styles/global.css";

export default function Trending() {
  const trendingTools = toolsData.filter((t) => t.trending);

  return (
    <motion.div
      className="trending-tools container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="page-title">🔥 Trending Tools</h1>
      <p className="page-desc">
        These tools are making waves this week! Try the most-used utilities on
        TriSite.
      </p>

      <div className="tool-nav">
        <Link to="../" className="btn btn-outline">
          🏠 All Tools
        </Link>
        <Link to="../create" className="btn btn-primary">
          ➕ Add Tool
        </Link>
        <Link to="../saved" className="btn btn-secondary">
          💾 Saved
        </Link>
      </div>

      <AdSlot position="top of trending tools" />

      <div className="trending-grid">
        {trendingTools.map((tool) => (
          <div key={tool.id} className="tool-card">
            <h3>{tool.name}</h3>
            <p>{tool.description}</p>
            <Link to={`../${tool.id}`} className="btn-outline-sm">
              Try Now →
            </Link>
          </div>
        ))}
      </div>

      <AdSlot position="bottom of trending tools" />
    </motion.div>
  );
}
