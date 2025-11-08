import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../../common/contexts/AuthContext.jsx";
import "../../forum-site/styles/create-thread.css";

export default function CreateThread() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "", category: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      setError("You must be logged in to create a thread.");
      return;
    }
    if (!form.title || !form.content || !form.category) {
      setError("All fields are required.");
      return;
    }

    // Simulate submission
    console.log("Thread Created:", form);
    navigate("/forum");
  };

  return (
    <motion.div
      className="create-thread container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="page-title">📝 Create a New Thread</h1>
      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit} className="thread-form">
        <div className="form-group">
          <label>Category</label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. General Discussion"
          />
        </div>

        <div className="form-group">
          <label>Thread Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter your thread title"
          />
        </div>

        <div className="form-group">
          <label>Content</label>
          <textarea
            name="content"
            rows="6"
            value={form.content}
            onChange={handleChange}
            placeholder="Write your thread details..."
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Publish Thread
        </button>
      </form>
    </motion.div>
  );
}
