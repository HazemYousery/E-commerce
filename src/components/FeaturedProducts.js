import React from 'react';
import ProductList from '../components/ProductList';
import { mockProducts } from '../data/mockData';

const FeaturedProducts = () => {
  const featured = mockProducts.slice(0, 4); // Get first 4 products as featured
  
  return (
    <section className="featured-products">
      <h2>Featured Products</h2>
      <ProductList products={featured} />
    </section>
  );
};

export default FeaturedProducts;