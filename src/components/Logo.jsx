import React from 'react';

const Logo = ({ size = 32, ...props }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} {...props}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.4))' }}
      >
        {/* Outer Glow Ring */}
        <circle cx="12" cy="12" r="11" stroke="url(#logo-gradient)" strokeWidth="0.5" strokeDasharray="1 2" opacity="0.5" />
        
        {/* House Silhouette */}
        <path
          d="M3 10L12 3L21 10V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V10Z"
          fill="url(#logo-gradient)"
          fillOpacity="0.15"
          stroke="url(#logo-gradient)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        
        {/* Integrated City Skyline Cutout */}
        <path
          d="M7 21V15H10V18H14V14H17V21"
          stroke="url(#logo-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <defs>
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
      </svg>
      <h2 style={{ 
        background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #7c3aed 100%)', 
        WebkitBackgroundClip: 'text', 
        WebkitTextFillColor: 'transparent',
        fontSize: '1.6rem',
        fontWeight: '900',
        letterSpacing: '-0.5px',
        margin: 0,
        textTransform: 'uppercase'
      }}>
        Civic<span style={{ fontWeight: '300', opacity: 0.8 }}>Stays</span>
      </h2>
    </div>
  );
};

export default Logo;
