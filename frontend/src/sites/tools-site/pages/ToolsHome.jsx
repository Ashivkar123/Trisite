import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Wrench } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../common/contexts/AuthContext.jsx";
import { toolsData } from "../data/tools.js";
import ToolCategory from "../components/ToolCategory.jsx";
import TrendingTools from "../components/TrendingTools.jsx";
import AdSlot from "../../../common/components/AdSlot.jsx";
import "../styles/toolshome.css";

export default function ToolsHome() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const categories = useMemo(
    () => [...new Set(toolsData.map((t) => t.category))],
    []
  );

  const filteredTools = toolsData.filter(
    (t) =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const trendingTools = filteredTools.filter((t) => t.trending);

  return (
    <motion.div
      className="toolshome-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* ===== Hero Section ===== */}
      <section className="tools-hero">
        <motion.div
          className="tools-hero-content"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="hero-icon">
            <Wrench />
          </div>
          <h1 className="tools-title">🧰 Free Online Tools</h1>
          <p className="tools-subtitle">
            Supercharge your productivity with AI, SEO, image, and dev tools —
            all in one place.
          </p>
        </motion.div>

        {/* Hero Buttons */}
        <div className="tool-nav">
          {user ? (
            <>
              <Link to="create" className="btn btn-primary">
                ➕ Add a Tool
              </Link>
              <Link to="saved" className="btn btn-secondary">
                💾 Saved Results
              </Link>
              <Link to="trending" className="btn btn-outline">
                🔥 Trending
              </Link>
            </>
          ) : (
            <button
              className="btn btn-primary"
              onClick={() =>
                navigate("/auth/login", { state: { from: "/tools/create" } })
              }
            >
              🔐 Login to Add Tool
            </button>
          )}
        </div>

        {/* Search Bar */}
        <div className="tools-search">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search for a tool..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      <AdSlot position="top of tools home" />

      {/* ===== Categories ===== */}
      {categories.map((cat) => {
        const catTools = filteredTools.filter((t) => t.category === cat);
        if (catTools.length === 0) return null;
        return <ToolCategory key={cat} category={cat} tools={catTools} />;
      })}

      {/* ===== Trending Section ===== */}
      <TrendingTools trendingTools={trendingTools} />

      <AdSlot position="bottom of tools home" />
    </motion.div>
  );
}
