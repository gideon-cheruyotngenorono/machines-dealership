import React, { useState } from 'react';
import { type Car } from '../data';
import { CarCard } from './CarCard';
import './CarSection.css';

interface CarSectionProps {
  title: string;
  cars?: Car[];
  disabled?: boolean;
  selectedCarsForCompare: Car[];
  onToggleCompare: (car: Car) => void;
  onViewDetails: (car: Car) => void;
}

export const CarSection: React.FC<CarSectionProps> = ({
  title,
  cars,
  disabled = false,
  selectedCarsForCompare,
  onToggleCompare,
  onViewDetails
}) => {
  const [email, setEmail] = useState('');

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log(`Demo mode - Notify me for ${title}: ${email}`);
      alert(`Demo: You will be notified when ${title} is available!`);
      setEmail('');
    }
  };

  return (
    <section className={`section car-section ${disabled ? 'disabled-section' : ''}`}>
      <h2 className="section-title">{title}</h2>
      
      {disabled ? (
        <div className="coming-soon-content glass">
          <h3>VEHICLES INBOUND</h3>
          <p>Join the waitlist to be notified when this inventory arrives.</p>
          <form className="notify-form" onSubmit={handleNotifySubmit}>
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="notify-input"
            />
            <button type="submit" className="btn-primary">NOTIFY ME</button>
          </form>
        </div>
      ) : (
        <div className="grid-cars">
          {cars?.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              isSelectedForCompare={selectedCarsForCompare.some(c => c.id === car.id)}
              onToggleCompare={onToggleCompare}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}
    </section>
  );
};
