import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "../common/components/Layout.jsx";
import BlogRoutes from "../sites/blog-site/routes.jsx";
import ForumRoutes from "../sites/forum-site/routes.jsx";
import ToolsRoutes from "../sites/tools-site/routes.jsx";
import Login from "../common/components/auth/Login.jsx";
import Signup from "../common/components/auth/Signup.jsx";
import PremiumPage from "../common/components/PremiumPage.jsx";
import Home from "./pages/Home.jsx";
import "../common/styles/layout.global.css";
import "../sites/tools-site/styles/layout.global.css";
import "../sites/forum-site/styles/layout.global.css";
import "../sites/blog-site/styles/layout.global.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* === Main Home Page === */}
        <Route index element={<Home />} />

        {/* === Sub-Sites === */}
        <Route path="blog/*" element={<BlogRoutes />} />
        <Route path="forum/*" element={<ForumRoutes />} />
        <Route path="tools/*" element={<ToolsRoutes />} />

        {/* === Auth Routes === */}
        <Route path="auth/login" element={<Login />} />
        <Route path="auth/signup" element={<Signup />} />

        {/* === Premium Page === */}
        <Route path="premium" element={<PremiumPage />} />
      </Route>
    </Routes>
  );
}

