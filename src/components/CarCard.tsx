import React, { useRef, useState } from 'react';
import { type Car } from '../data';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Star } from 'lucide-react';
import './CarCard.css';

interface CarCardProps {
  car: Car;
  isSelectedForCompare: boolean;
  onToggleCompare: (car: Car) => void;
  onViewDetails: (car: Car) => void;
}

export const CarCard: React.FC<CarCardProps> = ({
  car,
  isSelectedForCompare,
  onToggleCompare,
  onViewDetails
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [imageError, setImageError] = useState(false);
  const isVisible = useIntersectionObserver(cardRef, { rootMargin: '200px' });

  // Render stars logic
  const renderStars = () => {
    return (
      <div className="card-rating">
        {car.rating} <Star size={14} fill="var(--accent)" strokeWidth={0} />
      </div>
    );
  };

  return (
    <div className="car-card glass" ref={cardRef}>
      <div className="card-media">
        {/* If image fails, show fallback gray box */}
        <div className="card-image-wrapper">
          {imageError ? (
            <div className="card-fallback">Image coming soon</div>
          ) : (
            <img 
              src={car.image} 
              alt={car.name} 
              loading="lazy" 
              onError={() => setImageError(true)}
              className="card-image"
            />
          )}
        </div>

        {/* Video that loads only when isVisible is true */}
        {isVisible && (
          <video
            className="card-video"
            src={car.video}
            muted
            loop
            playsInline
            preload="none"
            onMouseEnter={(e) => e.currentTarget.play()}
            onMouseLeave={(e) => {
              e.currentTarget.pause();
              e.currentTarget.currentTime = 0;
            }}
          />
        )}
      </div>

      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{car.name}</h3>
          {renderStars()}
        </div>
        
        <p className="card-description">{car.description}</p>
        
        <div className="card-price">
          ${car.price.toLocaleString()}
        </div>

        <div className="card-actions">
          <button 
            className="btn-primary view-details-btn"
            onClick={() => onViewDetails(car)}
          >
            VIEW DETAILS
          </button>
          
          <label className="compare-checkbox-label">
            <input 
              type="checkbox"
              checked={isSelectedForCompare}
              onChange={() => onToggleCompare(car)}
              className="compare-checkbox"
            />
            <span className="compare-text">COMPARE</span>
          </label>
        </div>
      </div>
    </div>
  );
};
