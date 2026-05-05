import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = sessionStorage.getItem('foodsharing_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    // Removed storage event listener to keep cart independent per tab
  }, []);

  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find(i => i._id === item._id);
      let updated;
      if (existing) {
        updated = prev.map(i => i._id === item._id ? { ...i, quantity: i.quantity + item.quantity } : i);
      } else {
        updated = [...prev, item];
      }
      sessionStorage.setItem('foodsharing_cart', JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => {
      const updated = prev.filter(i => i._id !== id);
      sessionStorage.setItem('foodsharing_cart', JSON.stringify(updated));
      return updated;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    sessionStorage.removeItem('foodsharing_cart');
  };

  const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, totalAmount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
