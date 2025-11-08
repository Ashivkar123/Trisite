import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { forumThreads, forumCategories } from "../data/threads.js";
import ThreadCard from "../components/ThreadCard.jsx";
import AdSlot from "../../../common/components/AdSlot.jsx";
import { useAuth } from "../../../common/contexts/AuthContext.jsx";
import "../styles/categorythreads.css";

export default function CategoryThreads() {
  const { slug } = useParams();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(null);
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      // ✅ find category using forumCategories
      const cat = forumCategories.find(
        (c) => c.name.toLowerCase().replace(/\s+/g, "-") === slug
      );

      // ✅ filter threads based on category name
      const relatedThreads = forumThreads.filter(
        (t) => t.category.toLowerCase().replace(/\s+/g, "-") === slug
      );

      setCategory(cat);
      setThreads(relatedThreads);
      setLoading(false);
    }, 700);
  }, [slug]);

  if (!loading && !category) {
    return (
      <div className="categorythreads-container text-center">
        <p className="not-found">❌ Category not found.</p>
        <Link to="/forum" className="btn btn-outline mt-4">
          Go Back to Forum
        </Link>
      </div>
    );
  }

  if (!loading && category?.premiumOnly && !user?.isPremium) {
    return (
      <div className="categorythreads-container text-center premium-locked">
        <h2 className="locked-title">🔒 Premium Category</h2>
        <p className="locked-text">
          This category is available for Premium members only.
        </p>
        <Link to="/forum/premium" className="btn btn-primary mt-4">
          Upgrade to Premium
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      className="categorythreads-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* ===== Category Header ===== */}
      <header className="category-header">
        {loading ? (
          <div className="skeleton-title animate-pulse"></div>
        ) : (
          <>
            <h2 className="category-title">{category.name}</h2>
            {category.description && (
              <p className="category-description">{category.description}</p>
            )}
          </>
        )}
      </header>

      <AdSlot position="top of thread list" />

      {/* ===== Thread List ===== */}
      <motion.div
        className="thread-list"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 },
          },
        }}
      >
        {loading ? (
          Array(4)
            .fill(0)
            .map((_, i) => <ThreadCard key={i} loading />)
        ) : threads.length > 0 ? (
          threads.map((t) => (
            <motion.div
              key={t.id}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <ThreadCard thread={t} />
            </motion.div>
          ))
        ) : (
          <p className="no-threads">
            No threads yet in this category.{" "}
            <Link to="/forum" className="back-link">
              Go back
            </Link>
            .
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
