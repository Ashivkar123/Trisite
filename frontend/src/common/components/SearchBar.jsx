import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { blogs } from "../../sites/blog-site/data/blogs.js";
import { forumThreads } from "../../sites/forum-site/data/threads.js";
import { toolsData } from "../../sites/tools-site/data/tools.js";
import "../styles/global.css";
import "../styles/searchbar.css";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    const q = e.target.value.toLowerCase();
    setQuery(q);

    if (!q.trim()) return setResults([]);

    const blogResults = blogs
      .filter((b) => b.title.toLowerCase().includes(q))
      .map((b) => ({
        type: "Blog",
        name: b.title,
        link: `/blog/post/${b.slug}`,
      }));

    const threadResults = forumThreads.threads
      .filter((t) => t.title.toLowerCase().includes(q))
      .map((t) => ({
        type: "Forum",
        name: t.title,
        link: `/forum/thread/${t.id}`,
      }));

    const toolResults = toolsData
      .filter((t) => t.name.toLowerCase().includes(q))
      .map((t) => ({
        type: "Tool",
        name: t.name,
        link: `/tools/${t.id}`,
      }));

    setResults([...blogResults, ...threadResults, ...toolResults]);
  };

  const handleSelect = (link) => {
    navigate(link);
    setQuery("");
    setResults([]);
  };

  return (
    <div className="searchbar-container">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search blogs, threads, or tools..."
        className="searchbar-input"
      />

      {results.length > 0 && (
        <div className="search-results">
          {results.map((r, i) => (
            <div
              key={i}
              onClick={() => handleSelect(r.link)}
              className="search-result-item"
            >
              <p className="result-title">{r.name}</p>
              <p className="result-type">{r.type}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
