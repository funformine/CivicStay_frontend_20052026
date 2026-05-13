import React from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';

const pageContent = {
  'how-it-works': {
    title: 'How It Works',
    subtitle: 'Your journey from discovery to a perfect stay.',
    content: [
      { h: '1. Browse & Discover', p: 'Explore our curated list of elite urban stays in the most desirable civic centers.' },
      { h: '2. Book with Confidence', p: 'Use our secure, Stripe-powered booking system to reserve your room instantly.' },
      { h: '3. Enjoy Your Stay', p: 'Experience the best of city living with premium amenities and dedicated support.' }
    ]
  },
  'terms': {
    title: 'Terms of Service',
    subtitle: 'Guidelines for a safe and respectful community.',
    content: [
      { h: 'User Responsibilities', p: 'All users must provide accurate information and respect property rules.' },
      { h: 'Booking Policies', p: 'Cancellations and refunds are handled according to the specific room policy.' },
      { h: 'Service Standards', p: 'CivicStays maintains high standards for all listed properties.' }
    ]
  },
  'help': {
    title: 'Help Center',
    subtitle: 'We are here to support you 24/7.',
    content: [
      { h: 'Frequently Asked Questions', p: 'Find quick answers to common questions about bookings and payments.' },
      { h: 'Customer Support', p: 'Reach out to our dedicated team via email or chat for personalized assistance.' },
      { h: 'Technical Help', p: 'Having trouble with the app? Check our system status or report a bug.' }
    ]
  },
  'contact': {
    title: 'Contact Us',
    subtitle: 'Get in touch with the CivicStays team.',
    content: [
      { h: 'General Inquiries', p: 'Email: hello@civicstays.com' },
      { h: 'Support', p: 'Email: support@civicstays.com' },
      { h: 'Headquarters', p: '123 Urban Plaza, City Center, Suite 500' }
    ]
  }
};

const StaticPage = () => {
  const { slug } = useParams();
  const page = pageContent[slug] || { title: 'Information', subtitle: 'Page not found', content: [] };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass"
      style={{ padding: '4rem', maxWidth: '800px', margin: '2rem auto' }}
    >
      <h1 style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '3rem', marginBottom: '1rem' }}>
        {page.title}
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '3rem' }}>{page.subtitle}</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {page.content.map((item, index) => (
          <div key={index} style={{ padding: '1.5rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>{item.h}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{item.p}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default StaticPage;
