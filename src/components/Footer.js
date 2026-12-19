import React from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>Elegant Designer</h3>
          <p>Crafting timeless, bespoke interior spaces.</p>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-social">
          <a
            href="https://wa.me/918224891774"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-btn whatsapp"
          >
            <FaWhatsapp size={18} /> WhatsApp
          </a>
          <a
            href="https://www.instagram.com/elegant_designe.r_satna/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-btn instagram"
          >
            <FaInstagram size={18} /> Instagram
          </a>
        </div>
        <div className="footer-copy">
          <p>&copy; {new Date().getFullYear()} Elegant Designer. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
