import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import apiClient from '../api/client';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Les mots de passe ne correspondent pas');
    }

    setLoading(true);
    try {
      await apiClient.post('/auth/register', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password
      });
      // Inscription réussie, redirection vers login
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '450px', margin: '40px auto', padding: '30px', border: '1px solid #e9ecef', borderRadius: '12px', backgroundColor: '#fff', boxShadow: '0 10px 15px rgba(0,0,0,0.05)' }}>
      <h2 style={{ textAlign: 'center', color: '#212529', marginBottom: '25px', fontWeight: '600' }}>Créer un compte</h2>
      {error && <div style={{ backgroundColor: '#f8d7da', color: '#842029', padding: '12px', borderRadius: '6px', marginBottom: '20px', textAlign: 'center', fontSize: '0.95rem' }}>{error}</div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#495057', fontWeight: '500' }}>Prénom</label>
            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ced4da', boxSizing: 'border-box', fontSize: '1rem' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#495057', fontWeight: '500' }}>Nom</label>
            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ced4da', boxSizing: 'border-box', fontSize: '1rem' }} />
          </div>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#495057', fontWeight: '500' }}>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ced4da', boxSizing: 'border-box', fontSize: '1rem' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#495057', fontWeight: '500' }}>Mot de passe (min 8 car.)</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required minLength="8" style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ced4da', boxSizing: 'border-box', fontSize: '1rem' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#495057', fontWeight: '500' }}>Confirmer le mot de passe</label>
          <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ced4da', boxSizing: 'border-box', fontSize: '1rem' }} />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          style={{ backgroundColor: '#0d6efd', color: 'white', padding: '12px', border: 'none', borderRadius: '6px', cursor: loading ? 'not-allowed' : 'pointer', fontSize: '1rem', fontWeight: '600', marginTop: '10px', boxShadow: '0 4px 6px rgba(13,110,253,0.2)' }}
        >
          {loading ? 'Création...' : 'S\'inscrire'}
        </button>
      </form>
      <div style={{ textAlign: 'center', marginTop: '25px', fontSize: '0.95rem', color: '#6c757d' }}>
        Déjà un compte ? <Link to="/login" style={{ color: '#0d6efd', textDecoration: 'none', fontWeight: '500' }}>Se connecter</Link>
      </div>
    </div>
  );
}
