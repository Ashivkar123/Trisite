import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { toolsData } from "../data/tools.js";
import AdSlot from "../../../common/components/AdSlot.jsx";
import { useAuth } from "../../../common/contexts/AuthContext.jsx";
import "../styles/toolpage.css";

export default function ToolPage() {
  const { toolId } = useParams();
  const { user } = useAuth();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(true);

  const tool = toolsData.find((t) => t.id === toolId);

  useEffect(() => {
    // Simulate small loading delay for animation
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [toolId]);

  if (!tool && !loading) {
    return (
      <motion.div
        className="toolpage-container text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h2 className="not-found">Tool not found ❌</h2>
      </motion.div>
    );
  }

  // Premium gate check
  if (!loading && tool?.premiumOnly && !user?.isPremium) {
    return (
      <motion.div
        className="toolpage-container premium-locked"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h2 className="locked-title">🔒 Premium Tool</h2>
        <p className="locked-text">
          This tool is available for Premium members only.
        </p>
        <a href="/premium" className="upgrade-btn">
          Upgrade to Premium
        </a>
      </motion.div>
    );
  }

  const handleRun = () => {
    if (!input.trim()) return;
    setOutput(`✨ Processed output for "${input}" using ${tool.name}`);
  };

  return (
    <motion.div
      className="toolpage-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {loading ? (
        <div className="skeleton-loader animate-pulse">
          <div className="skeleton-title"></div>
          <div className="skeleton-desc"></div>
        </div>
      ) : (
        <>
          <h1 className="toolpage-title">{tool.name}</h1>
          <p className="toolpage-desc">{tool.description}</p>

          <AdSlot position="top of tool page" />

          <motion.div
            className="tool-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <textarea
              placeholder={`Enter your ${tool.inputs?.[0] || "text"} here...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="tool-input"
              rows="4"
            />

            <button className="tool-run-btn" onClick={handleRun}>
              Run {tool.name}
            </button>

            {output && (
              <motion.div
                className="tool-output"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="output-title">Output:</h4>
                <div className="output-box">{output}</div>
              </motion.div>
            )}
          </motion.div>

          {!user?.isPremium && <AdSlot position="bottom of tool page" />}
        </>
      )}
    </motion.div>
  );
}
