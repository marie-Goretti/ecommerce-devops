import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: '#f8f9fa',
      borderBottom: '1px solid #e9ecef',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    }}>
      <div style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#212529' }}>🛒 E-Shop</Link>
      </div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#495057', fontWeight: '500' }}>Produits</Link>
        {user ? (
          <>
            <Link to="/cart" style={{ textDecoration: 'none', color: '#495057', fontWeight: '500' }}>Panier</Link>
            <span style={{ color: '#6c757d', marginLeft: '10px', borderLeft: '1px solid #dee2e6', paddingLeft: '10px' }}>
              👤 {user.firstName}
            </span>
            <button 
              onClick={handleLogout}
              style={{
                background: '#fff',
                border: '1px solid #dc3545',
                color: '#dc3545',
                padding: '0.35rem 0.75rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => {
                e.target.style.background = '#dc3545';
                e.target.style.color = '#fff';
              }}
              onMouseLeave={e => {
                e.target.style.background = '#fff';
                e.target.style.color = '#dc3545';
              }}
            >
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ textDecoration: 'none', color: '#495057', fontWeight: '500' }}>Connexion</Link>
            <Link to="/register" style={{
              textDecoration: 'none',
              backgroundColor: '#0d6efd',
              color: 'white',
              padding: '0.4rem 1rem',
              borderRadius: '6px',
              fontWeight: '500',
              boxShadow: '0 2px 4px rgba(13,110,253,0.2)'
            }}>Inscription</Link>
          </>
        )}
      </div>
    </nav>
  );
}
