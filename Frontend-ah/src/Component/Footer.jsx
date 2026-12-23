import React from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronUp } from "react-icons/fa"; // Importing the up arrow icon
import "../Css/Footer.css";

export default function Footer() {
  const navigate = useNavigate();

  // Smooth scroll back to top function handler
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer-section">
      <div className="footer-wrapper">
        
        {/* --- FOOTER NAVIGATION LINKS BLOCK --- */}
        <ul className="footer-links-grid">
          <li onClick={() => navigate("/")}>Home</li>
          <li onClick={() => navigate("/about")}>About</li>
          <li onClick={() => navigate("/courses")}>All Courses</li>
          <li onClick={() => navigate("/faqs")}>FAQs</li>
          <li onClick={() => navigate("/blog")}>Blog</li>
          <li onClick={() => navigate("/contact")}>Contact</li>
          <li onClick={() => navigate("/talent-pool")}>Talent Pool</li>
          <li onClick={() => navigate("/inquire")}>Inquire Now</li>
          <li onClick={() => navigate("/validate-certificate")}>Validate Certificate</li>
        </ul>

        {/* --- CORE BRAND LOGO AND SIGNATURE --- */}
        <div className="footer-brand-block" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          <div className="footer-logo-graphic">
            {/* Replace this SVG pattern with your exact red wireframe asset if needed */}
            <svg width="46" height="34" viewBox="0 0 46 34" fill="none" xmlns="http://w3.org">
              <path d="M1 1C12 4 34 4 45 1M5 10C15 13 31 13 41 10M10 20C18 22 28 22 36 20M16 30C20 31 26 31 30 30" stroke="#E53E3E" strokeWidth="1.5"/>
              <path d="M1 1V33M45 1V33M12 2V32M34 2V32" stroke="#E53E3E" strokeWidth="0.5" strokeDasharray="2 2"/>
            </svg>
          </div>
          <h2 className="footer-main-logo">AH-Courses</h2>
          <div className="footer-sub-logo-row">
            <span className="logo-accent-line"></span>
            <span className="logo-subtitle-text">LEARN EASY</span>
            <span className="logo-accent-line"></span>
          </div>
        </div>

        {/* --- COPYRIGHT SUMMARY STRIP --- */}
        <div className="footer-copyright-text">
          © 2025 Innovista Learn Easy. All rights reserved.
        </div>

        {/* --- BACK TO TOP INTERACTIVE TRIGGER BUTTON --- */}
        <button className="scroll-to-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
          <FaChevronUp className="top-arrow-icon" />
          <span className="top-btn-label">TOP</span>
        </button>

      </div>
    </footer>
  );
}
