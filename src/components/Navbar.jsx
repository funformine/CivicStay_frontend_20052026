import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';
import { supabase } from '../utils/supabase';
import Logo from './Logo';
import toast from 'react-hot-toast';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
      else setProfile(null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (!error) setProfile(data);
  };

  const handleLogout = async () => {
    try {
      console.log('Initiating logout...');
      setShowDropdown(false);
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
      toast.error('Logout failed: ' + error.message);
    }
  };


  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        margin: '1rem 2rem',
        position: 'sticky',
        top: '1rem',
        zIndex: 1000
      }}
    >
      <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <Logo />
      </Link>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/" className="nav-link" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Home</Link>
        {profile?.role === 'customer' && (
          <Link to="/my-trips" className="nav-link" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>My Trips</Link>
        )}
        
        <div style={{ position: 'relative' }}>
          {!user ? (
            <Link to="/auth">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                <User size={18} />
                Login
              </motion.button>
            </Link>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <motion.div 
                onClick={() => setShowDropdown(!showDropdown)}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  cursor: 'pointer',
                  padding: '5px 12px',
                  borderRadius: '100px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--glass-border)'
                }}
              >
                <div style={{ 
                  width: '32px', 
                  height: '32px', 
                  borderRadius: '50%', 
                  background: 'var(--accent-gradient)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: 'bold'
                }}>
                  {profile?.full_name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>
                  {profile?.full_name?.split(' ')[0] || 'User'}
                </span>
                <ChevronDown size={16} />
              </motion.div>

              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onClick={(e) => e.stopPropagation()} // STOP BUBBLING TO PARENT
                    className="glass"
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      marginTop: '0.5rem',
                      width: '200px',
                      padding: '0.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.2rem'
                    }}
                  >

                    <Link 
                      to={profile?.role === 'admin' ? '/admin-dashboard' : profile?.role === 'owner' ? '/owner-dashboard' : '/my-trips'} 
                      onClick={() => setShowDropdown(false)}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '10px', 
                        padding: '10px', 
                        textDecoration: 'none',
                        color: 'white',
                        fontSize: '0.9rem',
                        borderRadius: '8px'
                      }}
                      className="dropdown-item"
                    >
                      <LayoutDashboard size={16} /> Dashboard
                    </Link>
                    <button 
                      onClick={handleLogout}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '10px', 
                        padding: '10px', 
                        background: 'none',
                        border: 'none',
                        color: '#ff4444',
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        textAlign: 'left',
                        width: '100%',
                        borderRadius: '8px'
                      }}
                      className="dropdown-item"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

