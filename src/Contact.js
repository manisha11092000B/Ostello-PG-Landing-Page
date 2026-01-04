import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2>Contact Us</h2>

      <div className="contact-container">

        {/* Contact Form */}
        <div className="contact-form">
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="tel" placeholder="Your Phone Number" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* Google Map */}
        <div className="contact-map">
          <iframe
            src="https://www.google.com/maps?q=18.5204,73.8567&output=embed"
            title="PG Location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        {/* Call & Chat Icons */}
        <div className="contact-icons">
            <a href="tel:+918557876140" className="icon call" title="Call Us">
              📞
            </a>
            <a
              href="https://wa.me/918557876140"
              target="_blank"
              rel="noreferrer"
              className="icon chat"
              title="Chat on WhatsApp"
            >
              💬
            </a>
          </div>

      </div>
    </section>
  );
};

export default Contact;
