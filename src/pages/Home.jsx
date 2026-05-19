import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Search, MapPin, Calendar, Users, Shield, DollarSign, 
  Activity, TrendingUp, Star, Plus, LayoutDashboard, Database, Check, ArrowRight
} from 'lucide-react';
import RoomCard from '../components/RoomCard';

const Home = ({ role }) => {
  const navigate = useNavigate();

  // Mock data for rooms (used in Customer/Guest landing)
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

  // 1. ADMIN HOME VIEW
  if (role === 'admin') {
    return (
      <div className="home-container theme-admin animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        {/* Banner with Crimson visual concept */}
        <div style={{ position: 'relative', height: '350px', borderRadius: '24px', overflow: 'hidden', marginBottom: '3rem' }}>
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200" 
            alt="Admin Central Control" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.3)' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(127,29,29,0.9), rgba(0,0,0,0.4))', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '3rem' }}>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <span style={{ background: '#ef4444', color: 'white', padding: '6px 14px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>System Active</span>
              <h1 style={{ fontSize: '3rem', marginTop: '1rem', color: 'white' }}>Admin Control Center</h1>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', maxWidth: '600px' }}>Global platform maintenance, system health, listing approvals, and financial logs.</p>
            </motion.div>
          </div>
        </div>

        {/* Dashboard overview grid */}
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}><Shield color="var(--success)" /> Quick Analytics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
          <div className="glass" style={{ padding: '2rem', borderLeft: '4px solid #ef4444' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Gross Platform Revenue</p>
            <h2 style={{ fontSize: '2.5rem', margin: '0.5rem 0', color: 'var(--success)' }}>$124,500</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ef4444', fontSize: '0.9rem' }}>
              <TrendingUp size={16} /> +12.4% this week
            </div>
          </div>
          <div className="glass" style={{ padding: '2rem', borderLeft: '4px solid #f43f5e' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Active Platform Users</p>
            <h2 style={{ fontSize: '2.5rem', margin: '0.5rem 0', color: 'var(--success)' }}>1,284</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#f43f5e', fontSize: '0.9rem' }}>
              <Users size={16} /> 48 new signups today
            </div>
          </div>
          <div className="glass" style={{ padding: '2rem', borderLeft: '4px solid #ea580c' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Core Server Health</p>
            <h2 style={{ fontSize: '2.5rem', margin: '0.5rem 0', color: 'var(--success)' }}>99.9%</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ea580c', fontSize: '0.9rem' }}>
              <Database size={16} /> Latency: 42ms
            </div>
          </div>
        </div>

        {/* Shortcuts & Actions */}
        <div className="glass" style={{ padding: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3>Administrative Operations</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Review outstanding properties, change system configurations, or check audit logs.</p>
          </div>
          <button 
            className="btn-primary" 
            onClick={() => navigate('/admin-dashboard')}
            style={{ padding: '15px 30px' }}
          >
            Launch Full Portal <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  // 2. OWNER HOME VIEW
  if (role === 'owner') {
    return (
      <div className="home-container theme-owner animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        {/* Banner with Emerald visual concept */}
        <div style={{ position: 'relative', height: '350px', borderRadius: '24px', overflow: 'hidden', marginBottom: '3rem' }}>
          <img 
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200" 
            alt="Owner Resort View" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35)' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(6,78,59,0.9), rgba(0,0,0,0.4))', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '3rem' }}>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <span style={{ background: '#10b981', color: 'white', padding: '6px 14px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Partner Suite</span>
              <h1 style={{ fontSize: '3rem', marginTop: '1rem', color: 'white' }}>Welcome back, Partner</h1>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', maxWidth: '600px' }}>Your properties are in high demand! You have 3 bookings starting today.</p>
            </motion.div>
          </div>
        </div>

        {/* Dashboard overview grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
          <div className="glass" style={{ padding: '2rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Monthly Revenue</p>
            <h2 style={{ fontSize: '2.5rem', margin: '0.5rem 0' }}>$6,420</h2>
            <p style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: 'bold' }}>+8.4% from last month</p>
          </div>
          <div className="glass" style={{ padding: '2rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Average Rating</p>
            <h2 style={{ fontSize: '2.5rem', margin: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '8px' }}>4.9 <Star size={24} color="#fbbf24" fill="#fbbf24" /></h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Based on 42 customer reviews</p>
          </div>
          <div className="glass" style={{ padding: '2rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Occupancy Rate</p>
            <h2 style={{ fontSize: '2.5rem', margin: '0.5rem 0' }}>92%</h2>
            <p style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: 'bold' }}>Peak Season Performance</p>
          </div>
        </div>

        {/* Shortcuts & Actions */}
        <div className="glass" style={{ padding: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3>Listing Management Suite</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Create new room listings, upload dynamic photo galleries, or adjust pricing grids.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              className="btn-primary" 
              onClick={() => navigate('/owner-dashboard/listings')}
              style={{ padding: '15px 25px' }}
            >
              <Plus size={18} /> Add New Listing
            </button>
            <button 
              className="glass" 
              onClick={() => navigate('/owner-dashboard')}
              style={{ padding: '15px 25px', color: 'white', border: '1px solid var(--glass-border)', cursor: 'pointer', borderRadius: '12px' }}
            >
              Partner Hub
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. CUSTOMER / COMMON HOME VIEW (Default Search Stays View)
  return (
    <div className="home-container animate-fade-in">
      {/* Hero Section */}
      <section style={{ 
        height: '65vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        textAlign: 'center',
        gap: '2rem',
        position: 'relative'
      }}>
        {/* Background glow specific to role theme */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '4rem', maxWidth: '800px', lineHeight: '1.2' }}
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
            alignItems: 'end',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
          }}
        >
          <div className="input-group" style={{ textAlign: 'left' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <MapPin size={16} /> Location
            </label>
            <input type="text" className="input-glass" placeholder="Where are you going?" />
          </div>
          <div className="input-group" style={{ textAlign: 'left' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <Calendar size={16} /> Check-in
            </label>
            <input type="date" className="input-glass" />
          </div>
          <div className="input-group" style={{ textAlign: 'left' }}>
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
          <span style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}>View All</span>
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
