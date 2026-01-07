const CART_STORAGE_KEY = 'xtore_cart';

export const cartService = {
  // Get cart from localStorage
  getCart: () => {
    try {
      const cart = localStorage.getItem(CART_STORAGE_KEY);
      return cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error('Error reading cart from localStorage:', error);
      return [];
    }
  },

  // Save cart to localStorage
  saveCart: (cart) => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      return true;
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
      return false;
    }
  },

  // Add product to cart
  addToCart: (product, quantity = 1) => {
    const cart = cartService.getCart();
    const existingIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingIndex !== -1) {
      // If product exists, increase quantity
      cart[existingIndex].quantity += quantity;
    } else {
      // If product doesn't exist, add new item
      cart.push({
        ...product,
        quantity: quantity,
        addedAt: new Date().toISOString()
      });
    }
    
    cartService.saveCart(cart);
    return true;
  },

  // Remove product from cart
  removeFromCart: (productId) => {
    const cart = cartService.getCart();
    const filteredCart = cart.filter(item => item.id !== productId);
    cartService.saveCart(filteredCart);
    return true;
  },

  // Update product quantity in cart
  updateQuantity: (productId, quantity) => {
    const cart = cartService.getCart();
    const productIndex = cart.findIndex(item => item.id === productId);
    
    if (productIndex !== -1) {
      if (quantity <= 0) {
        // Remove product if quantity is 0 or less
        cart.splice(productIndex, 1);
      } else {
        // Update quantity
        cart[productIndex].quantity = quantity;
      }
      cartService.saveCart(cart);
      return true;
    }
    return false;
  },

  // Check if product is in cart
  isInCart: (productId) => {
    const cart = cartService.getCart();
    return cart.some(item => item.id === productId);
  },

  // Get cart count
  getCartCount: () => {
    const cart = cartService.getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
  },

  // Get cart total price
  getCartTotal: () => {
    const cart = cartService.getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  // Clear entire cart
  clearCart: () => {
    cartService.saveCart([]);
    return true;
  },

  // Get cart items with details
  getCartItems: () => {
    return cartService.getCart();
  }
};



export default cartService;
