import React from "react";
import "../styles/global.css";
import "../styles/footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-brand">
          © {currentYear} <span className="footer-site">TriSite</span> — Blog ·
          Forum · Tools
        </p>
        <div className="footer-links">
          <a href="/privacy" className="footer-link">
            Privacy Policy
          </a>
          <span className="footer-dot">·</span>
          <a href="/terms" className="footer-link">
            Terms of Use
          </a>
        </div>
      </div>
    </footer>
  );
}
