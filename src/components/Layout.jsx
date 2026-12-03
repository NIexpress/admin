import { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { supabase } from '../lib/supabase';
import { Moon, Sun } from 'lucide-react';

export default function Layout() {
  // undefined = still checking, false = not an admin, true = admin session
  const [isAuthenticated, setIsAuthenticated] = useState(undefined);

  useEffect(() => {
    const check = (session) =>
      setIsAuthenticated(session?.user?.app_metadata?.role === 'admin');
    supabase.auth.getSession().then(({ data }) => check(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => check(session));
    return () => sub.subscription.unsubscribe();
  }, []);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  if (isAuthenticated === undefined) {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content" style={{ position: 'relative' }}>
        <button 
          onClick={toggleTheme}
          className="btn btn-outline"
          style={{ 
            position: 'absolute', 
            top: '1.5rem', 
            right: '2rem', 
            zIndex: 100,
            padding: '0.5rem',
            borderRadius: '50%'
          }}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <Outlet />
      </main>
    </div>
  );
}
