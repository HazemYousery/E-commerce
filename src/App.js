import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Context imports
import { CartProvider } from './Context/CartContext';
import { AuthProvider } from './Context/AuthContext';

// Component imports
import Header from './components/header';

// Page imports (all using ./ for same directory)
import Home from './Pages/Home';
import Shop from './Pages/Shop';
import ProductDetails from './Pages/ProductDetails';
import CartPage from './Pages/CartPage';
import Login from './Pages/Login';
import Register from './Pages/Register';

import './App.css';
function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="app">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Routes>
            </main>
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;