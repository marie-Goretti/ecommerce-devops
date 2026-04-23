import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div style={{
      border: '1px solid #e9ecef',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(0,0,0,0.04)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      backgroundColor: 'white',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = '0 10px 15px rgba(0,0,0,0.1)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.04)';
    }}
    >
      {product.imageUrl ? (
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          style={{ width: '100%', height: '220px', objectFit: 'cover' }} 
        />
      ) : (
        <div style={{ width: '100%', height: '220px', backgroundColor: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: '#adb5bd' }}>Pas d'image</span>
        </div>
      )}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '1.25rem', color: '#212529' }}>{product.name}</h3>
        <span style={{ 
          alignSelf: 'flex-start',
          backgroundColor: '#e9ecef', 
          color: '#495057', 
          fontSize: '0.8rem', 
          padding: '4px 10px', 
          borderRadius: '16px',
          marginBottom: '15px'
        }}>
          {product.category}
        </span>
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 'bold', fontSize: '1.4rem', color: '#2b8a3e' }}>
            {parseFloat(product.price).toFixed(2)} €
          </span>
          <Link 
            to={`/products/${product.id}`} 
            style={{ 
              textDecoration: 'none', 
              backgroundColor: '#212529', 
              color: 'white', 
              padding: '8px 16px', 
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={e => e.target.style.backgroundColor = '#343a40'}
            onMouseLeave={e => e.target.style.backgroundColor = '#212529'}
          >
            Détails
          </Link>
        </div>
      </div>
    </div>
  );
}
