import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdSlot from "../../../common/components/AdSlot.jsx";
import { useAuth } from "../../../common/contexts/AuthContext.jsx";
import "../../../common/styles/global.css";
import "../styles/createblog.css";

export default function CreateBlog() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "",
    thumbnail: "",
    content: "",
  });
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");

  if (!user) {
    return (
      <div className="container text-center mt-16">
        <h2 className="text-xl font-bold mb-3">🔒 Login Required</h2>
        <p className="text-gray-600 mb-4">
          Please log in to write and publish a blog.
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
    if (!form.title || !form.content) {
      setError("Title and content are required.");
      return;
    }

    console.log("Blog Submitted:", form);
    alert("✅ Blog saved successfully (mock mode).");
    navigate("/blog");
  };

  return (
    <div className="container max-w-4xl mx-auto create-blog-page">
      <h1 className="page-title">✍️ Write a New Blog</h1>

      <AdSlot position="top of create blog" />

      <div className="editor-section">
        <div className="editor-form">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter blog title..."
                value={form.title}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                <option value="AI">AI</option>
                <option value="Web Development">Web Development</option>
                <option value="Community">Community</option>
              </select>
            </div>

            <div className="form-group">
              <label>Thumbnail URL</label>
              <input
                type="text"
                name="thumbnail"
                placeholder="https://example.com/image.jpg"
                value={form.thumbnail}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Content</label>
              <textarea
                name="content"
                rows="10"
                placeholder="Write your blog content here..."
                value={form.content}
                onChange={handleChange}
              />
            </div>

            {error && <p className="error">{error}</p>}

            <div className="actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setPreview(!preview)}
              >
                {preview ? "Edit Mode" : "Preview Mode"}
              </button>

              <button type="submit" className="btn btn-primary">
                🚀 Publish Blog
              </button>
            </div>
          </form>
        </div>

        {preview && (
          <div className="preview-section">
            <h2>{form.title || "Blog Title"}</h2>
            {form.thumbnail && (
              <img
                src={form.thumbnail}
                alt="thumbnail"
                className="preview-img"
              />
            )}
            <p className="preview-category">
              {form.category ? `📂 ${form.category}` : ""}
            </p>
            <div
              className="preview-content"
              dangerouslySetInnerHTML={{
                __html:
                  form.content ||
                  "<p>Start writing your content to see live preview...</p>",
              }}
            />
          </div>
        )}
      </div>

      <AdSlot position="bottom of create blog" />
    </div>
  );
}
