import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import BlogList from "./pages/BlogList.jsx";
import Category from "./pages/Category.jsx";
import Author from "./pages/Author.jsx";
import CreateBlog from "./pages/CreateBlog.jsx";

export default function BlogRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="post/:slug" element={<BlogPost />} /> {/* ✅ correct */}
      <Route path="category/:slug" element={<Category />} />
      <Route path="author/:name" element={<Author />} />
      <Route path="create" element={<CreateBlog />} />
      <Route path="list" element={<BlogList />} />
    </Routes>
  );
}
