import React, { memo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageSquare, User } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import "../styles/threadcard.css";

const ThreadSkeleton = () => (
  <div className="thread-card skeleton">
    <div className="skeleton-line title"></div>
    <div className="skeleton-line small"></div>
    <div className="skeleton-line small short"></div>
  </div>
);

const ThreadCard = memo(({ thread, loading = false }) => {
  if (loading) return <ThreadSkeleton />;

  const timeAgo = formatDistanceToNow(new Date(thread.date), {
    addSuffix: true,
  });

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/forum/thread/${thread.id}`} className="thread-card">
        <h4 className="thread-title">{thread.title}</h4>

        <div className="thread-meta">
          <User className="icon" />
          <span>{thread.author}</span>
          <span className="dot">•</span>
          <span>{timeAgo}</span>
        </div>

        <div className="thread-footer">
          <div className="replies">
            <MessageSquare className="icon" />
            <span>{thread.replies?.length || 0} replies</span>
          </div>
          {thread.tags?.length > 0 && (
            <div className="tags">
              {thread.tags.map((tag) => (
                <span key={tag} className="tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
});

export default ThreadCard;
