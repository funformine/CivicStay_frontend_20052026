import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, FileText, Gavel } from 'lucide-react';

const Section = ({ title, icon: Icon, children }) => (
  <div style={{ marginBottom: '3rem' }}>
    <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem', color: '#f8fafc' }}>
      <Icon size={24} color="#3b82f6" /> {title}
    </h3>
    <div style={{ paddingLeft: '36px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
      {children}
    </div>
  </div>
);

const Terms = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '4rem auto' }}>
      <header style={{ marginBottom: '5rem', textAlign: 'center' }}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{ width: '80px', height: '80px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}
        >
          <FileText size={40} color="#3b82f6" />
        </motion.div>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Terms & Conditions
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Last Updated: May 2026</p>
      </header>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass" 
        style={{ padding: '4rem' }}
      >
        <Section title="1. Acceptance of Terms" icon={Shield}>
          By accessing and using CivicStays, you agree to be bound by these Terms and Conditions and our Privacy Policy. Our service provides a platform for listing and booking premium urban accommodations.
        </Section>

        <Section title="2. Booking and Payments" icon={Lock}>
          All bookings are processed securely through Stripe. Users are responsible for providing accurate payment information. Cancellations and refunds are subject to the specific property policy selected at the time of booking.
        </Section>

        <Section title="3. Property Rules" icon={Gavel}>
          Guests must adhere to the house rules provided by the property owner. Any damage to the property or violation of community standards may result in additional charges or termination of access to the platform.
        </Section>

        <Section title="4. User Privacy" icon={FileText}>
          We take your privacy seriously. Your personal data is encrypted and handled in accordance with global data protection standards. We never share your sensitive information with third parties without your explicit consent.
        </Section>

        <div style={{ marginTop: '4rem', padding: '2rem', borderRadius: '16px', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)', textAlign: 'center' }}>
          <p style={{ fontSize: '0.9rem' }}>
            Questions about our terms? <span style={{ color: '#3b82f6', cursor: 'pointer', fontWeight: '600' }}>Contact our legal team</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Terms;
