import React, { useState } from 'react';
import  ProductList  from '../components/ProductList';
import { mockProducts } from '../data/mockData';

const Shop = () => {
  const [products] = useState(mockProducts);

  return (
    <div className="shop">
      <h1>All Products</h1>
      <ProductList products={products} />
    </div>
  );
};

export default Shop;
