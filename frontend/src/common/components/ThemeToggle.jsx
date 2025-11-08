import React, { useEffect, useState } from "react";
import "../styles/global.css";
import "../styles/themetoggle.css";

export default function ThemeToggle() {
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="theme-toggle"
      aria-label="Toggle Theme"
    >
      <span className="theme-icon" role="img" aria-hidden="true">
        {dark ? "☀️" : "🌙"}
      </span>
    </button>
  );
}
