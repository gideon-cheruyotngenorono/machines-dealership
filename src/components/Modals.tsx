import React, { useEffect } from 'react';
import { type Car } from '../data';
import { X, Star } from 'lucide-react';
import './Modals.css';

interface BaseModalProps {
  onClose: () => void;
  children: React.ReactNode;
}

const ModalWrapper: React.FC<BaseModalProps> = ({ onClose, children }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-container" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        {children}
      </div>
    </div>
  );
};

export const ViewDetailsModal: React.FC<{ car: Car | null; onClose: () => void; onDemo: () => void }> = ({ car, onClose, onDemo }) => {
  if (!car) return null;

  return (
    <ModalWrapper onClose={onClose}>
      <div className="details-modal-grid">
        <div className="details-video-container">
          {/* Note: video inside modal plays immediately, NO lazy loading */}
          <video 
            src={car.video} 
            autoPlay 
            muted 
            loop
            playsInline
            onError={(e) => {
               const target = e.target as HTMLVideoElement;
               target.outerHTML = '<div style="color:white;text-align:center;padding:2rem;">Video unavailable</div>';
            }}
          />
        </div>
        <div className="details-info">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--accent)', fontWeight: 'bold' }}>
              {car.rating} <Star size={16} fill="var(--accent)" />
            </div>
            <h2>{car.name}</h2>
            <div className="details-price">${car.price.toLocaleString()}</div>
            
            <div style={{ display: 'flex', gap: '2rem', margin: '2rem 0', padding: '1rem 0', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Horsepower</span>
                <strong style={{ fontSize: '1.25rem', color: '#fff', fontFamily: 'var(--font-heading)' }}>{car.hp} HP</strong>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>0-60 Time</span>
                <strong style={{ fontSize: '1.25rem', color: '#fff', fontFamily: 'var(--font-heading)' }}>{car.zeroToSixty}s</strong>
              </div>
            </div>

            <p className="details-description">
              {car.description}. This vehicle represents the pinnacle of performance and luxury, meticulously designed for those who demand the extraordinary. It stands as a testament to engineering excellence, offering an unparalleled driving experience.
            </p>
          </div>
          <button className="btn-primary" onClick={() => { onClose(); onDemo(); }}>
            REQUEST TEST DRIVE
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
};

export const CompareModal: React.FC<{ cars: Car[]; onClose: () => void }> = ({ cars, onClose }) => {
  if (cars.length === 0) return null;

  return (
    <ModalWrapper onClose={onClose}>
      <div className="compare-modal-content">
        <h2>SIDE-BY-SIDE COMPARISON</h2>
        <div className="compare-grid">
          {cars.map(car => (
            <div key={car.id} className="compare-item glass">
              <video 
                src={car.video} 
                className="compare-img" 
                autoPlay 
                muted 
                loop 
                playsInline 
                style={{ objectFit: 'cover' }}
              />
              <div className="compare-stats">
                <h3>{car.name}</h3>
                
                <div className="stat-row">
                  <span className="stat-label">Price</span>
                  <span className="stat-value" style={{ color: 'var(--accent)' }}>${car.price.toLocaleString()}</span>
                </div>
                
                <div className="stat-row">
                  <span className="stat-label">Horsepower</span>
                  <span className="stat-value">{car.hp} HP</span>
                </div>
                
                <div className="stat-row">
                  <span className="stat-label">0-60 Time</span>
                  <span className="stat-value">{car.zeroToSixty}</span>
                </div>

                <div className="stat-row">
                  <span className="stat-label">Rating</span>
                  <span className="stat-value" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {car.rating} <Star size={14} fill="var(--accent)" strokeWidth={0}/>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModalWrapper>
  );
};

export const DemoModal: React.FC<{ isOpen: boolean; onClose: () => void; allCars: Car[] }> = ({ isOpen, onClose, allCars }) => {
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Demo test drive requested.");
    alert("Demo: Test drive request received!");
    onClose();
  };

  return (
    <ModalWrapper onClose={onClose}>
      <div className="demo-modal-content">
        <h2>DEMO A MONSTER</h2>
        <p>Book your exclusive test drive experience today.</p>
        <form className="demo-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="tel" placeholder="Phone Number" required />
          <select required defaultValue="">
            <option value="" disabled>Which car?</option>
            {allCars.map(car => (
              <option key={car.id} value={car.id}>{car.name}</option>
            ))}
          </select>
          <button type="submit" className="btn-primary">SUBMIT REQUEST</button>
        </form>
      </div>
    </ModalWrapper>
  );
};
