import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Instagram = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Twitter = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Facebook = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);


const Footer = () => {
  return (
    <footer className="glass" style={{ margin: '4rem 2rem 2rem 2rem', padding: '4rem 2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4rem' }}>
        <div style={{ gridColumn: 'span 1' }}>
          <Logo style={{ marginBottom: '1.5rem' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Elevating your travel experience with curated premium stays worldwide. Premium service, unforgettable memories.
          </p>
        </div>

        <div>
          <h4 style={{ marginBottom: '1.5rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li><Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Explore Rooms</Link></li>
            <li><Link to="/auth" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>List Your Property</Link></li>
            <li><Link to="/how-it-works" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>How it Works</Link></li>
            <li><Link to="/terms" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: '1.5rem' }}>Support</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li><Link to="/help" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Help Center</Link></li>
            <li><Link to="/safety" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Safety Information</Link></li>
            <li><Link to="/cancellation" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Cancellation Options</Link></li>
            <li><Link to="/contact" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: '1.5rem' }}>Newsletter</h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '1rem' }}>Get updates on the latest premium properties.</p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input type="email" className="input-glass" placeholder="Email" style={{ padding: '8px 12px' }} />
            <button className="btn-primary" style={{ padding: '8px 16px' }}>Join</button>
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', color: 'var(--text-secondary)' }}>
            <Instagram size={20} style={{ cursor: 'pointer' }} />
            <Twitter size={20} style={{ cursor: 'pointer' }} />
            <Facebook size={20} style={{ cursor: 'pointer' }} />
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid var(--glass-border)', marginTop: '4rem', paddingTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
        © 2026 CivicStays Platform. All rights reserved. Designed for excellence.
      </div>
    </footer>
  );
};

export default Footer;
