import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import './Footer.css';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log(`Newsletter signup: ${email}`);
      alert("Demo: Thanks for subscribing!");
      setEmail('');
    }
  };

  return (
    <footer className="footer-container glass">
      <div className="footer-grid section">
        
        {/* Column 1 */}
        <div className="footer-col">
          <h2 className="footer-brand">MAX CARS</h2>
          <p className="footer-tagline">MACHINES. NOT STATUS SYMBOLS.</p>
          <p className="footer-copyright">© {new Date().getFullYear()} Max Cars Demo. All rights reserved.</p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h3 className="footer-title">QUICK LINKS</h3>
          <ul className="footer-links">
            <li><a href="#">Inventory</a></li>
            <li><a href="#">Financing</a></li>
            <li><a href="#">Trade-in</a></li>
            <li><a href="#">Contact Rage</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h3 className="footer-title">CONTACT</h3>
          <ul className="footer-contact">
            <li>
              <a href="mailto:demo@luxuryautohaus.com">bgun4322@gmail.com</a>
            </li>
            <li>
              <a href="https://wa.me/254746093533" target="_blank" rel="noreferrer">+254746093533</a>
            </li>
            <li>
              <a href="https://tiktok.com/@l" target="_blank" rel="noreferrer">@luxuryautohaus</a>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h3 className="footer-title">NEWSLETTER</h3>
          <form className="footer-newsletter" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="ENTER EMAIL" 
              required 
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button type="submit" className="btn-secondary">NOTIFY ME</button>
          </form>
        </div>
      </div>
    </footer>
  );
};

interface FloatingButtonsProps {
  showCompare: boolean;
  onOpenCompare: () => void;
  onOpenDemo: () => void;
}

export const FloatingButtons: React.FC<FloatingButtonsProps> = ({ showCompare, onOpenCompare, onOpenDemo }) => {
  return (
    <>
      {/* Compare Now Floating Button */}
      {showCompare && (
        <button 
          className="floating-compare-btn" 
          onClick={onOpenCompare}
        >
          COMPARE NOW
        </button>
      )}

      {/* Demo Modal Floating Button */}
      <button 
        className="floating-demo-btn"
        onClick={onOpenDemo}
      >
        DEMO A MONSTER
      </button>

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/254746093533" 
        target="_blank" 
        rel="noreferrer" 
        className="floating-wa-btn"
      >
        <MessageCircle size={28} />
      </a>
    </>
  );
};
