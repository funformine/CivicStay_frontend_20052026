import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import RoomCard from '../components/RoomCard';

const Home = () => {
  // Mock data for rooms
  const featuredRooms = [
    {
      id: '1',
      title: 'Ocean View Luxury Suite',
      price_per_night: 250,
      location: 'Malibu, CA',
      images: ['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800'],
      amenities: ['WiFi', 'Pool', 'Ocean View']
    },
    {
      id: '2',
      title: 'Modern Mountain Cabin',
      price_per_night: 180,
      location: 'Aspen, CO',
      images: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800'],
      amenities: ['Fireplace', 'Ski-in', 'Kitchen']
    },
    {
      id: '3',
      title: 'Urban Loft Apartment',
      price_per_night: 120,
      location: 'New York, NY',
      images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800'],
      amenities: ['City View', 'Gym', 'WiFi']
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section style={{ 
        height: '60vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        textAlign: 'center',
        gap: '2rem'
      }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '4rem', maxWidth: '800px' }}
        >
          Find Your Perfect <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Stay</span>
        </motion.h1>

        {/* Glassmorphic Search Bar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass"
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '1rem', 
            padding: '1.5rem',
            width: '100%',
            maxWidth: '1000px',
            alignItems: 'end'
          }}
        >
          <div className="input-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <MapPin size={16} /> Location
            </label>
            <input type="text" className="input-glass" placeholder="Where are you going?" />
          </div>
          <div className="input-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <Calendar size={16} /> Check-in
            </label>
            <input type="date" className="input-glass" />
          </div>
          <div className="input-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <Calendar size={16} /> Check-out
            </label>
            <input type="date" className="input-glass" />
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary" 
            style={{ height: '48px', justifyContent: 'center' }}
          >
            <Search size={20} /> Search
          </motion.button>
        </motion.div>

        {/* Popular Searches / Filters */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '-1rem' }}
        >
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Trending:</span>
          {['New York', 'London', 'Paris', 'Tokyo', 'Dubai'].map(city => (
            <motion.span
              key={city}
              whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.1)' }}
              style={{ 
                padding: '6px 14px', 
                borderRadius: '100px', 
                background: 'rgba(255,255,255,0.05)', 
                fontSize: '0.85rem', 
                cursor: 'pointer',
                border: '1px solid rgba(255,255,255,0.05)',
                color: 'var(--text-secondary)'
              }}
            >
              {city}
            </motion.span>
          ))}
        </motion.div>
      </section>


      {/* Value Proposition Section */}
      <section style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '2rem', 
        padding: '4rem 0',
        borderBottom: '1px solid var(--glass-border)'
      }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ background: 'rgba(6, 182, 212, 0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <MapPin size={24} color="#06b6d4" />
          </div>
          <h3 style={{ marginBottom: '1rem' }}>Elite Locations</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Curated stays in the heart of the world's most vibrant civic centers.</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <Calendar size={24} color="#3b82f6" />
          </div>
          <h3 style={{ marginBottom: '1rem' }}>Seamless Booking</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Instant confirmation and flexible cancellation policies for every stay.</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ background: 'rgba(124, 58, 237, 0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <Users size={24} color="#7c3aed" />
          </div>
          <h3 style={{ marginBottom: '1rem' }}>Dedicated Support</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>24/7 priority assistance from our global trust and safety team.</p>
        </motion.div>
      </section>

      {/* Featured Rooms */}

      <section style={{ marginTop: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>Featured Approved Rooms</h2>
          <span style={{ color: 'var(--text-secondary)' }}>View All</span>
        </div>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {featuredRooms.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
