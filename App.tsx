import React, { useState, useEffect } from 'react';
import { AuthPage } from './components/AuthPage';
import { Dashboard } from './components/Dashboard';
import { User } from './types';
import { supabase } from './lib/supabaseClient';
import { databaseService } from './services/databaseService';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Session Check Strategy
    const checkSession = async () => {
      try {
        // Check for active Supabase session
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) throw error;

        if (session) {
          // If session exists, fetch full user profile
          const userProfile = await databaseService.getCurrentUser();
          setUser(userProfile);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.warn("Session check failed:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();

    // 2. Global Auth Listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session) {
        const userProfile = await databaseService.getCurrentUser();
        setUser(userProfile);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.warn("Sign out error:", e);
    }
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  // If no user is logged in, show the Login/Register page
  if (!user) {
    return <AuthPage onLoginSuccess={(u) => setUser(u)} />;
  }

  // If user is logged in, show the Dashboard
  return <Dashboard user={user} onLogout={handleLogout} />;
}

export default App;