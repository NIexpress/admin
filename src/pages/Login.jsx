import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Admins sign in with a Supabase Auth account whose app_metadata.role is
  // 'admin'. The database enforces this (public.is_admin()), so the check
  // below only decides what to show.
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (authError) {
      setError('Invalid email or password');
      return;
    }
    if (data.user?.app_metadata?.role !== 'admin') {
      await supabase.auth.signOut();
      setError('This account is not an admin');
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="app-container" style={{ alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)' }}>
      <div className="glass-panel" style={{ padding: '3rem', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Lock size={32} color="var(--accent-primary)" />
          </div>
        </div>
        <h2 style={{ marginBottom: '0.5rem' }}>Admin Access</h2>
        <p style={{ marginBottom: '2rem' }}>Sign in with your admin account</p>
        
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input
              type="email"
              className="input-field"
              placeholder="Admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="input-group">
            <input 
              type="password" 
              className="input-field" 
              placeholder="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p style={{ color: 'var(--accent-danger)', fontSize: '0.875rem', marginBottom: '1rem' }}>{error}</p>}
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }} disabled={busy}>
            {busy ? 'Signing in…' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
