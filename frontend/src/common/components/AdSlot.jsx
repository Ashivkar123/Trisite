import React from "react";
import { motion } from "framer-motion";
import "../styles/adslot.css";

export default function AdSlot({ position = "default" }) {
  return (
    <motion.div
      className={`adslot-container ${position.replace(/\s+/g, "-")}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Replace this div with your actual ad provider script / banner */}
      <div className="adslot-content">
        <p className="ad-label">Advertisement</p>
        <div className="ad-placeholder">
          <span>Ad Placeholder ({position})</span>
        </div>
      </div>
    </motion.div>
  );
}
