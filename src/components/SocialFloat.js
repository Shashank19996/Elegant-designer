import React from 'react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import './SocialFloat.css';

function SocialFloat() {
  return (
    <div className="social-float" aria-label="Quick social links">
      <a
        href="https://wa.me/918224891774"
        target="_blank"
        rel="noopener noreferrer"
        className="social-float-btn whatsapp"
        title="Message Elegant Designer on WhatsApp"
        aria-label="Message Elegant Designer on WhatsApp"
      >
        <FaWhatsapp size={24} />
        <span className="social-float-tooltip">WhatsApp</span>
      </a>
      <a
        href="https://www.instagram.com/elegant_designe.r_satna/"
        target="_blank"
        rel="noopener noreferrer"
        className="social-float-btn instagram"
        title="Follow @elegant_designe.r_satna on Instagram"
        aria-label="Follow @elegant_designe.r_satna on Instagram"
      >
        <FaInstagram size={24} />
        <span className="social-float-tooltip">Instagram</span>
      </a>
    </div>
  );
}

export default SocialFloat;
