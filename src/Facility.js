import React from "react";
import "./Facility.css";

const Facility = () => {
  return (
    <section id="facility" className="facility">
      <h2>Our Facilities</h2>

      <div className="facility-container">
        <div className="facility-card">
          <span className="icon">⚡</span>
          <h3>24 Hours Power Supply</h3>
          <p>Uninterrupted power backup available round the clock.</p>
        </div>

        <div className="facility-card">
          <span className="icon">📶</span>
          <h3>High Speed Wi-Fi</h3>
          <p>Fast and reliable internet connectivity for work and study.</p>
        </div>

        <div className="facility-card">
          <span className="icon">💧</span>
          <h3>Purified Drinking Water</h3>
          <p>RO purified water for healthy and safe drinking.</p>
        </div>

        <div className="facility-card">
          <span className="icon">🧹</span>
          <h3>Daily Cleaning</h3>
          <p>Regular room and common area cleaning for hygiene.</p>
        </div>
      </div>
    </section>
  );
};

export default Facility;
