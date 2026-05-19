import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Wifi, Coffee, Tv, Shield, Calendar, Users } from 'lucide-react';
import { supabase } from '../utils/supabase';
import toast from 'react-hot-toast';

const RoomDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [checkIn, setCheckIn] = useState('2026-06-15');
  const [checkOut, setCheckOut] = useState('2026-06-20');
  const [guests, setGuests] = useState(2);
  const [user, setUser] = useState(null);

  // Mock data
  const room = {
    title: 'Ocean View Luxury Suite',
    description: 'Experience unparalleled luxury in this stunning oceanfront suite. Featuring floor-to-ceiling windows, a private balcony, and state-of-the-art amenities, this is the perfect getaway for those seeking comfort and style.',
    price_per_night: 250,
    location: 'Malibu, CA',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'
    ],
    amenities: ['High-speed WiFi', 'Premium Coffee', 'Smart TV', '24/7 Security', 'Mini Bar', 'Ocean View Balcony']
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
      }
    });
  }, []);

  // Calculate nights
  const date1 = new Date(checkIn);
  const date2 = new Date(checkOut);
  const diffTime = date2 - date1;
  const nights = diffTime > 0 ? Math.ceil(diffTime / (1000 * 60 * 60 * 24)) : 1;

  const serviceFee = 50;
  const total = (room.price_per_night * nights) + serviceFee;

  const handleReserve = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session?.user) {
        toast.error('Please sign in or register to book a stay!');
        navigate('/auth');
        return;
      }

      // Create new booking record
      const newBooking = {
        id: String(Date.now()),
        price: total,
        dates: `${checkIn} to ${checkOut}`,
        status: 'confirmed',
        rooms: {
          title: room.title,
          location: room.location,
          images: room.images,
          rating: 4.9
        }
      };

      try {
        // Try inserting into database bookings
        const { error } = await supabase
          .from('bookings')
          .insert([{
            room_id: id || '1',
            customer_id: session.user.id,
            check_in: checkIn,
            check_out: checkOut,
            total_price: total,
            status: 'confirmed'
          }]);
        
        if (error) throw error;
      } catch (dbErr) {
        console.warn('Database write failed, writing locally to storage key fallback.', dbErr.message);
      }

      // Cache locally for instant UI update
      const storageKey = `customer_bookings_${session.user.id}`;
      const localStored = localStorage.getItem(storageKey);
      const parsedBookings = localStored ? JSON.parse(localStored) : [];
      localStorage.setItem(storageKey, JSON.stringify([newBooking, ...parsedBookings]));

      toast.success('Reservation confirmed! Redirecting to your journeys.');
      navigate('/my-trips');
    } catch (err) {
      toast.error('Booking failed. Please try again.');
    }
  };

  return (
    <div className="room-detail" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      {/* Image Gallery */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', height: '500px', marginBottom: '2rem' }}>
        <motion.img 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          src={room.images[0]} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '24px' }} 
        />
        <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '1rem' }}>
          <motion.img 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            src={room.images[1]} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '24px' }} 
          />
          <motion.img 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            src={room.images[2]} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '24px' }} 
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{room.title}</h1>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            <MapPin size={18} /> {room.location} • <Star size={18} fill="#FFD700" color="#FFD700" /> 4.9 (124 reviews)
          </p>

          <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: '2rem 0' }} />

          <section>
            <h3>About this space</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', lineHeight: '1.8' }}>
              {room.description}
            </p>
          </section>

          <section style={{ marginTop: '2rem' }}>
            <h3>What this place offers</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
              {room.amenities.map(amenity => (
                <div key={amenity} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}>
                  <Shield size={18} /> {amenity}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Booking Card */}
        <aside style={{ position: 'sticky', top: '7rem', height: 'fit-content' }}>
          <div className="glass" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>${room.price_per_night} <span style={{ fontSize: '0.9rem', fontWeight: '400' }}>/ night</span></p>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>★ 4.9</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '1rem' }}>
              <div className="input-glass" style={{ padding: '8px 12px' }}>
                <label style={{ fontSize: '0.6rem', display: 'block', color: 'var(--text-secondary)' }}>CHECK-IN</label>
                <input 
                  type="date" 
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  style={{ background: 'none', border: 'none', color: 'white', outline: 'none', width: '100%', fontSize: '0.8rem', marginTop: '4px' }}
                />
              </div>
              <div className="input-glass" style={{ padding: '8px 12px' }}>
                <label style={{ fontSize: '0.6rem', display: 'block', color: 'var(--text-secondary)' }}>CHECK-OUT</label>
                <input 
                  type="date" 
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  style={{ background: 'none', border: 'none', color: 'white', outline: 'none', width: '100%', fontSize: '0.8rem', marginTop: '4px' }}
                />
              </div>
            </div>

            <div className="input-glass" style={{ marginBottom: '1.5rem', padding: '8px 12px' }}>
              <label style={{ fontSize: '0.6rem', display: 'block', color: 'var(--text-secondary)' }}>GUESTS</label>
              <select 
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                style={{ background: 'none', border: 'none', color: 'white', outline: 'none', width: '100%', fontSize: '0.85rem', marginTop: '4px', cursor: 'pointer' }}
              >
                <option value="1" style={{ background: 'var(--bg-secondary)', color: 'white' }}>1 guest</option>
                <option value="2" style={{ background: 'var(--bg-secondary)', color: 'white' }}>2 guests</option>
                <option value="3" style={{ background: 'var(--bg-secondary)', color: 'white' }}>3 guests</option>
                <option value="4" style={{ background: 'var(--bg-secondary)', color: 'white' }}>4 guests</option>
              </select>
            </div>

            <button onClick={handleReserve} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '15px' }}>
              Reserve Now
            </button>

            <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '1rem' }}>You won't be charged yet</p>

            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>${room.price_per_night} x {nights} nights</span>
                <span>${room.price_per_night * nights}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Service fee</span>
                <span>${serviceFee}</span>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '800', fontSize: '1.1rem' }}>
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default RoomDetail;
