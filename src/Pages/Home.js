import React from 'react';
import FeaturedProducts from '../components/FeaturedProducts';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to Our Store</h1>
        <p>Discover amazing products at great prices</p>
      </section>
      <FeaturedProducts />
    </div>
  );
};

export default Home;