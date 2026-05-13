import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Clock, ShieldCheck, AlertCircle, Calendar, CheckCircle2 } from 'lucide-react';

const PolicyBox = ({ title, sub, details, color, index }) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="glass"
    style={{ padding: '2.5rem', borderLeft: `6px solid ${color}` }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
      <div>
        <h3 style={{ fontSize: '1.8rem', color: color, marginBottom: '0.2rem' }}>{title}</h3>
        <p style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{sub}</p>
      </div>
      <div style={{ padding: '8px 16px', borderRadius: '100px', background: `${color}15`, color: color, fontSize: '0.8rem', fontWeight: '800' }}>
        Recommended
      </div>
    </div>
    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {details.map((d, i) => (
        <li key={i} style={{ display: 'flex', gap: '10px', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          <CheckCircle2 size={18} color={color} style={{ flexShrink: 0 }} /> {d}
        </li>
      ))}
    </ul>
  </motion.div>
);

const Cancellation = () => {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '6rem' }}>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: '1.5rem' }}
        >
          <RotateCcw size={48} style={{ color: '#3b82f6', marginBottom: '1rem' }} />
        </motion.div>
        <h1 style={{ fontSize: '4.5rem', fontWeight: '900', marginBottom: '1.5rem', letterSpacing: '-2px' }}>
          Flexible <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Cancellations</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
          Life happens. That's why we've designed transparent cancellation policies that protect both guests and property owners.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '6rem' }}>
        <PolicyBox 
          title="Flexible" 
          sub="Peace of Mind" 
          color="#38bdf8"
          details={[
            "Full refund up to 24 hours before check-in",
            "Zero cancellation fees if cancelled within 48h of booking",
            "Instant refund processing to original payment method",
            "No questions asked policy for medical emergencies"
          ]}
          index={0}
        />
        <PolicyBox 
          title="Moderate" 
          sub="Balanced Protection" 
          color="#818cf8"
          details={[
            "Full refund if cancelled at least 5 days before check-in",
            "50% refund for cancellations within 5 days",
            "Credit voucher options for future stays",
            "Partial refund for cleaning fees always included"
          ]}
          index={1}
        />
      </div>

      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="glass"
        style={{ padding: '4rem' }}
      >
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>How Refunds Work</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4rem' }}>
          <div style={{ textAlign: 'center' }}>
            <Clock size={32} color="#38bdf8" style={{ marginBottom: '1.5rem' }} />
            <h4 style={{ marginBottom: '1rem' }}>1. Request</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Initiate your cancellation via the 'My Trips' dashboard with one click.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <ShieldCheck size={32} color="#818cf8" style={{ marginBottom: '1.5rem' }} />
            <h4 style={{ marginBottom: '1rem' }}>2. Review</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Our system automatically verifies the policy tier and calculates the refund.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Calendar size={32} color="#c084fc" style={{ marginBottom: '1.5rem' }} />
            <h4 style={{ marginBottom: '1rem' }}>3. Processing</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Funds are typically returned to your account within 3-5 business days.</p>
          </div>
        </div>
      </motion.section>

      <div style={{ marginTop: '6rem', textAlign: 'center' }}>
        <div className="glass" style={{ display: 'inline-flex', alignItems: 'center', gap: '15px', padding: '1.5rem 3rem' }}>
          <AlertCircle size={24} color="#3b82f6" />
          <p style={{ fontSize: '1.1rem' }}>Need a special exception? <span style={{ color: '#3b82f6', cursor: 'pointer', fontWeight: '700' }}>Talk to a support specialist</span></p>
        </div>
      </div>
    </div>
  );
};

export default Cancellation;
