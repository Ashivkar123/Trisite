import React from "react";
import { Link } from "react-router-dom";
import { forumCategories } from "../data/threads.js";
import CategoryCard from "../components/CategoryCard.jsx";
import AdSlot from "../../../common/components/AdSlot.jsx";
import { useAuth } from "../../../common/contexts/AuthContext.jsx";
import { motion } from "framer-motion";
import "../styles/forumhome.css";

export default function ForumHome() {
  const { user } = useAuth();

  const visibleCategories = forumCategories.filter(
    (cat) => !cat.premiumOnly || user?.isPremium
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="container forum-home"
    >
      {/* === HERO SECTION === */}
      <div className="forum-hero">
        <h1 className="text-3xl font-bold mb-4 text-gradient">
          Forum Categories
        </h1>
        <p className="text-gray-400 mb-6">
          Join discussions, share ideas, and connect with other members.
        </p>

        {/* ✅ Only show Create Thread if user is logged in */}
        {user ? (
          <div className="forum-actions">
            <Link to="/forum/create" className="btn btn-primary">
              📝 Create Thread
            </Link>
          </div>
        ) : (
          <div className="forum-actions">
            <Link to="/auth/login" className="btn btn-outline">
              🔐 Login to Post
            </Link>
          </div>
        )}
      </div>

      {/* === AD SLOT === */}
      <AdSlot position="top of forum home" />

      {/* === CATEGORY LIST === */}
      <div className="grid md:grid-cols-2 gap-3 mt-4">
        {visibleCategories.map((cat) => (
          <CategoryCard key={cat.id} cat={cat} />
        ))}
      </div>

      {!user?.isPremium && (
        <p className="text-sm text-gray-500 mt-6 text-center">
          🔒 Some premium categories are hidden.{" "}
          <a href="/premium" className="text-blue-600 underline">
            Upgrade now
          </a>
          .
        </p>
      )}

      {/* === Floating Create Thread Button === */}
      {user && (
        <Link
          to="/forum/create"
          className="fab-create-thread"
          title="Create Thread"
        >
          📝
        </Link>
      )}
    </motion.div>
  );
}
