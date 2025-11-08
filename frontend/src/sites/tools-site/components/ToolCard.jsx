import React, { memo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Wrench, Sparkles } from "lucide-react";
import "../styles/toolcard.css";

const ToolCard = memo(({ tool }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/tools/${tool.id}`} className="tool-card">
        <div className="tool-header">
          <div className="tool-icon">
            {tool.icon === "ai" ? <Sparkles /> : <Wrench />}
          </div>
          <h3 className="tool-title">{tool.name}</h3>
        </div>

        <p className="tool-description">{tool.description}</p>

        <div className="tool-footer">
          <span className="tool-category">#{tool.category}</span>
          {tool.trending && <span className="tool-badge">🔥 Trending</span>}
        </div>
      </Link>
    </motion.div>
  );
});

export default ToolCard;
