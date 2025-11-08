import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../../forum-site/styles/premium.css";

export default function Premium() {
  return (
    <motion.div
      className="premium-page container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="page-title">🔒 Premium Forum Access</h1>
      <p className="page-desc">
        Some categories and exclusive threads are reserved for our Premium
        members. Unlock them to enjoy full community benefits.
      </p>

      <div className="premium-card">
        <ul>
          <li>🌟 Access to premium discussions</li>
          <li>🚀 Early access to new tools</li>
          <li>💬 Private Q&A sessions</li>
        </ul>
        <Link to="/premium" className="btn btn-primary btn-lg">
          Upgrade to Premium
        </Link>
      </div>
    </motion.div>
  );
}
