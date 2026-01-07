import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbaar2 from "../Components/Navbaar2";
import Footer from "../Components/Footer";
import { Home, Heart, Shuffle } from "lucide-react";
import productService from "../Services/productService";
import { useWishlist } from "../Services/wishlistService";
import { useCart } from "../Context/CartContext";
import g1 from '../assets/gallery8.jpg'
import icon1 from '../assets/icon1.png'
import icon2 from '../assets/icon2.png'
import icon3 from '../assets/icon3.png'
import icon4 from '../assets/icon4.png'

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(null);
  const [tab, setTab] = useState("desc");
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  // Format product data for cart
  const formatProductForCart = (product) => {
    return {
      id: product.id,
      title: product.product_name,
      price: product.price,
      image: product.image1 ? `http://localhost:3000${product.image1}` : '/placeholder-product.jpg',
      product_code: product.product_code
    };
  };

  // Handle Add to Cart
  const handleAddToCart = () => {
    if (product) {
      const cartProduct = formatProductForCart(product);
      const success = addToCart(cartProduct, qty);
      
      // Show feedback (you can add a toast notification here)
      console.log(`Added ${qty} ${product.product_name} to cart`, { success, product: cartProduct });
      
      // Force a small delay to ensure state update
      setTimeout(() => {
        console.log('Cart state updated');
      }, 100);
    }
  };

  // Handle Buy Now
  const handleBuyNow = () => {
    if (product) {
      const cartProduct = formatProductForCart(product);
      addToCart(cartProduct, qty);
      
      // Navigate to cart page
      navigate('/cart');
    }
  };

  // Fetch product data from backend
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await productService.getProductById(id);
        if (response.success && response.data) {
          setProduct(response.data);
          // Set active image from product data
          const images = [
            response.data.image1,
            response.data.image2,
            response.data.image3,
            response.data.image4
          ].filter(Boolean);
          
          if (images.length > 0) {
            setActiveImg(`http://localhost:3000${images[0]}`);
          }
        } else {
          setError('Product not found');
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbaar2 />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Navbaar2 />
        <div className="text-center py-20">
          <p className="text-red-600 text-lg">{error || 'Product not found'}</p>
          <button 
            onClick={() => window.history.back()} 
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbaar2 />

      <div className="max-w-8xl mx-auto px-4 md:px-6 py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">

        {/* LEFT SIDEBAR */}
        
       <aside className="lg:col-span-3 space-y-0 border rounded-2xl border-gray-200 overflow-hidden order-2 lg:order-1">
  
  {/* Top Image */}
  <img src={g1} alt="Support Banner" className="rounded-t-2xl w-full" />

  {[
    ["Free Shipping", "on orders over $49.00", icon1],
    ["7 Days Money Back", "30 days money back", icon2],
    ["Online Support", "support online 24h", icon3],
    ["Gift Promotion", "on orders over $99.00", icon4],
  ].map(([title, subtitle, icon], index) => (
    <div
      key={index}
      className="border-b last:border-b-0 border-gray-200 p-6 text-center"
    >
      <img src={icon} alt={title} className="mx-auto mb-4 w-10 h-10" />

      <h4 className="font-semibold">{title}</h4>

      <p className="text-sm text-gray-500">{subtitle}</p>
    </div>
  ))}
</aside>


        {/* PRODUCT INFO */}
        <main className="lg:col-span-9 order-1 lg:order-2">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4 md:mb-6">
            <Home size={16} />
            <span>/</span>
            <span className="text-gray-600">{product.product_name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">

            {/* Images */}
            <div>
              {activeImg && (
                <img src={activeImg} className="rounded-xl mb-4 w-full h-auto" alt={product.product_name} />
              )}
              <div className="flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide">
                {[
                  product.image1,
                  product.image2,
                  product.image3,
                  product.image4
                ].filter(Boolean).map((img, i) => (
                  <img
                    key={i}
                    src={`http://localhost:3000${img}`}
                    onClick={() => setActiveImg(`http://localhost:3000${img}`)}
                    className={`w-14 h-14 md:w-16 md:h-16 rounded cursor-pointer border object-contain flex-shrink-0 ${
                      activeImg === `http://localhost:3000${img}` ? "border-indigo-500" : ""
                    }`}
                    alt={`${product.product_name} ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              <h1 className="text-xl md:text-2xl font-semibold mb-2">{product.product_name}</h1>
              <p className="text-sm text-green-500 mb-4">
                Stock: In Stock
              </p>

              <div className="flex gap-3 mb-4">
                <span className="text-2xl md:text-3xl text-pink-500 font-semibold">
                  ${product.price}
                </span>
                {product.old_price && (
                  <span className="line-through text-gray-400 mt-1 md:mt-2">
                    ${product.old_price}
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-4">
                <div className="flex border border-gray-200 rounded w-full sm:w-auto">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2">-</button>
                  <span className="px-4 py-2">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="px-3 py-2">+</button>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <button 
                  onClick={handleAddToCart}
                    className="bg-indigo-500 text-white px-4 md:px-6 py-2 rounded-full hover:bg-indigo-600 transition-colors text-sm md:text-base flex-1 sm:flex-none"
                >
                  ADD TO CART
                </button>
                <button 
                  onClick={handleBuyNow}
                    className="border border-indigo-500 text-indigo-500 px-4 md:px-6 py-2 rounded-full hover:bg-indigo-50 transition-colors text-sm md:text-base flex-1 sm:flex-none"
                >
                  BUY NOW
                </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 md:gap-4 text-sm text-gray-600 mb-6">
                <button 
                  onClick={() => {
                    if (product) {
                      toggleWishlist(product);
                    }
                  }}
                  className={`flex items-center gap-1 transition-colors ${
                    isInWishlist(product?.id) ? 'text-pink-500' : 'hover:text-pink-500'
                  }`}
                >
                  <Heart 
                    size={16} 
                    fill={isInWishlist(product?.id) ? 'currentColor' : 'none'}
                  />
                  <span className="hidden sm:inline">
                  {isInWishlist(product?.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                  </span>
                  <span className="sm:hidden">
                    {isInWishlist(product?.id) ? 'Remove' : 'Wishlist'}
                  </span>
                </button>
                <span className="flex items-center gap-1"><Shuffle size={16}/> Compare</span>
              </div>

              <div className="space-y-1">
              {product.brand && (
                <p className="text-sm text-gray-500">Brand: {product.brand}</p>
              )}
              {product.product_code && (
                <p className="text-sm text-gray-500">Product Code: {product.product_code}</p>
              )}
              {product.tag && (
                <p className="text-sm text-gray-500">Tags: {product.tag}</p>
              )}
              </div>
            </div>
          </div>

          {/* TABS */}
          <div className="mt-12 border border-gray-200 rounded-xl p-6">
            <div className="flex gap-6 border-b mb-4">
              {["desc", "reviews", "shipping"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`pb-2 ${
                    tab === t ? "border-b-2 border-indigo-500 font-semibold" : ""
                  }`}
                >
                  {t === "desc" ? "Description" : t === "reviews" ? "Reviews (1)" : "Shipping Methods"}
                </button>
              ))}
            </div>

            {tab === "desc" && (
              <div className="text-gray-600 whitespace-pre-line">
                {product.description || 'No description available for this product.'}
              </div>
            )}
            {tab === "reviews" && <p>No reviews yet.</p>}
            {tab === "shipping" && <p>Standard & Express shipping available.</p>}
          </div>

        </main>
      </div>

      <Footer />
    </>
  );
}
