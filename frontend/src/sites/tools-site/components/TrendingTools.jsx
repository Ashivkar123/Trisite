import React, { memo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import "../styles/trendingtools.css";

const TrendingTools = memo(({ trendingTools }) => {
  if (!trendingTools?.length) return null;

  return (
    <motion.section
      className="trendingtools-section"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="trendingtools-header">
        <Flame className="flame-icon" />
        <h3 className="trending-title">🔥 Trending Tools</h3>
      </div>

      <motion.div
        className="trending-grid"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
        initial="hidden"
        animate="visible"
      >
        {trendingTools.map((t) => (
          <motion.div
            key={t.id}
            className="trending-card-wrapper"
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Link to={`/tools/${t.id}`} className="trending-card">
              <div className="trending-card-header">
                <span className="tool-name">{t.name}</span>
                <span className="badge-hot">🔥</span>
              </div>
              <p className="tool-desc">{t.description}</p>
              <span className="tool-cat">#{t.category}</span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
});

export default TrendingTools;
