import React, { useState, useEffect } from "react";
import "./Home.css";

import slide1 from "./image/pg0.jpg";
import slide2 from "./image/pg1.jpg";
import slide3 from "./image/pg2.jpg";

const images = [slide1, slide2, slide3];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 2000);

    return () => clearInterval(interval); // cleanup
  }, []);

  const nextSlide = () => {
    setCurrentIndex(
      currentIndex === images.length - 1 ? 0 : currentIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex(
      currentIndex === 0 ? images.length - 1 : currentIndex - 1
    );
  };

  return (
    <section id="home" className="home">
      <div className="slider">
        <img src={images[currentIndex]} alt="PG Slide" />

        <button className="arrow left" onClick={prevSlide}>❮</button>
        <button className="arrow right" onClick={nextSlide}>❯</button>

        <div className="overlay">
          <h1>Welcome to Safe Place</h1>
          <p>Comfortable & Secure PG Living</p>
        </div>
      </div>
    </section>
  );
};

export default Home;
