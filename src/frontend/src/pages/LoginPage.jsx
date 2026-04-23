import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '30px', border: '1px solid #e9ecef', borderRadius: '12px', backgroundColor: '#fff', boxShadow: '0 10px 15px rgba(0,0,0,0.05)' }}>
      <h2 style={{ textAlign: 'center', color: '#212529', marginBottom: '25px', fontWeight: '600' }}>Connexion</h2>
      {error && <div style={{ backgroundColor: '#f8d7da', color: '#842029', padding: '12px', borderRadius: '6px', marginBottom: '20px', textAlign: 'center', fontSize: '0.95rem' }}>{error}</div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#495057', fontWeight: '500' }}>Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ced4da', boxSizing: 'border-box', fontSize: '1rem', transition: 'border-color 0.2s' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#495057', fontWeight: '500' }}>Mot de passe</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ced4da', boxSizing: 'border-box', fontSize: '1rem', transition: 'border-color 0.2s' }}
          />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            backgroundColor: '#0d6efd', 
            color: 'white', 
            padding: '12px', 
            border: 'none', 
            borderRadius: '6px', 
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '1rem',
            fontWeight: '600',
            marginTop: '10px',
            transition: 'background-color 0.2s',
            boxShadow: '0 4px 6px rgba(13,110,253,0.2)'
          }}
        >
          {loading ? 'Connexion en cours...' : 'Se connecter'}
        </button>
      </form>
      <div style={{ textAlign: 'center', marginTop: '25px', fontSize: '0.95rem', color: '#6c757d' }}>
        Pas encore de compte ? <Link to="/register" style={{ color: '#0d6efd', textDecoration: 'none', fontWeight: '500' }}>S'inscrire</Link>
      </div>
    </div>
  );
}
