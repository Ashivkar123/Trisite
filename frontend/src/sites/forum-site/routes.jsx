import React from "react";
import { Routes, Route } from "react-router-dom";
import ForumHome from "./pages/ForumHome.jsx";
import CategoryThreads from "./pages/CategoryThreads.jsx";
import ThreadView from "./pages/ThreadView.jsx";
import CreateThread from "./pages/CreateThread.jsx";
import Premium from "./pages/Premium.jsx";

export default function ForumRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ForumHome />} />
      <Route path="/create" element={<CreateThread />} />
      <Route path="/premium" element={<Premium />} />
      <Route path="/thread/:id" element={<ThreadView />} />
      {/* ✅ keep category route last to prevent path conflict */}
      <Route path="/:slug" element={<CategoryThreads />} />
    </Routes>
  );
}
