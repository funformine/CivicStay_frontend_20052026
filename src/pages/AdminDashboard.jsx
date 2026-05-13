import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Shield, User, MapPin, Activity, DollarSign, Users, Database } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('approvals');

  const stats = [
    { label: 'Total Revenue', value: '$124,500', icon: <DollarSign />, color: '#7c3aed' },
    { label: 'Active Users', value: '1,284', icon: <Users />, color: '#4f46e5' },
    { label: 'System Uptime', value: '99.9%', icon: <Activity />, color: '#10b981' },
  ];

  const chartData = [
    { name: 'Mon', revenue: 4000 },
    { name: 'Tue', revenue: 3000 },
    { name: 'Wed', revenue: 5000 },
    { name: 'Thu', revenue: 4500 },
    { name: 'Fri', revenue: 6000 },
    { name: 'Sat', revenue: 8000 },
    { name: 'Sun', revenue: 7000 },
  ];

  const pendingRooms = [
    { id: '1', title: 'Sunset Villa', owner: 'John Doe', location: 'Santorini, Greece', price: 450, date: '2026-05-12' },
    { id: '2', title: 'Forest Retreat', owner: 'Sarah Smith', location: 'Portland, OR', price: 150, date: '2026-05-13' },
    { id: '3', title: 'Penthouse Suite', owner: 'Mike Ross', location: 'London, UK', price: 800, date: '2026-05-13' },
  ];

  return (
    <div className="dashboard-container" style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem', padding: '2rem' }}>
      {/* Sidebar */}
      <aside className="glass" style={{ padding: '2rem', height: 'calc(100vh - 4rem)', position: 'sticky', top: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '3rem' }}>
          <div style={{ padding: '10px', borderRadius: '12px', background: 'var(--accent-gradient)' }}>
            <Shield size={24} color="white" />
          </div>
          <h2 style={{ fontSize: '1.2rem' }}>Admin Portal</h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {[
            { id: 'approvals', label: 'Room Approvals', icon: <Check size={18} /> },
            { id: 'users', label: 'User Directory', icon: <Users size={18} /> },
            { id: 'revenue', label: 'Financials', icon: <DollarSign size={18} /> },
            { id: 'health', label: 'System Health', icon: <Database size={18} /> },
          ].map(item => (
            <div 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                padding: '12px 16px', 
                borderRadius: '12px', 
                background: activeTab === item.id ? 'var(--accent-gradient)' : 'transparent',
                color: activeTab === item.id ? 'white' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {item.icon} {item.label}
            </div>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Server: Online</span>
          </div>
        </div>
      </aside>

      <main>
        {/* Stats Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass" 
              style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '20px' }}
            >
              <div style={{ padding: '12px', borderRadius: '12px', background: `${stat.color}22`, color: stat.color }}>
                {stat.icon}
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{stat.label}</p>
                <h3 style={{ fontSize: '1.5rem' }}>{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {activeTab === 'approvals' && (
          <section className="glass animate-fade-in" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h3>Pending Room Approvals</h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Showing 3 requests</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {pendingRooms.map(room => (
                <div key={room.id} style={{ display: 'grid', gridTemplateColumns: '1fr 150px 150px 120px', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid var(--glass-border)' }}>
                  <div>
                    <h4 style={{ fontSize: '1.1rem' }}>{room.title}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={14} /> {room.location}
                    </p>
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>{room.owner}</div>
                  <div style={{ fontWeight: '600' }}>${room.price}/night</div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{ background: '#10b981', border: 'none', color: 'white', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}><Check size={18} /></button>
                    <button style={{ background: '#ef4444', border: 'none', color: 'white', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}><X size={18} /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'revenue' && (
          <section className="glass animate-fade-in" style={{ padding: '2rem', height: '500px' }}>
            <h3 style={{ marginBottom: '2rem' }}>Global Platform Revenue</h3>
            <ResponsiveContainer width="100%" height="80%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="adminRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-gradient)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-gradient)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="var(--success)" fillOpacity={1} fill="url(#adminRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </section>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;

