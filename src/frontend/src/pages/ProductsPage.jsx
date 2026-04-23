import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/client';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (search) params.search = search;
        if (category) params.category = category;
        
        const res = await apiClient.get('/products', { params });
        setProducts(res.data.products);
      } catch (error) {
        console.error('Erreur chargement produits:', error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce : attendre 300ms après la frappe avant de chercher
    const timer = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timer);
  }, [search, category]);

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h1>Nos Produits</h1>
      
      {/* Barre de recherche */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '8px', flex: 1 }}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Toutes catégories</option>
          <option value="electronique">Électronique</option>
          <option value="vetements">Vêtements</option>
          <option value="livres">Livres</option>
        </select>
      </div>

      {/* Grille de produits */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {products.map(product => (
          <Link key={product.id} to={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
              {product.imageUrl && (
                <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              )}
              <h3>{product.name}</h3>
              <p style={{ color: '#666' }}>{product.category}</p>
              <p style={{ fontWeight: 'bold', fontSize: '1.2em' }}>{product.price} €</p>
              <p>Stock : {product.stock}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}