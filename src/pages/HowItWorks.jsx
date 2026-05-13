import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, CreditCard, ShieldCheck, Key, Star, Quote } from 'lucide-react';

const Box = ({ title, description, color, index }) => (
  <motion.div
    whileHover={{ y: -10, scale: 1.02 }}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    className="glass"
    style={{ 
      padding: '2rem', 
      borderTop: `4px solid ${color}`,
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}
  >
    <div style={{ color: color, fontWeight: '800', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
      Stage {index + 1}
    </div>
    <h3 style={{ fontSize: '1.4rem' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>{description}</p>
  </motion.div>
);

const Testimonial = ({ text, author, role }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    style={{ position: 'relative', padding: '3rem', textAlign: 'center', margin: '4rem 0' }}
  >
    <Quote size={60} color="rgba(255,255,255,0.05)" style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)' }} />
    <p style={{ fontSize: '1.8rem', fontWeight: '300', fontStyle: 'italic', marginBottom: '2rem', color: '#f8fafc' }}>
      "{text}"
    </p>
    <div>
      <p style={{ fontWeight: '800', fontSize: '1.1rem', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{author}</p>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{role}</p>
    </div>
  </motion.div>
);

const HowItWorks = () => {
  const steps = [
    { color: '#06b6d4', title: 'Location Intelligence', description: 'Our AI-driven search finds properties in the most vibrant, safe, and connected urban hubs.' },
    { color: '#3b82f6', title: 'Instant Verification', description: 'Dates and availability are synced in real-time. No more double bookings or waiting for responses.' },
    { color: '#6366f1', title: 'Encrypted Checkout', description: 'Military-grade encryption for all transactions via our global Stripe integration.' },
    { color: '#7c3aed', title: 'Quality Assurance', description: 'Every room is manually audited for 50+ luxury touchpoints before appearing on CivicStays.' },
    { color: '#9333ea', title: 'Smart Access', description: 'Experience seamless entry with encrypted mobile keys and 24/7 concierge support.' },
    { color: '#c026d3', title: 'Elite Community', description: 'Join an exclusive circle of urban travelers and enjoy member-only perks and upgrades.' }
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '6rem' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ display: 'inline-block', padding: '0.5rem 1.5rem', borderRadius: '100px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', fontWeight: '600', fontSize: '0.9rem', marginBottom: '1.5rem' }}
        >
          Streamlined Experience
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: '1.1' }}
        >
          Everything you need for <br/>
          <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Elite Urban Living</span>
        </motion.h1>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {steps.map((step, index) => (
          <Box key={index} {...step} index={index} />
        ))}
      </div>

      <Testimonial 
        text="CivicStays completely transformed my business travel. The precision of their curated rooms is unmatched."
        author="James Anderson"
        role="CEO at UrbanTech Global"
      />

      <section style={{ marginTop: '8rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>The Gold Standard of Stays</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem' }}>
            We don't just list rooms; we curate experiences. Our platform is built on the pillars of speed, security, and uncompromising quality.
          </p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <div>
              <h4 style={{ fontSize: '2rem', color: '#3b82f6' }}>10k+</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Verified Rooms</p>
            </div>
            <div>
              <h4 style={{ fontSize: '2rem', color: '#06b6d4' }}>50+</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Major Cities</p>
            </div>
            <div>
              <h4 style={{ fontSize: '2rem', color: '#7c3aed' }}>4.9/5</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>User Rating</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }}
          className="glass"
          style={{ height: '400px', overflow: 'hidden', position: 'relative' }}
        >
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
            alt="Office"
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, var(--bg-primary))' }}></div>
        </motion.div>
      </section>
    </div>
  );
};

export default HowItWorks;
