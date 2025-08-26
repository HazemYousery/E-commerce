import React from 'react';
import { useCart } from '../Context/CartProvider';
// import ProductList from './ProductList';
const ProductPage = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div style={{ padding: 20 }}>
      <h2>{product.name}</h2>
      <p>Price: ${product.price.toFixed(2)}</p>
      <p>{product.description}</p>
      <button onClick={() => addToCart(product)}>
        Add to Cart
        </button>
    </div>
  );
};

export default ProductPage;
