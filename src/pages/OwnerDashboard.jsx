import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Plus, DollarSign, BookOpen, TrendingUp, Home, Settings, MessageSquare, Star, MapPin, X } from 'lucide-react';
import { supabase } from '../utils/supabase';
import toast from 'react-hot-toast';

const OwnerDashboard = () => {
  const [activeView, setActiveView] = useState('overview');
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [user, setUser] = useState(null);

  // New Listing Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    imageUrl: '',
    amenities: 'WiFi, AC, Pool, Kitchen'
  });

  const chartData = [
    { name: 'Jan', earnings: 4000 },
    { name: 'Feb', earnings: 3000 },
    { name: 'Mar', earnings: 5000 },
    { name: 'Apr', earnings: 4500 },
    { name: 'May', earnings: 6000 },
  ];

  // Default fallback mock listings
  const fallbackListings = [
    { id: '1', title: 'Mountain Escape', status: 'Active', bookings: 12, rating: 4.8, price_per_night: 180, location: 'Aspen, CO', amenities: ['WiFi', 'Kitchen'] },
    { id: '2', title: 'Urban Studio', status: 'Active', bookings: 24, rating: 4.9, price_per_night: 120, location: 'New York, NY', amenities: ['WiFi', 'AC'] },
    { id: '3', title: 'Beachfront Condo', status: 'Pending Approval', bookings: 0, rating: 0, price_per_night: 250, location: 'Malibu, CA', amenities: ['Pool', 'WiFi'] },
  ];

  useEffect(() => {
    fetchSessionAndListings();
  }, []);

  const fetchSessionAndListings = async () => {
    try {
      setLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(session.user);
        
        // Fetch listings belonging to current owner
        const { data, error } = await supabase
          .from('rooms')
          .select('*')
          .eq('owner_id', session.user.id);
        
        if (error) throw error;
        
        if (data && data.length > 0) {
          setListings(data);
        } else {
          // If empty DB, initialize with fallback mock data
          const localStored = localStorage.getItem(`owner_listings_${session.user.id}`);
          if (localStored) {
            setListings(JSON.parse(localStored));
          } else {
            setListings(fallbackListings);
            localStorage.setItem(`owner_listings_${session.user.id}`, JSON.stringify(fallbackListings));
          }
        }
      } else {
        setListings(fallbackListings);
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to dynamic localStorage storage.', err.message);
      // Fallback to local storage
      const localStored = localStorage.getItem('owner_listings_anonymous');
      if (localStored) {
        setListings(JSON.parse(localStored));
      } else {
        setListings(fallbackListings);
        localStorage.setItem('owner_listings_anonymous', JSON.stringify(fallbackListings));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddListing = async (e) => {
    e.preventDefault();
    const newRoom = {
      id: String(Date.now()),
      title: formData.title,
      description: formData.description,
      price_per_night: parseFloat(formData.price),
      location: formData.location,
      images: [formData.imageUrl || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800'],
      amenities: formData.amenities.split(',').map(item => item.trim()),
      status: 'Pending Approval',
      bookings: 0,
      rating: 0
    };

    try {
      if (user) {
        // Try inserting into Supabase
        const { error } = await supabase
          .from('rooms')
          .insert([{
            title: formData.title,
            description: formData.description,
            price_per_night: parseFloat(formData.price),
            location: formData.location,
            images: [formData.imageUrl || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800'],
            amenities: formData.amenities.split(',').map(item => item.trim()),
            status: 'pending',
            owner_id: user.id
          }]);
        
        if (error) throw error;
      }
      
      // Update local state and storage
      const updatedListings = [newRoom, ...listings];
      setListings(updatedListings);
      const storageKey = user ? `owner_listings_${user.id}` : 'owner_listings_anonymous';
      localStorage.setItem(storageKey, JSON.stringify(updatedListings));

      toast.success('Listing created successfully! Pending admin approval.');
      setShowAddModal(false);
      setFormData({
        title: '',
        description: '',
        price: '',
        location: '',
        imageUrl: '',
        amenities: 'WiFi, AC, Pool, Kitchen'
      });
    } catch (err) {
      console.warn('Supabase insert failed, using fallback localStorage updates.', err.message);
      // Fallback
      const updatedListings = [newRoom, ...listings];
      setListings(updatedListings);
      const storageKey = user ? `owner_listings_${user.id}` : 'owner_listings_anonymous';
      localStorage.setItem(storageKey, JSON.stringify(updatedListings));
      
      toast.success('Listing created successfully! (Offline mode activated)');
      setShowAddModal(false);
    }
  };

  return (
    <div className="dashboard-container" style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem', padding: '2rem' }}>
      {/* Sidebar */}
      <aside className="glass" style={{ padding: '2rem', height: 'calc(100vh - 4rem)', position: 'sticky', top: '2rem', display: 'flex', flexDirection: 'column' }}>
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
            <p style={{ color: 'var(--text-secondary)' }}>You have {listings.filter(l => l.status === 'Active' || l.status === 'approved').length} active listings online.</p>
          </div>
          <button className="btn-primary" onClick={() => setShowAddModal(true)}>
            <Plus size={18} /> New Listing
          </button>
        </header>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)' }}>Loading Dashboard...</div>
        ) : (
          <>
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
                    <AreaChart data={chartData}>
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
                {listings.map(prop => (
                  <div key={prop.id} className="glass" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ height: '160px', position: 'relative' }}>
                      <img 
                        src={prop.images?.[0] || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb'} 
                        alt={prop.title} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <span style={{ 
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        fontSize: '0.7rem', 
                        padding: '4px 10px', 
                        borderRadius: '20px', 
                        background: prop.status === 'Active' || prop.status === 'approved' ? 'rgba(16, 185, 129, 0.9)' : 'rgba(239, 68, 68, 0.9)',
                        color: 'white',
                        fontWeight: '600'
                      }}>
                        {prop.status === 'approved' || prop.status === 'Active' ? 'Active' : 'Pending Approval'}
                      </span>
                    </div>
                    <div style={{ padding: '1.5rem' }}>
                      <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{prop.title}</h3>
                      <p style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                        <MapPin size={14} /> {prop.location}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        <span style={{ fontWeight: '800', color: 'white' }}>${prop.price_per_night || prop.price}/night</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={14} color="#fbbf24" fill="#fbbf24" /> {prop.rating || 'New'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* Add Listing Modal Form */}
      <AnimatePresence>
        {showAddModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100, backdropFilter: 'blur(8px)' }}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass" 
              style={{ width: '100%', maxWidth: '550px', padding: '2.5rem', position: 'relative' }}
            >
              <button 
                onClick={() => setShowAddModal(false)}
                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>

              <h2 style={{ marginBottom: '1.5rem', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>List New Property</h2>

              <form onSubmit={handleAddListing} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div className="input-group">
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Property Title</label>
                  <input 
                    type="text" 
                    className="input-glass" 
                    placeholder="e.g. Modern Oceanside Villa" 
                    required 
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div className="input-group">
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Location</label>
                  <input 
                    type="text" 
                    className="input-glass" 
                    placeholder="e.g. Miami, FL" 
                    required 
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="input-group">
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Price per Night ($)</label>
                    <input 
                      type="number" 
                      className="input-glass" 
                      placeholder="e.g. 200" 
                      required 
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                  </div>
                  <div className="input-group">
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Amenities (Comma separated)</label>
                    <input 
                      type="text" 
                      className="input-glass" 
                      placeholder="WiFi, AC, Pool, Gym" 
                      value={formData.amenities}
                      onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                    />
                  </div>
                </div>
                <div className="input-group">
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Image URL</label>
                  <input 
                    type="url" 
                    className="input-glass" 
                    placeholder="e.g. https://images.unsplash.com/photo-..." 
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  />
                </div>
                <div className="input-group">
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Property Description</label>
                  <textarea 
                    className="input-glass" 
                    rows="3" 
                    placeholder="Describe your perfect stay..." 
                    required
                    style={{ resize: 'none', fontFamily: 'inherit' }}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', marginTop: '0.5rem' }}>
                  Submit Listing for Review
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OwnerDashboard;
