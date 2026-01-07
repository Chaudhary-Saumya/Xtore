import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbaar from '../Components/Navbaar';
import Footer from '../Components/Footer';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { useWishlist } from '../Services/wishlistService';
import Navbaar2 from '../Components/Navbaar2';

export default function Wishlist() {
  const navigate = useNavigate();
  const { wishlist, removeFromWishlist, loading } = useWishlist();

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId);
  };

  const handleAddToCart = (product) => {
    // For now, just show a notification or redirect to product page
    navigate(`/product/${product.id}`);
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  if (loading) {
    return (
      <div>
        <Navbaar />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbaar2/>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-4">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 md:w-8 md:h-8 text-pink-500" />
            <h1 className="text-2xl md:text-3xl font-bold">My Wishlist</h1>
            <span className="bg-pink-100 text-pink-600 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
            </span>
          </div>
        </div>

        {wishlist.length === 0 ? (
          /* Empty State */
          <div className="text-center py-20">
            <Heart className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-8">Start adding products you love to your wishlist</p>
            <button 
              onClick={() => navigate('/')}
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          /* Wishlist Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {wishlist.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-lg transition-shadow">
                {/* Product Image */}
                <div className="relative">
                  <img
                    src={`http://localhost:3000${product.image1}`}
                    alt={product.product_name}
                    className="w-full h-40 md:h-48 object-contain cursor-pointer"
                    onClick={() => handleProductClick(product.id)}
                  />
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemoveFromWishlist(product.id)}
                    className="absolute top-2 right-2 md:top-3 md:right-3 bg-red-500 text-white p-1.5 md:p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  >
                    <X className="w-3 h-3 md:w-4 md:h-4" />
                  </button>

                  {/* Discount Badge */}
                  {product.old_price && (
                    <span className="absolute top-2 left-2 md:top-3 md:left-3 bg-pink-500 text-white text-xs px-2 py-1 rounded-md">
                      SALE
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-3 md:p-4">
                  <h3 
                    className="font-semibold text-base md:text-lg mb-2 cursor-pointer hover:text-pink-500 transition-colors line-clamp-2"
                    onClick={() => handleProductClick(product.id)}
                  >
                    {product.product_name}
                  </h3>

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-3 md:mb-4">
                    <span className="text-lg md:text-xl font-bold text-pink-500">
                      ${product.price}
                    </span>
                    {product.old_price && (
                      <span className="text-sm text-gray-400 line-through">
                        ${product.old_price}
                      </span>
                    )}
                  </div>

                  {/* Brand */}
                  {product.brand && (
                    <p className="text-sm text-gray-500 mb-3 md:mb-4">Brand: {product.brand}</p>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-pink-500 hover:bg-pink-600 text-white px-3 md:px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
                    >
                      <ShoppingBag className="w-3 h-3 md:w-4 md:h-4" />
                      <span className="hidden sm:inline">View Details</span>
                      <span className="sm:hidden">View</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
