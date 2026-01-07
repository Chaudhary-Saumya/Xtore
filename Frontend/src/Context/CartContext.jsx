import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartService } from '../Services/cartService';

// Create the cart context
const CartContext = createContext();

// Create the provider component
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCart = () => {
      const savedCart = cartService.getCart();
      console.log('🔄 Loading cart from localStorage:', savedCart);
      setCart(savedCart);
      setLoading(false);
    };

    loadCart();
  }, []);

  // Update localStorage when cart changes
  const updateCart = (newCart) => {
    console.log('🔄 Updating cart state:', newCart);
    setCart(newCart);
    cartService.saveCart(newCart);
  };

  // Add product to cart
  const addToCart = (product, quantity = 1) => {
    console.log('🛒 Adding to cart:', { product, quantity, currentCart: cart });
    const existingIndex = cart.findIndex(item => item.id === product.id);
    let newCart;
    
    if (existingIndex !== -1) {
      // If product exists, increase quantity
      newCart = [...cart];
      newCart[existingIndex].quantity += quantity;
      console.log('📦 Product exists, increasing quantity:', newCart[existingIndex]);
    } else {
      // If product doesn't exist, add new item
      newCart = [...cart, {
        ...product,
        quantity: quantity,
        addedAt: new Date().toISOString()
      }];
      console.log('🆕 Adding new product to cart:', product);
    }
    
    console.log('💾 New cart state before update:', newCart);
    updateCart(newCart);
    console.log('✅ Cart update complete');
    return true;
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    const newCart = cart.filter(item => item.id !== productId);
    updateCart(newCart);
  };

  // Update product quantity
  const updateQuantity = (productId, quantity) => {
    const newCart = cart.map(item => 
      item.id === productId 
        ? { ...item, quantity: Math.max(0, quantity) }
        : item
    ).filter(item => item.quantity > 0); // Remove items with 0 quantity
    
    updateCart(newCart);
  };

  // Toggle product in cart
  const toggleCart = (product, quantity = 1) => {
    if (cartService.isInCart(product.id)) {
      removeFromCart(product.id);
      return false;
    } else {
      addToCart(product, quantity);
      return true;
    }
  };

  // Check if product is in cart
  const isInCart = (productId) => {
    return cart.some(item => item.id === productId);
  };

  // Get cart count
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Get cart total
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const value = {
    cart,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleCart,
    isInCart,
    cartCount,
    cartTotal,
    clearCart: () => updateCart([])
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use the cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;

