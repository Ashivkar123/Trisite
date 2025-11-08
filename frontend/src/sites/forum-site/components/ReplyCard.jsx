import React, { memo } from "react";
import { motion } from "framer-motion";
import { formatDistanceToNow } from "date-fns";
import "../styles/replycard.css";

const ReplySkeleton = () => (
  <div className="reply-card skeleton">
    <div className="skeleton-avatar"></div>
    <div className="skeleton-lines">
      <div className="skeleton-line"></div>
      <div className="skeleton-line short"></div>
    </div>
  </div>
);

const ReplyCard = memo(({ reply, loading = false }) => {
  if (loading) return <ReplySkeleton />;

  const timeAgo = reply.date
    ? formatDistanceToNow(new Date(reply.date), { addSuffix: true })
    : "Just now";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="reply-card"
    >
      {/* Avatar Section */}
      <div className="reply-avatar">
        <img
          src={`https://api.dicebear.com/9.x/thumbs/svg?seed=${reply.user}`}
          alt={reply.user}
          className="avatar-img"
        />
      </div>

      {/* Text Section */}
      <div className="reply-content">
        <div className="reply-header">
          <span className="reply-user">{reply.user}</span>
          <span className="reply-time">• {timeAgo}</span>
        </div>
        <p className="reply-text">{reply.text}</p>
      </div>
    </motion.div>
  );
});

export default ReplyCard;
