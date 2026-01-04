import React from "react";
import "./Navbar.css"; // We'll create this CSS file next

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Ostello PG</div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#facility">Facility</a></li>
        <li><a href="#contact">Contact Us</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
