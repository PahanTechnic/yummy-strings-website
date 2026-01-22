import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Calendar, Heart, Star } from 'lucide-react';
import { services, testimonials, images } from '../data/mock';
import * as LucideIcons from 'lucide-react';

const Home = () => {
  const featuredServices = services.slice(0, 3);
  const featuredReviews = testimonials.slice(0, 3);

  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon size={32} /> : <Heart size={32} />;
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Compassionate Care for Your Beloved Pets
          </h1>
          <p className="hero-subtitle">
            Trusted veterinary services in Colombo, Sri Lanka. Professional care with a personal touch for dogs, cats, and all your furry family members.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn-primary">
              <Calendar size={20} />
              Book Appointment
            </Link>
            <a href="tel:0764088355" className="btn-secondary">
              <Phone size={20} />
              Call Now
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img src={images.hero} alt="Veterinarian caring for cat" />
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-preview-section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-2">Our Services</h2>
            <p className="body-large">Comprehensive veterinary care for your pets' health and happiness</p>
          </div>
          <div className="ai-grid">
            {featuredServices.map((service) => (
              <div key={service.id} className="product-card">
                <div className="service-icon">
                  {getIcon(service.icon)}
                </div>
                <h3 className="product-card-title">{service.title}</h3>
                <p className="product-card-description">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/services" className="btn-secondary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section">
        <div className="container">
          <div className="why-choose-grid">
            <div className="why-choose-content">
              <h2 className="heading-2">Why Choose PETS Veterinary?</h2>
              <div className="why-choose-list">
                <div className="why-choose-item">
                  <div className="why-choose-icon">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h3 className="heading-3">Compassionate Care</h3>
                    <p className="body-medium">We treat every pet with love and respect, ensuring they feel safe and comfortable.</p>
                  </div>
                </div>
                <div className="why-choose-item">
                  <div className="why-choose-icon">
                    <Star size={24} />
                  </div>
                  <div>
                    <h3 className="heading-3">Experienced Team</h3>
                    <p className="body-medium">Our veterinarians have years of experience in providing quality pet healthcare.</p>
                  </div>
                </div>
                <div className="why-choose-item">
                  <div className="why-choose-icon">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h3 className="heading-3">Flexible Hours</h3>
                    <p className="body-medium">Open 6 days a week with extended evening hours for your convenience.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="why-choose-image">
              <img src={images.care} alt="Veterinary team caring for pets" />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="reviews-preview-section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-2">What Pet Owners Say</h2>
            <p className="body-large">Trusted by families across Colombo</p>
          </div>
          <div className="ai-grid">
            {featuredReviews.map((review) => (
              <div key={review.id} className="product-card review-card">
                <div className="review-stars">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="review-comment">"{review.comment}"</p>
                <div className="review-author">
                  <p className="body-small">{review.name}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/reviews" className="btn-secondary">Read All Reviews</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="heading-2">Ready to Care for Your Pet?</h2>
            <p className="body-large">Book an appointment today and give your pet the care they deserve.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-primary">Book Appointment</Link>
              <a href="tel:0764088355" className="btn-secondary">
                <Phone size={20} />
                076 408 8355
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
