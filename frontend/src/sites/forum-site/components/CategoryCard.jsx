import React, { memo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/categorycard.css";

const CategoryCard = memo(({ cat }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="category-wrapper"
    >
      <Link
        to={`/forum/${cat.slug}`}
        className={`category-card ${cat.premiumOnly ? "premium" : ""}`}
        aria-label={`Category: ${cat.name}`}
      >
        <div className="category-top">
          <div className="category-icon">{cat.icon}</div>
          <div className="category-text">
            <h3 className="category-title">{cat.name}</h3>
            {cat.description && (
              <p className="category-description">{cat.description}</p>
            )}
          </div>
        </div>

        {cat.premiumOnly && (
          <span className="premium-badge" title="Premium Category">
            ✨ Premium
          </span>
        )}
      </Link>
    </motion.div>
  );
});

export default CategoryCard;
