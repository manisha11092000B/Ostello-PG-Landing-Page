import React from "react";
import "./About.css";

import pgImage from "./image/pg0.jpg";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        
        {/* Left Side Text */}
        <div className="about-text">
          <h2>About Our Hostel</h2>
          <p>
            Our PG provides a safe, comfortable, and homely environment
            for students and working professionals. We focus on hygiene,
            security, and quality living to ensure a stress-free stay.
          </p>
          <p>
            Located in a prime area, our hostel offers easy access to
            colleges, offices, and public transport. With well-furnished
            rooms and modern facilities, we make your stay pleasant and
            memorable.
          </p>
        </div>

        {/* Right Side Image */}
        <div className="about-image">
          <img src={pgImage} alt="PG Hostel" />
        </div>

      </div>
    </section>
  );
};

export default About;
