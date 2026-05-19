import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Shield, Briefcase } from 'lucide-react';
import { supabase } from '../utils/supabase';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Auth = ({ setGlobalRole }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('customer');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Dynamic theme preview on role selection during signup
    if (!isLogin) {
      if (setGlobalRole) {
        setGlobalRole(role);
      }
    } else {
      if (setGlobalRole) {
        setGlobalRole('common');
      }
    }

    return () => {
      // Reset back to common when leaving the auth page
      if (setGlobalRole) {
        setGlobalRole('common');
      }
    };
  }, [role, isLogin, setGlobalRole]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });
        if (error) throw error;
        toast.success('Successfully logged in!');
        navigate('/');
      } else {
        const { error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              full_name: formData.fullName,
              role: role
            }
          }
        });
        if (error) throw error;
        toast.success('Registration successful! Please check your email.');
        setIsLogin(true);
      }
    } catch (error) {
      console.error('Authentication Error Details:', error);
      toast.error(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }

  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass"
        style={{ width: '100%', maxWidth: '450px', padding: '3rem' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            {isLogin ? "Enter your credentials to continue" : "Join our community of travelers and owners"}
          </p>
        </div>

        {!isLogin && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '2rem' }}>
            <button 
              onClick={() => setRole('customer')}
              style={{ 
                padding: '12px 5px', borderRadius: '12px', border: '1px solid var(--glass-border)',
                background: role === 'customer' ? '#3b82f6' : 'rgba(255,255,255,0.05)',
                color: 'white', cursor: 'pointer', fontSize: '0.7rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px',
                transition: 'all 0.3s ease',
                boxShadow: role === 'customer' ? '0 0 20px rgba(59, 130, 246, 0.4)' : 'none'
              }}
            >
              <User size={18} /> Customer
            </button>
            <button 
              onClick={() => setRole('owner')}
              style={{ 
                padding: '12px 5px', borderRadius: '12px', border: '1px solid var(--glass-border)',
                background: role === 'owner' ? '#10b981' : 'rgba(255,255,255,0.05)',
                color: 'white', cursor: 'pointer', fontSize: '0.7rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px',
                transition: 'all 0.3s ease',
                boxShadow: role === 'owner' ? '0 0 20px rgba(16, 185, 129, 0.4)' : 'none'
              }}
            >
              <Briefcase size={18} /> Owner
            </button>
            <button 
              onClick={() => setRole('admin')}
              style={{ 
                padding: '12px 5px', borderRadius: '12px', border: '1px solid var(--glass-border)',
                background: role === 'admin' ? '#ef4444' : 'rgba(255,255,255,0.05)',
                color: 'white', cursor: 'pointer', fontSize: '0.7rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px',
                transition: 'all 0.3s ease',
                boxShadow: role === 'admin' ? '0 0 20px rgba(239, 68, 68, 0.4)' : 'none'
              }}
            >
              <Shield size={18} /> Admin
            </button>

          </div>
        )}

        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {!isLogin && (
            <div className="input-group">
              <div className="input-glass" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px',
                border: role === 'owner' ? '1px solid #06b6d444' : role === 'admin' ? '1px solid #7c3aed44' : '1px solid var(--glass-border)'
              }}>
                <User size={18} color="var(--text-secondary)" />
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} 
                />
              </div>
            </div>
          )}


          <div className="input-group">
            <div className="input-glass" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Mail size={18} color="var(--text-secondary)" />
              <input 
                type="email" 
                placeholder="Email Address" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} 
              />
            </div>
          </div>

          <div className="input-group">
            <div className="input-glass" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Lock size={18} color="var(--text-secondary)" />
              <input 
                type="password" 
                placeholder="Password" 
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                style={{ background: 'none', border: 'none', color: 'white', width: '100%', outline: 'none' }} 
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="btn-primary" 
            style={{ width: '100%', justifyContent: 'center', padding: '15px', marginTop: '1rem', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Register')}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span 
            onClick={() => setIsLogin(!isLogin)} 
            style={{ color: '#3b82f6', cursor: 'pointer', fontWeight: '600' }}
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default Auth;

