import { useState, useEffect } from 'react';

const WISHLIST_STORAGE_KEY = 'xtore_wishlist';

export const wishlistService = {
  // Get wishlist from localStorage
  getWishlist: () => {
    try {
      const wishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return wishlist ? JSON.parse(wishlist) : [];
    } catch (error) {
      console.error('Error reading wishlist from localStorage:', error);
      return [];
    }
  },

  // Save wishlist to localStorage
  saveWishlist: (wishlist) => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
      return true;
    } catch (error) {
      console.error('Error saving wishlist to localStorage:', error);
      return false;
    }
  },

  // Add product to wishlist
  addToWishlist: (product) => {
    const wishlist = wishlistService.getWishlist();
    const existingIndex = wishlist.findIndex(item => item.id === product.id);
    
    if (existingIndex === -1) {
      wishlist.push(product);
      wishlistService.saveWishlist(wishlist);
      return true; // Added successfully
    }
    return false; // Already exists
  },

  // Remove product from wishlist
  removeFromWishlist: (productId) => {
    const wishlist = wishlistService.getWishlist();
    const filteredWishlist = wishlist.filter(item => item.id !== productId);
    wishlistService.saveWishlist(filteredWishlist);
    return true;
  },

  // Check if product is in wishlist
  isInWishlist: (productId) => {
    const wishlist = wishlistService.getWishlist();
    return wishlist.some(item => item.id === productId);
  },

  // Get wishlist count
  getWishlistCount: () => {
    const wishlist = wishlistService.getWishlist();
    return wishlist.length;
  },

  // Clear entire wishlist
  clearWishlist: () => {
    wishlistService.saveWishlist([]);
    return true;
  }
};

// React hook for wishlist management
export const useWishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const loadWishlist = () => {
      const savedWishlist = wishlistService.getWishlist();
      setWishlist(savedWishlist);
      setLoading(false);
    };

    loadWishlist();
  }, []);

  // Update localStorage when wishlist changes
  const updateWishlist = (newWishlist) => {
    setWishlist(newWishlist);
    wishlistService.saveWishlist(newWishlist);
  };

  // Add product to wishlist
  const addToWishlist = (product) => {
    const existingIndex = wishlist.findIndex(item => item.id === product.id);
    if (existingIndex === -1) {
      const newWishlist = [...wishlist, product];
      updateWishlist(newWishlist);
      return true;
    }
    return false;
  };

  // Remove product from wishlist
  const removeFromWishlist = (productId) => {
    const newWishlist = wishlist.filter(item => item.id !== productId);
    updateWishlist(newWishlist);
  };

  // Toggle product in wishlist
  const toggleWishlist = (product) => {
    if (wishlistService.isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      return false;
    } else {
      addToWishlist(product);
      return true;
    }
  };

  // Check if product is in wishlist
  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  // Get wishlist count
  const wishlistCount = wishlist.length;

  return {
    wishlist,
    loading,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    wishlistCount,
    clearWishlist: () => updateWishlist([])
  };
};

export default wishlistService;
