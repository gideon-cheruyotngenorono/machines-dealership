import React from 'react';
import { heroPlaylist, mercedesCars, rangeRoverCars } from '../data';
import { Star, ArrowLeft } from 'lucide-react';
import './SpecsPage.css';

export const SpecsPage: React.FC<{ carName: string }> = ({ carName }) => {
  // Find the basic car data from the hero playlist matching the name
  const heroCar = heroPlaylist.find(c => c.name === carName);
  
  // Try to find the detailed car object in the actual inventory
  const allCars = [...mercedesCars, ...rangeRoverCars];
  const detailedCar = allCars.find(c => c.name.includes(carName.split(' ').pop() || '') || carName.includes(c.name.split(' ').pop() || ''));

  return (
    <div className="specs-page text-white">
      <div className="specs-header nav-glass">
        <button className="specs-back-btn" onClick={() => window.close()}>
          <ArrowLeft size={24} /> BACK TO ARSENAL
        </button>
        <span className="demo-badge-relative">DEMO VERSION</span>
      </div>

      <div className="specs-hero">
        <video 
          className="specs-video-bg" 
          src={heroCar?.url || detailedCar?.video} 
          autoPlay 
          muted 
          loop 
          playsInline 
        />
        <div className="specs-overlay"></div>
        <div className="specs-title-container">
          <h1 className="specs-title">{carName}</h1>
          <div className="specs-rating">
            {heroCar?.rating || detailedCar?.rating || '4.9'} <Star size={24} fill="var(--accent)" strokeWidth={0} />
          </div>
        </div>
      </div>

      <div className="specs-content section">
        <div className="specs-grid">
          <div className="specs-col glass">
            <h3>PERFORMANCE MATRIX</h3>
            <ul className="spec-list">
              <li>
                <span className="spec-label">HORSEPOWER</span>
                <span className="spec-val text-brand-red">{detailedCar?.hp || 'Varies by model'}</span>
              </li>
              <li>
                <span className="spec-label">0-60 MPH</span>
                <span className="spec-val text-brand-red">{detailedCar?.zeroToSixty || 'Under 4.5s'}</span>
              </li>
              <li>
                <span className="spec-label">TOP SPEED</span>
                <span className="spec-val">Electronically Limited</span>
              </li>
              <li>
                <span className="spec-label">DRIVETRAIN</span>
                <span className="spec-val">All-Wheel Drive Performance</span>
              </li>
            </ul>
          </div>
          
          <div className="specs-col glass">
            <h3>THE INVESTMENT</h3>
            <div className="specs-price">
              ${detailedCar ? detailedCar.price.toLocaleString() : 'POA'}
            </div>
            <p className="specs-desc">
              {detailedCar?.description || "A masterclass in automotive engineering and aggressive styling. Built for the track, refined for the street."}
            </p>
            <button className="btn-primary w-full mt-8" onClick={() => alert('Demo Request Initiated!')}>
              REQUEST TEST DRIVE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
