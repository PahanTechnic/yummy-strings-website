import React from 'react';
import { Heart, Users, Award, Clock } from 'lucide-react';
import { images } from '../data/mock';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1 className="heading-1">About PETS Veterinary</h1>
          <p className="body-large">Your trusted partner in pet healthcare since day one</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-image">
              <img src={images.about} alt="Caring veterinarian with cat" />
            </div>
            <div className="mission-content">
              <h2 className="heading-2">Our Mission</h2>
              <p className="body-large">
                At PETS Veterinary, our mission is to provide compassionate, high-quality veterinary care that enhances the health and well-being of every pet we serve.
              </p>
              <p className="body-medium">
                We believe that pets are family members who deserve the best medical care in a warm, welcoming environment. Our dedicated team combines professional expertise with genuine love for animals to deliver exceptional service to pet owners across Colombo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-2">Our Values</h2>
            <p className="body-large">What drives us every day</p>
          </div>
          <div className="ai-grid">
            <div className="product-card">
              <div className="value-icon">
                <Heart size={40} />
              </div>
              <h3 className="product-card-title">Compassion</h3>
              <p className="product-card-description">
                We treat every animal with kindness, empathy, and respect, ensuring they feel safe and loved during their visit.
              </p>
            </div>
            <div className="product-card">
              <div className="value-icon">
                <Award size={40} />
              </div>
              <h3 className="product-card-title">Excellence</h3>
              <p className="product-card-description">
                We maintain the highest standards of veterinary medicine through continuous learning and best practices.
              </p>
            </div>
            <div className="product-card">
              <div className="value-icon">
                <Users size={40} />
              </div>
              <h3 className="product-card-title">Family Focus</h3>
              <p className="product-card-description">
                We create a welcoming environment for families and children, making every visit stress-free and positive.
              </p>
            </div>
            <div className="product-card">
              <div className="value-icon">
                <Clock size={40} />
              </div>
              <h3 className="product-card-title">Reliability</h3>
              <p className="product-card-description">
                Consistent, dependable service with flexible hours to accommodate your busy schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="team-content">
            <h2 className="heading-2">Our Experienced Team</h2>
            <p className="body-large">
              Our veterinarians and support staff bring years of experience and genuine passion for animal care. Every team member is committed to providing your pet with the attention and expertise they deserve.
            </p>
            <p className="body-medium">
              We stay current with the latest veterinary techniques and treatments to ensure your pet receives the most effective care possible. From routine checkups to emergency situations, our team is here for you and your furry family members.
            </p>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="commitment-section">
        <div className="container">
          <div className="commitment-card">
            <h2 className="heading-2">Our Commitment to You</h2>
            <div className="commitment-list">
              <div className="commitment-item">
                <div className="commitment-check">✓</div>
                <p className="body-medium">Professional, caring service for every pet</p>
              </div>
              <div className="commitment-item">
                <div className="commitment-check">✓</div>
                <p className="body-medium">Clear communication about your pet's health</p>
              </div>
              <div className="commitment-item">
                <div className="commitment-check">✓</div>
                <p className="body-medium">Clean, safe, and welcoming facilities</p>
              </div>
              <div className="commitment-item">
                <div className="commitment-check">✓</div>
                <p className="body-medium">Affordable, transparent pricing</p>
              </div>
              <div className="commitment-item">
                <div className="commitment-check">✓</div>
                <p className="body-medium">Convenient hours to fit your schedule</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
