import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await apiClient.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError('Produit introuvable ou erreur serveur.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setAddingToCart(true);
    try {
      const token = localStorage.getItem('token');
      await apiClient.post('/cart', 
        { productId: product.id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate('/cart');
    } catch (err) {
      setError('Erreur lors de l\'ajout au panier.');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Chargement...</div>;
  if (error || !product) return <div style={{ textAlign: 'center', padding: '50px', color: '#dc3545' }}>{error}</div>;

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', display: 'flex', gap: '40px', backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
      <div style={{ flex: '1', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
        ) : (
          <span style={{ color: '#adb5bd', fontSize: '1.2rem' }}>Pas d'image disponible</span>
        )}
      </div>
      <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
        <span style={{ backgroundColor: '#e9ecef', color: '#495057', alignSelf: 'flex-start', padding: '4px 12px', borderRadius: '16px', fontSize: '0.9rem', marginBottom: '15px' }}>
          {product.category}
        </span>
        <h1 style={{ margin: '0 0 15px 0', color: '#212529', fontSize: '2.2rem' }}>{product.name}</h1>
        <p style={{ color: '#495057', fontSize: '1.1rem', lineHeight: '1.6', flex: '1' }}>
          {product.description || 'Aucune description disponible pour ce produit.'}
        </p>
        
        <div style={{ margin: '20px 0', padding: '20px 0', borderTop: '1px solid #e9ecef', borderBottom: '1px solid #e9ecef' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#2b8a3e' }}>
              {parseFloat(product.price).toFixed(2)} €
            </span>
            <span style={{ color: product.stock > 0 ? '#198754' : '#dc3545', fontWeight: '500' }}>
              {product.stock > 0 ? `${product.stock} en stock` : 'Rupture de stock'}
            </span>
          </div>
        </div>

        <button 
          onClick={handleAddToCart}
          disabled={addingToCart || product.stock === 0}
          style={{ 
            backgroundColor: product.stock === 0 ? '#6c757d' : '#0d6efd', 
            color: 'white', 
            padding: '15px', 
            border: 'none', 
            borderRadius: '8px', 
            fontSize: '1.1rem', 
            fontWeight: '600', 
            cursor: (addingToCart || product.stock === 0) ? 'not-allowed' : 'pointer',
            transition: 'background-color 0.2s',
            boxShadow: product.stock > 0 ? '0 4px 6px rgba(13,110,253,0.2)' : 'none'
          }}
        >
          {addingToCart ? 'Ajout en cours...' : (product.stock === 0 ? 'Indisponible' : 'Ajouter au panier')}
        </button>
      </div>
    </div>
  );
}
