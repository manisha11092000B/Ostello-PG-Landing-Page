import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left: Footer Links */}
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#facility">Facilities</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Right: Social Icons */}
        <div className="footer-social">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            title="Instagram"
          >
            📸
          </a>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
            title="Facebook"
          >
            📘
          </a>
          <a
            href="https://wa.me/918557876140"
            target="_blank"
            rel="noreferrer"
            title="WhatsApp"
          >
            💬
          </a>
        </div>

      </div>

      {/* Bottom Text */}
      <div className="footer-bottom">
        <p>
          Designed by <span>KA IT Solution</span> <br />
          © 2025 SafeStay Hostel. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
