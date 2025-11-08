import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AdSlot from "../../../common/components/AdSlot.jsx";
import { useAuth } from "../../../common/contexts/AuthContext.jsx";
import "../../../common/styles/global.css";
import "../styles/createtool.css";
import "../styles/tool-nav.css";

export default function CreateTool() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    inputs: "",
  });
  const [error, setError] = useState("");

  if (!user) {
    return (
      <div className="container text-center mt-16">
        <h2 className="text-xl font-bold mb-3">🔒 Login Required</h2>
        <p className="text-gray-600 mb-4">
          Please log in to submit or create a new tool.
        </p>
        <a href="/auth/login" className="btn btn-primary">
          Go to Login
        </a>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.description) {
      setError("Tool name and description are required.");
      return;
    }
    console.log("Tool Submitted:", form);
    alert("✅ Tool saved successfully (mock mode).");
    navigate("..");
  };

  return (
    <div className="container max-w-4xl mx-auto create-tool-page">
      <h1 className="page-title">🧰 Add a New Tool</h1>

      <div className="tool-nav">
        <Link to="../" className="btn btn-outline">
          🏠 All Tools
        </Link>
        <Link to="../saved" className="btn btn-secondary">
          💾 Saved
        </Link>
        <Link to="../trending" className="btn btn-primary">
          🔥 Trending
        </Link>
      </div>

      <AdSlot position="top of create tool" />

      <form onSubmit={handleSubmit} className="tool-form">
        <div className="form-group">
          <label>Tool Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter tool name..."
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            rows="5"
            placeholder="Describe what your tool does..."
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="">Select Category</option>
            <option value="AI">AI Tools</option>
            <option value="Developer">Developer Tools</option>
            <option value="SEO">SEO Tools</option>
            <option value="Image">Image Tools</option>
          </select>
        </div>

        <div className="form-group">
          <label>Input Fields (comma-separated)</label>
          <input
            type="text"
            name="inputs"
            placeholder="e.g. Text, File, URL"
            value={form.inputs}
            onChange={handleChange}
          />
        </div>

        {error && <p className="error">{error}</p>}

        <div className="actions">
          <button type="submit" className="btn btn-primary">
            🚀 Publish Tool
          </button>
        </div>
      </form>

      <AdSlot position="bottom of create tool" />
    </div>
  );
}
