import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Plus, DollarSign, BookOpen, TrendingUp, Home, Settings, MessageSquare, Star } from 'lucide-react';

const OwnerDashboard = () => {
  const [activeView, setActiveView] = useState('overview');

  const data = [
    { name: 'Jan', earnings: 4000 },
    { name: 'Feb', earnings: 3000 },
    { name: 'Mar', earnings: 5000 },
    { name: 'Apr', earnings: 4500 },
    { name: 'May', earnings: 6000 },
  ];

  const myProperties = [
    { id: '1', title: 'Mountain Escape', status: 'Active', bookings: 12, rating: 4.8 },
    { id: '2', title: 'Urban Studio', status: 'Active', bookings: 24, rating: 4.9 },
    { id: '3', title: 'Beachfront Condo', status: 'Pending Approval', bookings: 0, rating: 0 },
  ];

  return (
    <div className="dashboard-container" style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem', padding: '2rem' }}>
      {/* Sidebar */}
      <aside className="glass" style={{ padding: '2rem', height: 'calc(100vh - 4rem)', position: 'sticky', top: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '3rem' }}>
          <div style={{ padding: '10px', borderRadius: '12px', background: 'var(--accent-gradient)' }}>
            <Home size={24} color="white" />
          </div>
          <h2 style={{ fontSize: '1.2rem' }}>Owner Hub</h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {[
            { id: 'overview', label: 'Earnings Overview', icon: <TrendingUp size={18} /> },
            { id: 'listings', label: 'My Listings', icon: <Home size={18} /> },
            { id: 'inbox', label: 'Messages', icon: <MessageSquare size={18} /> },
            { id: 'settings', label: 'Property Settings', icon: <Settings size={18} /> },
          ].map(item => (
            <div 
              key={item.id}
              onClick={() => setActiveView(item.id)}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                padding: '12px 16px', 
                borderRadius: '12px', 
                background: activeView === item.id ? 'var(--accent-gradient)' : 'transparent',
                color: activeView === item.id ? 'white' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {item.icon} {item.label}
            </div>
          ))}
        </nav>
      </aside>

      <main>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Welcome back, Partner</h1>
            <p style={{ color: 'var(--text-secondary)' }}>You have 3 active bookings starting today.</p>
          </div>
          <button className="btn-primary">
            <Plus size={18} /> New Listing
          </button>
        </header>

        {activeView === 'overview' && (
          <div className="animate-fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
              <div className="glass" style={{ padding: '1.5rem' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Monthly Revenue</p>
                <h2 style={{ fontSize: '2rem' }}>$6,420</h2>
                <p style={{ color: 'var(--success)', fontSize: '0.8rem', marginTop: '0.5rem' }}>+8.4% from last month</p>
              </div>
              <div className="glass" style={{ padding: '1.5rem' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Avg. Rating</p>
                <h2 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>4.9 <Star size={20} color="#fbbf24" fill="#fbbf24" /></h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.5rem' }}>Based on 42 reviews</p>
              </div>
              <div className="glass" style={{ padding: '1.5rem' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Occupancy Rate</p>
                <h2 style={{ fontSize: '2rem' }}>92%</h2>
                <p style={{ color: 'var(--success)', fontSize: '0.8rem', marginTop: '0.5rem' }}>Peak Performance</p>
              </div>
            </div>

            <div className="glass" style={{ padding: '2rem', height: '400px' }}>
              <h3 style={{ marginBottom: '2rem' }}>Earnings History</h3>
              <ResponsiveContainer width="100%" height="80%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorOwner" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--success)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--success)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" />
                  <YAxis stroke="var(--text-secondary)" />
                  <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)' }} />
                  <Area type="monotone" dataKey="earnings" stroke="var(--success)" fillOpacity={1} fill="url(#colorOwner)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeView === 'listings' && (
          <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
            {myProperties.map(prop => (
              <div key={prop.id} className="glass" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.2rem' }}>{prop.title}</h3>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    padding: '4px 10px', 
                    borderRadius: '20px', 
                    background: prop.status === 'Active' ? 'rgba(6, 182, 212, 0.1)' : 'rgba(255,255,255,0.05)',
                    color: prop.status === 'Active' ? '#06b6d4' : 'var(--text-secondary)'
                  }}>
                    {prop.status}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <span>{prop.bookings} Bookings</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={14} /> {prop.rating || 'N/A'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default OwnerDashboard;

