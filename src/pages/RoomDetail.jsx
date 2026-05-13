import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Wifi, Coffee, Tv, Shield, Calendar } from 'lucide-react';

const RoomDetail = () => {
  const { id } = useParams();
  const [nights, setNights] = useState(1);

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

  const serviceFee = 50;
  const total = (room.price_per_night * nights) + serviceFee;

  return (
    <div className="room-detail" style={{ maxWidth: '1200px', margin: '0 auto' }}>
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

          <section style={{ marginTop: '3rem' }}>
            <h3>Location</h3>
            <div className="glass" style={{ height: '300px', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <p style={{ color: 'var(--text-secondary)' }}>Interactive Map Placeholder</p>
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

            <div className="input-glass" style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.7rem', display: 'block', color: 'var(--text-secondary)' }}>DATES</label>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                <span>May 15 - May 20</span>
                <Calendar size={14} />
              </div>
            </div>

            <div className="input-glass" style={{ marginBottom: '1.5rem' }}>
              <label style={{ fontSize: '0.7rem', display: 'block', color: 'var(--text-secondary)' }}>GUESTS</label>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                <span>2 guests</span>
                <Shield size={14} />
              </div>
            </div>

            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '15px' }}>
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
