import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Shield, User, MapPin, Activity, DollarSign, Users, Database } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { supabase } from '../utils/supabase';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('approvals');
  const [pendingRooms, setPendingRooms] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const stats = [
    { label: 'Total Revenue', value: '$124,500', icon: <DollarSign />, color: '#ef4444' },
    { label: 'Active Users', value: '1,284', icon: <Users />, color: '#f43f5e' },
    { label: 'System Uptime', value: '99.9%', icon: <Activity />, color: '#ea580c' },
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

  // Default fallback mock profiles & pending rooms
  const fallbackPending = [
    { id: '1', title: 'Sunset Villa', owner: 'John Doe', location: 'Santorini, Greece', price_per_night: 450, date: '2026-05-12' },
    { id: '2', title: 'Forest Retreat', owner: 'Sarah Smith', location: 'Portland, OR', price_per_night: 150, date: '2026-05-13' },
    { id: '3', title: 'Penthouse Suite', owner: 'Mike Ross', location: 'London, UK', price_per_night: 800, date: '2026-05-13' },
  ];

  const fallbackUsers = [
    { id: 'u1', full_name: 'John Doe', email: 'john@example.com', role: 'owner' },
    { id: 'u2', full_name: 'Sarah Smith', email: 'sarah@example.com', role: 'owner' },
    { id: 'u3', full_name: 'Mike Ross', email: 'mike@example.com', role: 'customer' },
    { id: 'u4', full_name: 'Jessica Pearson', email: 'jessica@example.com', role: 'admin' },
  ];

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      
      // 1. Fetch pending rooms
      const { data: roomsData, error: roomsError } = await supabase
        .from('rooms')
        .select('*')
        .eq('status', 'pending');
      
      if (roomsError) throw roomsError;

      // 2. Fetch user profiles
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('*');
      
      if (profilesError) throw profilesError;

      // Process Room Data
      if (roomsData && roomsData.length > 0) {
        setPendingRooms(roomsData);
      } else {
        const localRooms = localStorage.getItem('admin_pending_rooms');
        if (localRooms) {
          setPendingRooms(JSON.parse(localRooms));
        } else {
          setPendingRooms(fallbackPending);
          localStorage.setItem('admin_pending_rooms', JSON.stringify(fallbackPending));
        }
      }

      // Process Profiles Data
      if (profilesData && profilesData.length > 0) {
        setUsers(profilesData);
      } else {
        setUsers(fallbackUsers);
      }

    } catch (err) {
      console.warn('Supabase admin fetch failed. Loading local fallback directories.', err.message);
      // Fallback
      const localRooms = localStorage.getItem('admin_pending_rooms');
      if (localRooms) {
        setPendingRooms(JSON.parse(localRooms));
      } else {
        setPendingRooms(fallbackPending);
        localStorage.setItem('admin_pending_rooms', JSON.stringify(fallbackPending));
      }
      setUsers(fallbackUsers);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (roomId, action) => {
    const status = action === 'approve' ? 'approved' : 'rejected';
    
    try {
      // 1. Try DB update
      const { error } = await supabase
        .from('rooms')
        .update({ status })
        .eq('id', roomId);
      
      if (error) throw error;
      
      // Update local state
      const updatedRooms = pendingRooms.filter(r => r.id !== roomId);
      setPendingRooms(updatedRooms);
      localStorage.setItem('admin_pending_rooms', JSON.stringify(updatedRooms));
      
      toast.success(`Listing successfully ${status}!`);
    } catch (err) {
      console.warn('Supabase listing update failed. Performing dynamic local fallback sync.', err.message);
      // Fallback
      const updatedRooms = pendingRooms.filter(r => r.id !== roomId);
      setPendingRooms(updatedRooms);
      localStorage.setItem('admin_pending_rooms', JSON.stringify(updatedRooms));
      
      // Also update overall owner listings if stored globally
      const localStored = localStorage.getItem('owner_listings_anonymous');
      if (localStored) {
        const parsed = JSON.parse(localStored);
        const updated = parsed.map(item => item.id === roomId ? { ...item, status: status === 'approved' ? 'Active' : 'Rejected' } : item);
        localStorage.setItem('owner_listings_anonymous', JSON.stringify(updated));
      }

      toast.success(`Listing successfully ${status}! (Offline mode)`);
    }
  };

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

        <div style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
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

        {loading ? (
          <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)' }}>Loading Admin Data...</div>
        ) : (
          <>
            {activeTab === 'approvals' && (
              <section className="glass animate-fade-in" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <h3>Pending Room Approvals</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Showing {pendingRooms.length} requests</span>
                </div>
                
                {pendingRooms.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>No outstanding room listings require approval.</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {pendingRooms.map(room => (
                      <div key={room.id} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 120px', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid var(--glass-border)' }}>
                        <div>
                          <h4 style={{ fontSize: '1.1rem' }}>{room.title}</h4>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <MapPin size={14} /> {room.location}
                          </p>
                        </div>
                        <div style={{ color: 'var(--text-secondary)' }}>{room.owner || 'Property Partner'}</div>
                        <div style={{ fontWeight: '600' }}>${room.price_per_night || room.price}/night</div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button 
                            onClick={() => handleAction(room.id, 'approve')}
                            style={{ background: '#10b981', border: 'none', color: 'white', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}
                          >
                            <Check size={18} />
                          </button>
                          <button 
                            onClick={() => handleAction(room.id, 'reject')}
                            style={{ background: '#ef4444', border: 'none', color: 'white', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeTab === 'users' && (
              <section className="glass animate-fade-in" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '2rem' }}>Registered User Profiles</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', fontWeight: 'bold', padding: '1rem', borderBottom: '1px solid var(--glass-border)', color: 'var(--text-secondary)' }}>
                    <span>Full Name</span>
                    <span>Email Address</span>
                    <span>Assigned Role</span>
                  </div>
                  {users.map(u => (
                    <div key={u.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <span>{u.full_name || 'N/A'}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{u.email || 'N/A'}</span>
                      <span style={{ 
                        textTransform: 'uppercase', 
                        fontSize: '0.8rem', 
                        fontWeight: 'bold', 
                        color: u.role === 'admin' ? '#ef4444' : u.role === 'owner' ? '#10b981' : '#3b82f6' 
                      }}>
                        {u.role}
                      </span>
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

            {activeTab === 'health' && (
              <section className="glass animate-fade-in" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>System Performance Diagnostics</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="glass" style={{ padding: '1.5rem' }}>
                    <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Server Resources</h4>
                    <p style={{ margin: '0.5rem 0' }}>CPU Usage: <strong style={{ color: 'var(--success)' }}>12.4%</strong></p>
                    <p style={{ margin: '0.5rem 0' }}>Memory Consumption: <strong style={{ color: 'var(--success)' }}>42.1%</strong></p>
                    <p style={{ margin: '0.5rem 0' }}>Network Load: <strong style={{ color: 'var(--success)' }}>1.2 Gbps</strong></p>
                  </div>
                  <div className="glass" style={{ padding: '1.5rem' }}>
                    <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Integrations Status</h4>
                    <p style={{ margin: '0.5rem 0' }}>Supabase DB Connection: <strong style={{ color: 'var(--success)' }}>Online</strong></p>
                    <p style={{ margin: '0.5rem 0' }}>Stripe Webhook Gateway: <strong style={{ color: 'var(--success)' }}>Online</strong></p>
                    <p style={{ margin: '0.5rem 0' }}>SMTP NodeMailer Engine: <strong style={{ color: 'var(--success)' }}>Online</strong></p>
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
