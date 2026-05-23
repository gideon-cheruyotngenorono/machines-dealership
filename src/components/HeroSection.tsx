import React, { useState, useEffect } from 'react';
import { heroPlaylist } from '../data';
import './HeroSection.css';
import { Star } from 'lucide-react';

interface HeroSectionProps {
  onOpenDemoModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemoModal }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * heroPlaylist.length);
      } while (nextIndex === activeIndex && heroPlaylist.length > 1);
      setActiveIndex(nextIndex);
    }, 8000);

    return () => clearTimeout(timeoutId);
  }, [activeIndex]);

  const jumpToVideo = (index: number) => {
    setActiveIndex(index);
  };

  const activeCar = heroPlaylist[activeIndex];

  return (
    <section className="hero-container">
      <div className="hero-video-wrapper">
        {heroPlaylist.map((video, index) => (
          <div 
            key={index} 
            className={`hero-video ${index === activeIndex ? 'active' : ''}`}
            style={{ 
              zIndex: index === activeIndex ? 1 : 0, 
              opacity: index === activeIndex ? 1 : 0 
            }}
          >
            <video
              src={video.url}
              autoPlay
              muted
              loop
              playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-tagline">
          {activeCar.name} <Star size={16} fill="var(--accent)" strokeWidth={0} /> {activeCar.rating}★
        </p>
        <h2 className="hero-headline">
          MACHINES.<br /><span className="text-brand-red">NOT STATUS</span> SYMBOLS.
        </h2>
        <div className="hero-cta-group">
          <button className="hero-btn hero-btn-primary angled-btn" onClick={onOpenDemoModal}>
            Unleash The Fury
          </button>
          <a 
            href={`?specs=${encodeURIComponent(activeCar.name)}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hero-btn hero-btn-secondary angled-btn" 
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
          >
            View Specs
          </a>
        </div>
      </div>

      <div className="thumbnail-container-wrapper">
        <div className="thumbnail-container">
          {heroPlaylist.map((video, index) => (
            <button
              key={index}
              className={`hero-thumb ${index === activeIndex ? 'active' : ''}`}
              onClick={() => jumpToVideo(index)}
            >
              {video.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
