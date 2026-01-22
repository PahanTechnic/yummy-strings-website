import React from 'react';
import { services, images } from '../data/mock';
import * as LucideIcons from 'lucide-react';
import { Heart } from 'lucide-react';

const Services = () => {
  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon size={40} /> : <Heart size={40} />;
  };

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1 className="heading-1">Our Services</h1>
          <p className="body-large">Comprehensive veterinary care tailored to your pet's needs</p>
        </div>
      </section>

      {/* Services Image */}
      <section className="services-image-section">
        <div className="container">
          <div className="services-featured-image">
            <img src={images.services} alt="Professional veterinary care" />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="container">
          <div className="ai-grid">
            {services.map((service) => (
              <div key={service.id} className="product-card service-card">
                <div className="service-icon">
                  {getIcon(service.icon)}
                </div>
                <h3 className="product-card-title">{service.title}</h3>
                <p className="product-card-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Info */}
      <section className="services-info-section">
        <div className="container">
          <div className="services-info-content">
            <h2 className="heading-2">Quality Care You Can Trust</h2>
            <p className="body-large">
              At PETS Veterinary, we provide a full range of veterinary services to keep your pets healthy and happy throughout their lives.
            </p>
            <div className="services-info-grid">
              <div className="info-card">
                <h3 className="heading-3">Preventive Care</h3>
                <p className="body-medium">
                  Regular checkups, vaccinations, and preventive treatments help catch health issues early and keep your pet in optimal condition.
                </p>
              </div>
              <div className="info-card">
                <h3 className="heading-3">Emergency Services</h3>
                <p className="body-medium">
                  When urgent situations arise, our experienced team is ready to provide immediate care and treatment for your pet.
                </p>
              </div>
              <div className="info-card">
                <h3 className="heading-3">Professional Guidance</h3>
                <p className="body-medium">
                  Our veterinarians offer expert advice on nutrition, behavior, training, and all aspects of pet care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="heading-2">Schedule Your Pet's Appointment</h2>
            <p className="body-large">Contact us today to book a consultation or ask about our services.</p>
            <div className="cta-actions">
              <a href="tel:0764088355" className="btn-primary">Call 076 408 8355</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
