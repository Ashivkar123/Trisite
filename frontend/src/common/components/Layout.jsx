import React from "react";
import { Outlet } from "react-router-dom"; // ✅ Import this
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import ScrollToTop from "./ScrollToTop.jsx";
import "../styles/global.css";
import "../styles/layout.css";

export default function Layout() {
  return (
    <div className="layout-wrapper">
      {/* === Navbar === */}
      <Navbar />

      {/* === Page Content === */}
      <main className="layout-main">
        <Outlet /> {/* ✅ This is where page components will render */}
      </main>

      {/* === Footer & Utilities === */}
      <Footer />
      <ScrollToTop />
    </div>
  );
}
