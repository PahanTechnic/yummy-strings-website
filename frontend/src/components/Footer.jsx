import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { clinicInfo } from '../data/mock';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* About Section */}
          <div className="footer-section">
            <h3 className="footer-title">PETS Veterinary</h3>
            <p className="footer-description">
              Providing compassionate, high-quality veterinary care for your beloved pets in Colombo, Sri Lanka.
            </p>
          </div>

          {/* Contact Section */}
          <div className="footer-section">
            <h3 className="footer-title">Contact Us</h3>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <MapPin size={18} className="footer-icon" />
                <span>{clinicInfo.address}</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={18} className="footer-icon" />
                <a href="tel:0764088355">{clinicInfo.phone}</a>
              </div>
              <div className="footer-contact-item">
                <Mail size={18} className="footer-icon" />
                <a href="mailto:info@petsveterinary.lk">{clinicInfo.email}</a>
              </div>
            </div>
          </div>

          {/* Hours Section */}
          <div className="footer-section">
            <h3 className="footer-title">Opening Hours</h3>
            <div className="footer-hours">
              <div className="footer-hours-item">
                <Clock size={18} className="footer-icon" />
                <div>
                  <p>Mon - Thu: 11:00 AM – 9:00 PM</p>
                  <p>Friday: 1:00 PM – 9:00 PM</p>
                  <p>Sat - Sun: 11:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} PETS Veterinary. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
