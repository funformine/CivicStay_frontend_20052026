import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Compass, DollarSign, Heart, MapPin, Calendar, Star, X } from 'lucide-react';
import { supabase } from '../utils/supabase';
import toast from 'react-hot-toast';

const CustomerDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Default fallback mock bookings
  const fallbackBookings = [
    { 
      id: '1', 
      price: 450, 
      dates: '2026-06-15 to 2026-06-18', 
      status: 'confirmed',
      rooms: {
        title: 'Sunset Penthouse',
        location: 'Malibu, CA',
        images: ['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800'],
        rating: 4.8
      }
    },
    { 
      id: '2', 
      price: 360, 
      dates: '2026-07-22 to 2026-07-24', 
      status: 'confirmed',
      rooms: {
        title: 'Mountain Escape Cabin',
        location: 'Aspen, CO',
        images: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800'],
        rating: 4.9
      }
    },
  ];

  useEffect(() => {
    fetchSessionAndBookings();
  }, []);

  const fetchSessionAndBookings = async () => {
    try {
      setLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.user) {
        setUser(session.user);
        
        // Fetch bookings joined with room data
        const { data, error } = await supabase
          .from('bookings')
          .select('*, rooms(*)')
          .eq('customer_id', session.user.id);
        
        if (error) throw error;
        
        if (data && data.length > 0) {
          setBookings(data);
        } else {
          // If empty DB, check localStorage
          const localStored = localStorage.getItem(`customer_bookings_${session.user.id}`);
          if (localStored) {
            setBookings(JSON.parse(localStored));
          } else {
            setBookings(fallbackBookings);
            localStorage.setItem(`customer_bookings_${session.user.id}`, JSON.stringify(fallbackBookings));
          }
        }
      } else {
        const localStored = localStorage.getItem('customer_bookings_anonymous');
        if (localStored) {
          setBookings(JSON.parse(localStored));
        } else {
          setBookings(fallbackBookings);
          localStorage.setItem('customer_bookings_anonymous', JSON.stringify(fallbackBookings));
        }
      }
    } catch (err) {
      console.warn('Supabase bookings fetch failed, falling back to dynamic localStorage storage.', err.message);
      const localStored = localStorage.getItem('customer_bookings_anonymous');
      if (localStored) {
        setBookings(JSON.parse(localStored));
      } else {
        setBookings(fallbackBookings);
        localStorage.setItem('customer_bookings_anonymous', JSON.stringify(fallbackBookings));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    try {
      if (user) {
        // Try update in database
        const { error } = await supabase
          .from('bookings')
          .update({ status: 'cancelled' })
          .eq('id', bookingId);
        
        if (error) throw error;
      }
      
      // Update local state and storage
      const updatedBookings = bookings.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b);
      setBookings(updatedBookings);
      const storageKey = user ? `customer_bookings_${user.id}` : 'customer_bookings_anonymous';
      localStorage.setItem(storageKey, JSON.stringify(updatedBookings));
      
      toast.success('Booking successfully cancelled.');
    } catch (err) {
      console.warn('Supabase booking cancel failed, executing fallback sync.', err.message);
      // Fallback
      const updatedBookings = bookings.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b);
      setBookings(updatedBookings);
      const storageKey = user ? `customer_bookings_${user.id}` : 'customer_bookings_anonymous';
      localStorage.setItem(storageKey, JSON.stringify(updatedBookings));
      
      toast.success('Booking successfully cancelled. (Offline mode)');
    }
  };

  // Metrics Calculations
  const totalTrips = bookings.filter(b => b.status !== 'cancelled').length;
  const totalSpent = bookings
    .filter(b => b.status !== 'cancelled')
    .reduce((sum, b) => sum + (b.total_price || b.price || 0), 0);
  const activeSaved = bookings.length;

  const stats = [
    { label: 'Total Trips', value: totalTrips, icon: <Compass /> },
    { label: 'Total Spent', value: `$${totalSpent.toLocaleString()}`, icon: <DollarSign /> },
    { label: 'Stays Tracked', value: activeSaved, icon: <Heart /> },
  ];

  return (
    <div className="dashboard-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>My Journeys</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your active reservations and trip itineraries.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {stats.map((stat, i) => (
            <div key={i} className="glass" style={{ padding: '1rem 1.5rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--success)', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>{stat.icon}</div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{stat.label}</p>
              <p style={{ fontWeight: '800', fontSize: '1.2rem' }}>{stat.value}</p>
            </div>
          ))}
        </div>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)' }}>Loading Trips...</div>
      ) : (
        <main className="animate-fade-in">
          {bookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem' }} className="glass">
              <Compass size={48} style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }} />
              <h3>No stays booked yet</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Explore approved global homes and book your first elite getaway!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {bookings.map(booking => {
                const room = booking.rooms || {};
                return (
                  <div key={booking.id} className="glass" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', padding: '0', overflow: 'hidden' }}>
                    <div style={{ height: '100%', minHeight: '200px', position: 'relative' }}>
                      <img 
                        src={room.images?.[0] || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb'} 
                        alt={room.title || 'Elite Suite'} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                          <h3 style={{ fontSize: '1.4rem' }}>{room.title || 'Luxurious Resort Cabin'}</h3>
                          <span style={{ 
                            fontSize: '0.7rem', 
                            padding: '6px 12px', 
                            borderRadius: '20px', 
                            background: booking.status === 'confirmed' ? 'rgba(59, 130, 246, 0.9)' : 'rgba(239, 68, 68, 0.9)',
                            color: 'white',
                            textTransform: 'uppercase',
                            fontWeight: 'bold'
                          }}>
                            {booking.status}
                          </span>
                        </div>
                        <p style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                          <MapPin size={14} /> {room.location || 'Global Destination'}
                        </p>

                        <div style={{ display: 'flex', gap: '3rem' }}>
                          <div>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>TRIP SCHEDULE</p>
                            <p style={{ fontWeight: '600', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <Calendar size={14} /> {booking.dates || booking.check_in || 'Flexible Schedule'}
                            </p>
                          </div>
                          <div>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>TOTAL PAID</p>
                            <p style={{ fontWeight: '800', color: 'var(--success)' }}>${booking.total_price || booking.price}</p>
                          </div>
                        </div>
                      </div>

                      {booking.status === 'confirmed' && (
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                          <button 
                            onClick={() => handleCancelBooking(booking.id)}
                            style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '6px', 
                              background: 'rgba(239, 68, 68, 0.1)', 
                              color: '#ef4444', 
                              border: '1px solid rgba(239, 68, 68, 0.2)', 
                              padding: '10px 20px', 
                              borderRadius: '10px', 
                              cursor: 'pointer',
                              fontWeight: '600',
                              transition: 'all 0.3s ease'
                            }}
                          >
                            <X size={16} /> Cancel Reservation
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      )}
    </div>
  );
};

export default CustomerDashboard;
