// src/sites/forum-site/data/threads.js
import avatar1 from "../assets/avatar1.jpg";
import avatar2 from "../assets/avatar2.jpg";
import avatar3 from "../assets/avatar3.jpg";

/* ===========================================================
   🧵 THREADS DATA — used inside each category or thread list
   =========================================================== */
export const forumThreads = [
  {
    id: "101",
    title: "How to deploy a MERN app on Render?",
    author: "CoderA",
    avatar: avatar1,
    replies: [],
    views: 340,
    lastActive: "2h ago",
    category: "Deployment",
  },
  {
    id: "102",
    title: "React performance optimization tips?",
    author: "DevGuru",
    avatar: avatar2,
    replies: [],
    views: 210,
    lastActive: "5h ago",
    category: "React",
  },
  {
    id: "103",
    title: "Best practices for secure authentication?",
    author: "Altamash",
    avatar: avatar3,
    replies: [],
    views: 420,
    lastActive: "1d ago",
    category: "Security",
  },
];

/* ===========================================================
   📂 CATEGORIES DATA — used in ForumHome.jsx for category grid
   =========================================================== */
export const forumCategories = [
  {
    id: "c1",
    name: "General Discussion",
    slug: "general-discussion",
    description: "Talk about anything related to tech and programming.",
    icon: "💬",
    premiumOnly: false,
  },
  {
    id: "c2",
    name: "React & Frontend",
    slug: "react-frontend",
    description: "Discuss React, UI frameworks, and performance tips.",
    icon: "⚛️",
    premiumOnly: false,
  },
  {
    id: "c3",
    name: "MERN Stack Help",
    slug: "mern-stack-help",
    description: "Get help and share resources for MERN stack projects.",
    icon: "🧩",
    premiumOnly: false,
  },
  {
    id: "c4",
    name: "AI & Tools",
    slug: "ai-tools",
    description: "Discover AI tools and automation ideas.",
    icon: "🤖",
    premiumOnly: true,
  },
];
