import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Profiles from './pages/Profiles';
import Journeys from './pages/Journeys';
import Parcels from './pages/Parcels';
import Transactions from './pages/Transactions';
import { isConfigured } from './lib/supabase';

function App() {
  if (!isConfigured) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        fontFamily: 'system-ui, sans-serif',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '500px',
          backgroundColor: '#1e293b',
          padding: '2.5rem',
          borderRadius: '12px',
          border: '1px solid #334155',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#f43f5e' }}>
            Supabase Configuration Missing
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            The application is missing the required Supabase environment variables (<code style={{ color: '#38bdf8' }}>VITE_SUPABASE_URL</code> and <code style={{ color: '#38bdf8' }}>VITE_SUPABASE_ANON_KEY</code>).
          </p>
          <div style={{
            textAlign: 'left',
            backgroundColor: '#0f172a',
            padding: '1rem',
            borderRadius: '6px',
            fontSize: '0.85rem',
            fontFamily: 'monospace',
            color: '#cbd5e1',
            border: '1px solid #1e293b'
          }}>
            1. Go to Cloudflare Pages Dashboard<br />
            2. Settings &gt; Variables and secrets<br />
            3. Add VITE_SUPABASE_URL &amp; VITE_SUPABASE_ANON_KEY<br />
            4. Redeploy the project
          </div>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/journeys" element={<Journeys />} />
          <Route path="/parcels" element={<Parcels />} />
          <Route path="/transactions" element={<Transactions />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
