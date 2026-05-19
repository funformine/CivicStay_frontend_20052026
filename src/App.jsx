import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { supabase } from './utils/supabase';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import RoomDetail from './pages/RoomDetail';
import OwnerDashboard from './pages/OwnerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import Auth from './pages/Auth';
import HowItWorks from './pages/HowItWorks';
import Contact from './pages/Contact';
import Terms from './pages/Terms';
import Safety from './pages/Safety';
import Cancellation from './pages/Cancellation';
import StaticPage from './pages/StaticPage';
import Footer from './components/Footer';
import { Toaster } from 'react-hot-toast';

function App() {
  const [role, setRole] = useState('common');

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const { data } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single();
        if (data) setRole(data.role);
      } else {
        setRole('common');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <Router>
      <div className={`app-container theme-${role}`}>
        <Toaster position="top-right" />

        <div className="bg-glow"></div>
        <div className="bg-glow-alt"></div>
        <Navbar />
        <main style={{ minHeight: '80vh', padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<Home role={role} />} />
            <Route path="/room/:id" element={<RoomDetail />} />
            <Route path="/owner-dashboard/*" element={<OwnerDashboard />} />
            <Route path="/admin-dashboard/*" element={<AdminDashboard />} />
            <Route path="/my-trips" element={<CustomerDashboard />} />
            <Route path="/auth" element={<Auth setGlobalRole={setRole} />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/cancellation" element={<Cancellation />} />
            <Route path="/:slug" element={<StaticPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
