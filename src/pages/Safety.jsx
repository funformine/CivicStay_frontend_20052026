import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, UserCheck, HeartHandshake, Eye, AlertTriangle } from 'lucide-react';

const SafetyCard = ({ icon: Icon, title, description, color, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="glass"
    style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}
  >
    <div style={{ 
      position: 'absolute', 
      top: '-20px', 
      right: '-20px', 
      width: '100px', 
      height: '100px', 
      background: color, 
      opacity: 0.05, 
      borderRadius: '50%',
      filter: 'blur(30px)'
    }}></div>
    <div style={{ marginBottom: '1.5rem', color: color }}>
      <Icon size={40} />
    </div>
    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>{description}</p>
  </motion.div>
);

const Safety = () => {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '6rem' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '100px', background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', fontSize: '0.9rem', fontWeight: '700', marginBottom: '1.5rem' }}
        >
          <ShieldCheck size={16} /> Trust & Safety First
        </motion.div>
        <h1 style={{ fontSize: '4.5rem', fontWeight: '900', marginBottom: '1.5rem', letterSpacing: '-2px' }}>
          Your Security is <br/>
          <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Our Priority</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
          At CivicStays, we've built a multi-layered security framework to ensure every guest and owner can trade with absolute peace of mind.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
        <SafetyCard 
          icon={UserCheck} 
          title="Identity Verification" 
          description="Every user on our platform undergoes a rigorous ID verification process, including government-issued document checks and AI facial matching."
          color="#38bdf8"
          index={0}
        />
        <SafetyCard 
          icon={Lock} 
          title="Secure Payments" 
          description="Your financial data never touches our servers. We use military-grade AES-256 encryption via Stripe to handle all transactions securely."
          color="#818cf8"
          index={1}
        />
        <SafetyCard 
          icon={Eye} 
          title="Fraud Monitoring" 
          description="Our 24/7 automated systems monitor for suspicious activity, ensuring that fraudulent listings and accounts are removed instantly."
          color="#c084fc"
          index={2}
        />
        <SafetyCard 
          icon={HeartHandshake} 
          title="24/7 Support" 
          description="Our global trust and safety team is available round-the-clock to assist with any safety concerns or emergencies during your stay."
          color="#f472b6"
          index={3}
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass" 
        style={{ marginTop: '6rem', padding: '4rem', textAlign: 'center', border: '1px solid rgba(56, 189, 248, 0.3)' }}
      >
        <AlertTriangle size={48} color="#38bdf8" style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>The Civic Guarantee</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto 3rem' }}>
          In the rare event that a stay doesn't match the listing or you encounter a safety issue, our Civic Guarantee ensures you're rebooked or fully refunded within hours.
        </p>
        <button className="btn-primary" style={{ padding: '1rem 3rem' }}>Learn More About Our Guarantee</button>
      </motion.div>
    </div>
  );
};

export default Safety;
