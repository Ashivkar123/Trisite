import React from "react";
import { Link } from "react-router-dom";
import AdSlot from "../../common/components/AdSlot.jsx";
import "../../common/styles/global.css";
import "../../common/styles/home.css";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="home-page">
      {/* === Hero Section === */}
      <section className="hero-section">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Welcome to <span>TriSite</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Explore trending blogs, join discussions, and use free online tools
            — all in one connected platform.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/blog" className="btn btn-primary">
              📰 Go to Blog
            </Link>
            <Link to="/forum" className="btn btn-secondary">
              💬 Visit Forum
            </Link>
            <Link to="/tools" className="btn btn-outline">
              🧰 Try Free Tools
            </Link>
          </motion.div>
        </div>
      </section>

      {/* === Ad Section === */}
      <section className="ads-section">
        <div className="container">
          <AdSlot position="landing page" />
        </div>
      </section>

      {/* === Feature Section === */}
      <section className="features-section">
        <div className="container">
          <div className="feature-grid">
            <motion.div whileHover={{ y: -5 }} className="feature-card">
              <h3>📰 Blog Section</h3>
              <p>Read trending topics about AI, development, and tech news.</p>
              <Link to="/blog">Explore →</Link>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="feature-card">
              <h3>💬 Forum Section</h3>
              <p>
                Join discussions, ask questions, and connect with like-minded
                people.
              </p>
              <Link to="/forum">Join →</Link>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="feature-card">
              <h3>🧰 Tools Section</h3>
              <p>
                Use free online tools like text summarizer, image resizer, and
                more.
              </p>
              <Link to="/tools">Try Now →</Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
