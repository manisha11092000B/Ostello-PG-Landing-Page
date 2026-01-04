import React from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Gallery from "./Gallery";
import Facility from "./Facility";
import Contact from "./Contact";
import Footer from "./Footer";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Gallery/>
      <Facility/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;
