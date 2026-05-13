import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RoomCard = ({ room, index }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="glass-card"
      style={{ 
        borderRadius: '20px', 
        overflow: 'hidden', 
        cursor: 'pointer',
        position: 'relative'
      }}
      onClick={() => navigate(`/room/${room.id}`)}
    >
      <div style={{ height: '200px', overflow: 'hidden' }}>
        <img 
          src={room.images[0]} 
          alt={room.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
          <h3 style={{ fontSize: '1.2rem' }}>{room.title}</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FFD700' }}>
            <Star size={14} fill="#FFD700" />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>4.8</span>
          </div>
        </div>
        <p style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          <MapPin size={14} /> {room.location}
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '1.1rem', fontWeight: '800' }}>
            ${room.price_per_night} <span style={{ fontSize: '0.8rem', fontWeight: '400', color: 'var(--text-secondary)' }}>/ night</span>
          </p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {room.amenities.slice(0, 2).map(amenity => (
              <span key={amenity} style={{ fontSize: '0.7rem', padding: '4px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.1)' }}>
                {amenity}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RoomCard;
