import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import SearchBar from "./SearchBar.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import "../styles/global.css";
import "../styles/navbar.css";

export default function Navbar() {
  const location = useLocation();
  const current = location.pathname.split("/")[1];
  const { user, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [shrink, setShrink] = useState(false);
  const [isTop, setIsTop] = useState(true);

  const navLinks = [
    { path: "/blog", label: "Blog" },
    { path: "/forum", label: "Forum" },
    { path: "/tools", label: "Tools" },
  ];

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsTop(scrollY < 10);
      setIsScrolled(scrollY > 10);
      setShrink(scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run once at mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`navbar ${isTop ? "transparent" : ""} ${
        isScrolled ? "scrolled" : ""
      } ${shrink ? "shrink" : ""}`}
    >
      <div className="container navbar-inner">
        {/* === Left === */}
        <div className="navbar-left">
          <Link to="/" className="navbar-logo">
            TriSite
          </Link>

          <nav className="navbar-links">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${
                  current === link.path.slice(1) ? "active" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* === Middle === */}
        <div className="navbar-search">
          <SearchBar />
        </div>

        {/* === Right === */}
        <div className="navbar-right">
          {user ? (
            <>
              <span className="user-name">Hi, {user.name.split(" ")[0]}</span>
              {user.isPremium ? (
                <span className="badge-premium">Premium</span>
              ) : (
                <Link to="/premium" className="link-upgrade">
                  Upgrade
                </Link>
              )}
              <button onClick={logout} className="btn-outline-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="btn-outline-sm">
                Login
              </Link>
              <Link to="/auth/signup" className="btn-primary-sm">
                Sign Up
              </Link>
            </>
          )}

          <ThemeToggle />

          {/* === Mobile Hamburger === */}
          <button
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="hamburger"></div>
          </button>
        </div>
      </div>

      {/* === Mobile Dropdown === */}
      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        <nav className="mobile-links">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`nav-link ${
                current === link.path.slice(1) ? "active" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="mobile-auth">
            {user ? (
              <button onClick={logout} className="btn-outline-sm w-full">
                Logout
              </button>
            ) : (
              <>
                <Link to="/auth/login" className="btn-outline-sm w-full">
                  Login
                </Link>
                <Link to="/auth/signup" className="btn-primary-sm w-full">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
