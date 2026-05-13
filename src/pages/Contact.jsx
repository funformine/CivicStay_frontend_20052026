import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Globe, Users, Clock } from 'lucide-react';

const ContactInfoCard = ({ icon: Icon, title, content, subContent, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    className="glass"
    style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}
  >
    <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
      <Icon size={28} color="#3b82f6" />
    </div>
    <h3 style={{ fontSize: '1.2rem' }}>{title}</h3>
    <div>
      <p style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.2rem' }}>{content}</p>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{subContent}</p>
    </div>
  </motion.div>
);

const Contact = () => {
  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '4rem 2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '6rem' }}>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ fontSize: '5rem', fontWeight: '900', letterSpacing: '-2px', marginBottom: '1.5rem' }}
        >
          Let's Start a <br/>
          <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Conversation</span>
        </motion.h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.3rem', maxWidth: '700px', margin: '0 auto' }}>
          Whether you're a traveler seeking perfection or a property owner aiming for excellence, we're here to elevate your urban journey.
        </p>
      </header>

      <div style={{ display: 'flex', gap: '2rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
        <ContactInfoCard icon={Mail} title="Email Our Team" content="support@civicstays.com" subContent="24/7 Response Time" index={0} />
        <ContactInfoCard icon={Phone} title="Direct Line" content="+1 (888) CIVIC-STAY" subContent="Mon-Fri, 9am - 6pm EST" index={1} />
        <ContactInfoCard icon={Globe} title="Global HQ" content="Urban Plaza, Suite 500" subContent="City Center, NY 10001" index={2} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginTop: '6rem' }}>
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Global Presence</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              We operate in over 50 major metropolitan areas across 4 continents. Our support team is decentralized to ensure local knowledge and immediate assistance.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div className="glass" style={{ padding: '2rem' }}>
              <Users size={32} color="#06b6d4" style={{ marginBottom: '1rem' }} />
              <h4 style={{ marginBottom: '0.5rem' }}>Community Support</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Join our discord for real-time community help.</p>
            </div>
            <div className="glass" style={{ padding: '2rem' }}>
              <Clock size={32} color="#7c3aed" style={{ marginBottom: '1rem' }} />
              <h4 style={{ marginBottom: '0.5rem' }}>Rapid Response</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Average response time of under 15 minutes.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass"
          style={{ padding: '3.5rem', position: 'relative', overflow: 'hidden' }}
        >
          {/* Decorative Background Blob */}
          <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', background: 'var(--accent-gradient)', opacity: 0.1, filter: 'blur(80px)', zIndex: 0 }}></div>
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <MessageSquare size={28} color="#3b82f6" /> Inquiry Form
            </h3>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="input-group">
                <input type="text" className="input-glass" placeholder="Your Full Name" style={{ fontSize: '1rem', padding: '1.2rem' }} />
              </div>
              <div className="input-group">
                <input type="email" className="input-glass" placeholder="Email Address" style={{ fontSize: '1rem', padding: '1.2rem' }} />
              </div>
              <div className="input-group">
                <select className="input-glass" style={{ fontSize: '1rem', padding: '1.2rem', appearance: 'none' }}>
                  <option value="">Subject of Inquiry</option>
                  <option value="booking">Booking Assistance</option>
                  <option value="owner">Property Listing</option>
                  <option value="press">Media & Press</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="input-group">
                <textarea className="input-glass" style={{ minHeight: '120px', fontSize: '1rem', padding: '1.2rem', resize: 'none' }} placeholder="How can we help?"></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary" 
                style={{ justifyContent: 'center', width: '100%', padding: '1.2rem', fontSize: '1rem', boxShadow: '0 15px 30px rgba(59, 130, 246, 0.4)' }}
              >
                <Send size={20} /> Send Message
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
