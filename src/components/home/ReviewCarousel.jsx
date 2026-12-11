import { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useContent } from '../../content/ContentProvider.jsx';

export default function ReviewCarousel() {
  const [currentReview, setCurrentReview] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const { reviews, home } = useContent();

  // Auto-play functionality
  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentReview((prev) => (prev + 1) % reviews.length);
      }, 5000); // Change review every 5 seconds
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, reviews.length]);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToReview = (index) => {
    setCurrentReview(index);
  };

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>★</span>
    ));
  };

  return (
    <div className="review-carousel" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="review-carousel-header">
        <h2>{home.reviewsHeading}</h2>
        <p>{home.reviewsSubheading}</p>
      </div>
      
      <div className="review-carousel-container">
        <button className="review-nav review-nav-prev" onClick={prevReview} aria-label="Previous review">
          <FaChevronLeft />
        </button>
        
        <div className="review-slides">
          {reviews.map((review, index) => (
            <div 
              key={review._id}
              className={`review-slide ${index === currentReview ? 'active' : ''}`}
            >
              <div className="review-content">
                <div className="review-stars">
                  {renderStars(review.rating)}
                </div>
                <blockquote className="review-text">
                  "{review.text}"
                </blockquote>
                <div className="review-author">
                  <strong>{review.name}</strong>
                  <span className="review-gym">{review.subtitle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="review-nav review-nav-next" onClick={nextReview} aria-label="Next review">
          <FaChevronRight />
        </button>
      </div>
      
      <div className="review-indicators">
        {reviews.map((_, index) => (
          <button
            key={index}
            className={`review-indicator ${index === currentReview ? 'active' : ''}`}
            onClick={() => goToReview(index)}
            aria-label={`Go to review ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
