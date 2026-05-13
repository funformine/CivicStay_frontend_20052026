import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, XCircle, Clock, CheckCircle, Heart, Star, Compass, Award } from 'lucide-react';

const CustomerDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');

  const stats = [
    { label: 'Total Trips', value: '12', icon: <Compass size={20} /> },
    { label: 'Nights Stayed', value: '45', icon: <Calendar size={20} /> },
    { label: 'Loyalty Level', value: 'Gold', icon: <Award size={20} /> },
  ];

  const bookings = [
    { 
      id: '1', 
      title: 'Ocean View Luxury Suite', 
      location: 'Malibu, CA', 
      checkIn: '2026-06-15', 
      checkOut: '2026-06-20', 
      status: 'confirmed',
      price: 1200,
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: '2', 
      title: 'Modern Mountain Cabin', 
      location: 'Aspen, CO', 
      checkIn: '2026-02-10', 
      checkOut: '2026-02-15', 
      status: 'completed',
      price: 850,
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=400'
    },
  ];

  return (
    <div className="customer-dashboard" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>My Travel Adventures</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Where to next, explorer?</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {stats.map((stat, i) => (
            <div key={i} className="glass" style={{ padding: '1rem 1.5rem', textAlign: 'center' }}>
              <div style={{ color: '#3b82f6', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>{stat.icon}</div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{stat.label}</p>
              <p style={{ fontWeight: '800', fontSize: '1.2rem' }}>{stat.value}</p>
            </div>
          ))}
        </div>
      </header>

      <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem' }}>
        <button 
          onClick={() => setActiveTab('bookings')}
          style={{ background: activeTab === 'bookings' ? 'var(--accent-gradient)' : 'transparent', border: 'none', color: 'white', padding: '10px 20px', borderRadius: '100px', cursor: 'pointer' }}
        >
          My Bookings
        </button>
        <button 
          onClick={() => setActiveTab('wishlist')}
          style={{ background: activeTab === 'wishlist' ? 'var(--accent-gradient)' : 'transparent', border: 'none', color: 'white', padding: '10px 20px', borderRadius: '100px', cursor: 'pointer' }}
        >
          Wishlist
        </button>
      </div>

      {activeTab === 'bookings' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {bookings.map((booking) => (
            <motion.div 
              key={booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass"
              style={{ display: 'grid', gridTemplateColumns: '300px 1fr', overflow: 'hidden' }}
            >
              <div style={{ position: 'relative' }}>
                <img src={booking.image} alt={booking.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    padding: '6px 12px', 
                    borderRadius: '20px', 
                    background: booking.status === 'confirmed' ? 'rgba(59, 130, 246, 0.9)' : 'rgba(0,0,0,0.6)', 
                    backdropFilter: 'blur(10px)',
                    color: 'white', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '4px' 
                  }}>
                    {booking.status === 'confirmed' ? <CheckCircle size={12} /> : <Clock size={12} />}
                    {booking.status.toUpperCase()}
                  </span>
                </div>
              </div>
              <div style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{booking.title}</h3>
                  <p style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    <MapPin size={16} /> {booking.location}
                  </p>
                  
                  <div style={{ display: 'flex', gap: '3rem', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '16px' }}>
                    <div>
                      <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>CHECK-IN</p>
                      <p style={{ fontWeight: '600' }}>{new Date(booking.checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>CHECK-OUT</p>
                      <p style={{ fontWeight: '600' }}>{new Date(booking.checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>TOTAL PAID</p>
                      <p style={{ fontWeight: '800', color: '#3b82f6' }}>${booking.price}</p>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <button className="btn-primary" style={{ padding: '12px 25px' }}>View Details</button>
                  {booking.status === 'confirmed' && (
                    <button style={{ background: 'transparent', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', padding: '10px', borderRadius: '12px', fontSize: '0.8rem', cursor: 'pointer' }}>
                      Cancel Stay
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'wishlist' && (
        <div style={{ textAlign: 'center', padding: '5rem', opacity: 0.5 }}>
          <Heart size={48} style={{ marginBottom: '1rem' }} />
          <h3>Your wishlist is empty</h3>
          <p>Start exploring and save your favorite stays here!</p>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
