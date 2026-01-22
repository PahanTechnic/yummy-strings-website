import React from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../data/mock';

const Reviews = () => {
  return (
    <div className="reviews-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1 className="heading-1">Client Reviews</h1>
          <p className="body-large">See what pet owners in Colombo are saying about us</p>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="reviews-grid-section">
        <div className="container">
          <div className="reviews-stats">
            <div className="reviews-stat-card">
              <div className="stat-number">5.0</div>
              <div className="stat-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} fill="currentColor" />
                ))}
              </div>
              <p className="body-medium">Average Rating</p>
            </div>
            <div className="reviews-stat-card">
              <div className="stat-number">{testimonials.length}+</div>
              <p className="body-medium">Happy Clients</p>
            </div>
          </div>

          <div className="ai-grid">
            {testimonials.map((review) => (
              <div key={review.id} className="product-card review-card">
                <div className="review-stars">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <p className="review-comment">"{review.comment}"</p>
                <div className="review-footer">
                  <p className="review-author">{review.name}</p>
                  <p className="review-date caption">{new Date(review.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-content">
            <h2 className="heading-2">Trusted by Pet Owners Across Colombo</h2>
            <p className="body-large">
              Our commitment to quality care and compassionate service has earned us the trust of countless families and their beloved pets.
            </p>
            <p className="body-medium">
              Every review reflects our dedication to providing the best possible veterinary care in a friendly, professional environment. We're honored to be your partner in keeping your pets healthy and happy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
