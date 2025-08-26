import React from 'react';
import { useCart } from '../Context/CartProvider'; // Make sure path is correct

const ProductList = ({ products }) => {
  const { addToCart } = useCart(); // Get addToCart function from context

  return (
    <div className="product-list" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
      gap: '20px',
      padding: '20px'
    }}>
      {products.map((product) => (
        <div key={product.id} className="product-card" style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '15px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {product.image && (
            <img 
              src={product.image} 
              alt={product.name}
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover',
                borderRadius: '4px',
                marginBottom: '10px'
              }}
            />
          )}
          <h3 style={{ margin: '0 0 5px 0' }}>{product.name}</h3>
          <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>
            ${product.price.toFixed(2)}
          </p>
          <button 
            onClick={() => addToCart(product)}
            style={{
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              padding: '8px 15px',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: 'auto',
              alignSelf: 'flex-start'
            }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;