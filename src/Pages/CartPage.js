import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../Context/CartProvider';
import CartItem from '../components/CartItem';

const CartPage = () => {
  const { cart, totalPrice, removeFromCart, updateQuantity } = useCart();

  return (
    <div className="cart-page">
      <h1>Your Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <Link to="/shop">Continue Shopping</Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <CartItem 
                key={item.id} 
                item={item}
                onRemove={removeFromCart}
                onUpdate={updateQuantity}
              />
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total: ${(totalPrice || 0).toFixed(2)}</h3>
            <button className="checkout-button">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;