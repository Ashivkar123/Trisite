import React, { memo } from "react";
import { motion } from "framer-motion";
import ToolCard from "./ToolCard.jsx";
import "../styles/toolcategory.css";

const ToolCategory = memo(({ category, tools }) => {
  return (
    <motion.section
      className="toolcategory-section"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="toolcategory-header">
        <span className="category-bar" />
        <h2 className="category-title">{category}</h2>
      </div>

      <motion.div
        className="tool-grid"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 },
          },
        }}
        initial="hidden"
        animate="visible"
      >
        {tools.map((tool) => (
          <motion.div
            key={tool.id}
            variants={{
              hidden: { opacity: 0, y: 8 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <ToolCard tool={tool} />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
});

export default ToolCategory;
