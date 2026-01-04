import React from "react";
import "./Gallery.css";

import g1 from "./image/pg2.jpg";
import g2 from "./image/pg0.jpg";
import g3 from "./image/pg1.jpg";
import g4 from "./image/pg2.jpg";
import g5 from "./image/pg1.jpg";
import g6 from "./image/pg0.jpg";

const Gallery = () => {
  return (
    <section id="gallery" className="gallery">
      <h2>Our Gallery</h2>

      <div className="gallery-container">
        <img src={g1} alt="PG 1" />
        <img src={g2} alt="PG 2" />
        <img src={g3} alt="PG 3" />
        <img src={g4} alt="PG 4" />
        <img src={g5} alt="PG 5" />
        <img src={g6} alt="PG 6" />
      </div>
    </section>
  );
};

export default Gallery;
