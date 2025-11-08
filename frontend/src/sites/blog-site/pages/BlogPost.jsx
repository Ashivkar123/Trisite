import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogs } from "../data/blogs.js";
import AdSlot from "../../../common/components/AdSlot.jsx";
import "../styles/blog-post.css";

export default function BlogPost() {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) return <p className="not-found">Post not found.</p>;

  const related = blogs.filter(
    (b) => b.category === blog.category && b.id !== blog.id
  );

  return (
    <article className="blog-post container">
      {/* === Thumbnail === */}
      <img
        src={blog.thumbnail}
        alt={blog.title}
        className="blog-post-thumbnail"
      />

      {/* === Header === */}
      <header className="blog-post-header">
        <h1 className="blog-post-title">{blog.title}</h1>
        <p className="blog-post-meta">
          By <strong>{blog.author}</strong> •{" "}
          {new Date(blog.date).toLocaleDateString()}
        </p>
      </header>

      {/* === Body Content === */}
      <section
        className="blog-post-content"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      {/* === Ad Slot === */}
      <AdSlot position="after article" />

      {/* === Related Posts === */}
      <section className="related-posts">
        <h3 className="related-heading">📚 Related Posts</h3>

        {related.length > 0 ? (
          <ul className="related-list">
            {related.map((r) => (
              <li key={r.id}>
                <Link to={`/blog/post/${r.slug}`} className="related-link">
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="related-empty">No related posts available.</p>
        )}
      </section>
    </article>
  );
}
