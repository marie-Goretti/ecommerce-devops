import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await apiClient.get('/cart', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCartItems(res.data);
    } catch (err) {
      setError('Erreur lors du chargement du panier.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (id, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      const token = localStorage.getItem('token');
      await apiClient.put(`/cart/${id}`, { quantity: newQuantity }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchCart();
    } catch (err) {
      alert('Erreur lors de la mise à jour de la quantité');
    }
  };

  const removeItem = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await apiClient.delete(`/cart/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchCart();
    } catch (err) {
      alert('Erreur lors de la suppression de l\'article');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Chargement...</div>;
  if (error) return <div style={{ textAlign: 'center', padding: '50px', color: '#dc3545' }}>{error}</div>;

  const total = cartItems.reduce((sum, item) => sum + (parseFloat(item.Product.price) * item.quantity), 0);

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '20px' }}>
      <h1 style={{ marginBottom: '30px', color: '#212529' }}>Mon Panier</h1>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#f8f9fa', borderRadius: '12px' }}>
          <h3 style={{ color: '#6c757d', marginBottom: '20px' }}>Votre panier est vide</h3>
          <Link to="/" style={{ textDecoration: 'none', backgroundColor: '#0d6efd', color: 'white', padding: '10px 20px', borderRadius: '6px' }}>
            Découvrir nos produits
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ flex: '2', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', padding: '15px', border: '1px solid #e9ecef', borderRadius: '12px', backgroundColor: '#fff', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <img 
                  src={item.Product.imageUrl || 'https://via.placeholder.com/100'} 
                  alt={item.Product.name} 
                  style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px', backgroundColor: '#f8f9fa' }}
                />
                <div style={{ flex: '1', minWidth: '150px' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>
                    <Link to={`/products/${item.Product.id}`} style={{ textDecoration: 'none', color: '#212529' }}>
                      {item.Product.name}
                    </Link>
                  </h4>
                  <p style={{ margin: '0', color: '#6c757d', fontSize: '0.9rem' }}>{item.Product.category}</p>
                  <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', color: '#2b8a3e' }}>{parseFloat(item.Product.price).toFixed(2)} €</p>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid #ced4da', backgroundColor: '#f8f9fa', cursor: 'pointer' }}>-</button>
                  <span style={{ width: '30px', textAlign: 'center', fontWeight: '500' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid #ced4da', backgroundColor: '#f8f9fa', cursor: 'pointer' }}>+</button>
                </div>

                <div style={{ fontWeight: 'bold', fontSize: '1.1rem', width: '100px', textAlign: 'right' }}>
                  {(parseFloat(item.Product.price) * item.quantity).toFixed(2)} €
                </div>

                <button 
                  onClick={() => removeItem(item.id)}
                  style={{ background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer', padding: '5px', fontSize: '1.2rem' }}
                  title="Supprimer l'article"
                >
                  ✖
                </button>
              </div>
            ))}
          </div>

          <div style={{ flex: '1', minWidth: '250px', padding: '20px', border: '1px solid #e9ecef', borderRadius: '12px', backgroundColor: '#f8f9fa', position: 'sticky', top: '20px' }}>
            <h3 style={{ margin: '0 0 20px 0', borderBottom: '1px solid #dee2e6', paddingBottom: '10px' }}>Résumé</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <span style={{ color: '#495057' }}>Articles ({cartItems.length})</span>
              <span style={{ fontWeight: '500' }}>{total.toFixed(2)} €</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ color: '#495057' }}>Livraison</span>
              <span style={{ color: '#198754', fontWeight: '500' }}>Gratuite</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #dee2e6', paddingTop: '15px', marginBottom: '25px' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Total</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2b8a3e' }}>{total.toFixed(2)} €</span>
            </div>
            <button 
              style={{ 
                width: '100%', 
                padding: '15px', 
                backgroundColor: '#212529', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                fontSize: '1.1rem', 
                fontWeight: '600', 
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={e => e.target.style.backgroundColor = '#343a40'}
              onMouseLeave={e => e.target.style.backgroundColor = '#212529'}
              onClick={() => alert('Validation de la commande non implémentée.')}
            >
              Commander
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
