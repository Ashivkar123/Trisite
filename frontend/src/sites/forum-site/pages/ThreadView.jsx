import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { forumThreads } from "../data/threads.js";
import ReplyCard from "../components/ReplyCard.jsx";
import AdSlot from "../../../common/components/AdSlot.jsx";
import { useAuth } from "../../../common/contexts/AuthContext.jsx";
import "../styles/threadview.css";

export default function ThreadView() {
  const { id } = useParams();
  const { user } = useAuth();
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [thread, setThread] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      const foundThread = forumThreads.find((t) => t.id === id);
      setThread(foundThread ? { ...foundThread, replies: [] } : null);
      setLoading(false);
    }, 600);
  }, [id]);

  if (loading)
    return (
      <div className="threadview-container">
        <div className="thread-skeleton animate-pulse">
          <div className="skeleton-title"></div>
          <div className="skeleton-meta"></div>
          <div className="skeleton-line"></div>
        </div>
        <AdSlot position="top of thread" />
        <div className="space-y-3">
          {Array(3)
            .fill(0)
            .map((_, i) => (
              <ReplyCard key={i} loading />
            ))}
        </div>
      </div>
    );

  if (!thread)
    return <p className="not-found text-center">Thread not found.</p>;

  const handleReply = () => {
    if (!user) return alert("Login to reply!");
    if (!reply.trim()) return;
    const newReply = {
      id: Date.now(),
      user: user.name || "Guest",
      text: reply,
      date: new Date(),
    };
    setThread((prev) => ({
      ...prev,
      replies: [...(prev.replies || []), newReply],
    }));
    setReply("");
  };

  return (
    <motion.div
      className="threadview-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="threadview-title">{thread.title}</h2>
      <p className="threadview-meta">
        By <span className="author">{thread.author}</span> • {thread.lastActive}
      </p>

      <AdSlot position="top of thread" />

      <div className="reply-list">
        {thread.replies?.length > 0 ? (
          thread.replies.map((r) => <ReplyCard key={r.id} reply={r} />)
        ) : (
          <p className="no-replies">No replies yet. Be the first to comment!</p>
        )}
      </div>

      <AdSlot position="bottom of thread" />

      <div className="reply-box">
        <textarea
          className="reply-input"
          rows="3"
          placeholder={
            user ? "Write your reply..." : "Login to post a reply..."
          }
          disabled={!user}
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          maxLength={500}
        />
        <div className="reply-footer">
          <span className="char-count">{reply.length}/500</span>
          <button
            className="btn-reply"
            onClick={handleReply}
            disabled={!user || !reply.trim()}
          >
            Post Reply
          </button>
        </div>
      </div>
    </motion.div>
  );
}
