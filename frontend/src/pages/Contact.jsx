import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { clinicInfo } from '../data/mock';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    petType: '',
    preferredDate: '',
    preferredTime: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock submission - will be connected to backend later
    console.log('Appointment request:', formData);
    
    toast({
      title: "Appointment Request Received!",
      description: "We'll contact you shortly to confirm your appointment.",
    });

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      petType: '',
      preferredDate: '',
      preferredTime: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1 className="heading-1">Contact Us</h1>
          <p className="body-large">Get in touch to book an appointment or ask any questions</p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info">
              <h2 className="heading-2">Visit Our Clinic</h2>
              
              <div className="contact-info-card">
                <div className="contact-info-item">
                  <MapPin size={24} className="contact-icon" />
                  <div>
                    <h3 className="heading-3">Address</h3>
                    <p className="body-medium">{clinicInfo.address}</p>
                    <p className="body-small">{clinicInfo.locationCode}</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Phone size={24} className="contact-icon" />
                  <div>
                    <h3 className="heading-3">Phone</h3>
                    <a href="tel:0764088355" className="body-medium contact-link">{clinicInfo.phone}</a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Mail size={24} className="contact-icon" />
                  <div>
                    <h3 className="heading-3">Email</h3>
                    <a href="mailto:info@petsveterinary.lk" className="body-medium contact-link">{clinicInfo.email}</a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Clock size={24} className="contact-icon" />
                  <div>
                    <h3 className="heading-3">Opening Hours</h3>
                    <div className="hours-list">
                      <p className="body-small">Monday - Thursday: 11:00 AM – 9:00 PM</p>
                      <p className="body-small">Friday: 1:00 PM – 9:00 PM</p>
                      <p className="body-small">Saturday - Sunday: 11:00 AM – 9:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Appointment Form */}
            <div className="appointment-form-container">
              <h2 className="heading-2">Book an Appointment</h2>
              <form onSubmit={handleSubmit} className="appointment-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="petType" className="form-label">Pet Type *</label>
                  <select
                    id="petType"
                    name="petType"
                    value={formData.petType}
                    onChange={handleChange}
                    required
                    className="form-input"
                  >
                    <option value="">Select pet type</option>
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="preferredDate" className="form-label">Preferred Date *</label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="preferredTime" className="form-label">Preferred Time *</label>
                    <input
                      type="time"
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      required
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Additional Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="form-input"
                    placeholder="Tell us about your pet's needs..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary form-submit">
                  Submit Appointment Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2 className="heading-2">Find Us</h2>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.8977234!2d79.8712!3d6.9021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTQnMDcuNiJOIDc5wrA1MicxNi4zIkU!5e0!3m2!1sen!2slk!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PETS Veterinary Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
