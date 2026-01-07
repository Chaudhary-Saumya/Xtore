"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../Services/wishlistService";
import { useCart } from "../Context/CartContext";
import logo from "../assets/logo.png";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Grid3x3,
  Percent,
  Heart,
  ShoppingCart,
  User,
  Package,
  HelpCircle,
  Tag,
  Menu,
  ShoppingBag,
  SearchIcon,
  Gem,
  Sparkles,
  Baby,
  Gamepad2,
  Car,
  X,
  Plus,
  Minus,
} from "lucide-react";

import b1 from "../assets/bb1.jpg";
import b2 from '../assets/bb2.jpg';
import b3 from '../assets/bb3.jpg';
import productService from "../Services/productService";

export default function Navbaar() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const { wishlistCount } = useWishlist();
  const { cart, cartCount, cartTotal, removeFromCart, updateQuantity } = useCart();
  const cartDropdownRef = useRef(null);

  // Carousel data
  const carouselImages = [
    { src: b3, alt: "Banner 3", title: "Premium Collection" },
    { src: b2, alt: "Banner 2", title: "Latest Trends" },
    { src: b1, alt: "Banner 1", title: "Quality First" }
  ];

  // Carousel functions
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  }, [carouselImages.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  }, [carouselImages.length]);

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
  }, []);

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [nextSlide]);

  // Fetch products to extract category names
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAllProducts();
        if (response.success && response.data) {
          setProducts(response.data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Extract unique tags/brands from products for category tabs
  const getCategoryTabs = () => {
    if (!products.length) return [];
    
    // Get unique tags and brands, combine and take first 10
    const tags = products.map(p => p.tag).filter(Boolean);
    const brands = products.map(p => p.brand).filter(Boolean);
    const categories = [...new Set([...tags, ...brands])];
    
    // Take first 10 unique categories
    return categories.slice(0, 10);
  };

  const handleCategoryClick = (category) => {
    // For now, redirect to first product that matches this category
    const product = products.find(p => 
      p.tag === category || p.brand === category
    );
    
    if (product) {
      navigate(`/product/${product.id}`);
    }
  };

  const categoryTabs = getCategoryTabs();

  // Handle click outside to close cart dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartDropdownRef.current && !cartDropdownRef.current.contains(event.target)) {
        setShowCartDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle search functionality
  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/shop');
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="relative">
        {/* Rest of the component structure with loading state */}
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Top Bar */}
      <div className="bg-[#434182] text-white px-4 md:px-6 py-2.5 flex items-center justify-between text-xs md:text-sm">
        <div className="flex items-center gap-3 md:gap-6">
          <button className="flex items-center gap-1.5 hover:opacity-80">
            <span className="font-medium">ENG</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          <button className="flex items-center gap-1.5 hover:opacity-80">
            <span className="font-medium">$ USD</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex-1 text-center px-2">
          <p className="font-normal hidden sm:block">
            Get 20% off today with code XTORE. Limited stock!
          </p>
          <p className="font-normal sm:hidden">
            20% off with XTORE!
          </p>
        </div>
        <div className="flex items-center gap-3 md:gap-6">
          <button
            onClick={() => navigate('/orders')}
            className="hidden sm:flex items-center gap-2 hover:opacity-80"
          >
            <Package className="w-4 h-4"/>
            <span className="font-normal">Track Order</span>
          </button>
          <button className="flex items-center gap-2 hover:opacity-80">
            <HelpCircle className="w-4 h-4" />
            <span className="font-normal hidden sm:inline">Help Center</span>
          </button>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-[#1b1a41] px-4 md:px-6 py-4 md:py-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-0">
          {/* Logo */}
          <button
            onClick={() => navigate('/')}
            className="hover:opacity-80 transition-opacity"
          >
            <img src={logo} alt="Xtore Logo" />
          </button>

          {/* Search Bar */}
          <div className="flex items-center flex-1 max-w-full lg:max-w-2xl w-full lg:mx-12 order-3 lg:order-2">
            <div className="flex items-center bg-white rounded-l-lg px-3 md:px-4 py-2 md:py-3 border-r border-gray-200 min-w-0">
              <span className="text-gray-700 font-normal text-sm md:text-base whitespace-nowrap">
                All Category
              </span>
              <ChevronDown className="w-4 h-4 ml-2 text-gray-600" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSearch();
                }
              }}
              className="flex-1 px-3 md:px-4 py-2 md:py-3 text-gray-700 bg-white outline-none placeholder:text-gray-400 text-sm md:text-base min-w-0"
            />
            <button
              onClick={handleSearch}
              className="bg-[#ff276f] hover:bg-[#ff299f] text-white px-4 md:px-8 py-2 md:py-3 rounded-r-lg font-medium tracking-wide text-sm md:text-base whitespace-nowrap"
            >
              SEARCH
            </button>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-2 order-2 lg:order-3">
            <button
              onClick={() => navigate('/admin/login')}
              className="text-white bg-[#1f2355] p-2 rounded-xl hover:opacity-80"
            >
              <User className="w-7 h-7" strokeWidth={1.5} />
            </button>
            <button 
              onClick={() => navigate('/wishlist')}
              className="text-white bg-[#1f2355] p-2 rounded-xl hover:opacity-80 relative"
            >
              <Heart className="w-7 h-7" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <div className="relative" ref={cartDropdownRef}>
              <button 
                onClick={() => setShowCartDropdown(!showCartDropdown)}
                className="text-white bg-[#1f2355] p-2 rounded-xl hover:opacity-80 relative"
              >
                <ShoppingCart className="w-7 h-7" strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#fe5c7a] text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Cart Dropdown */}
              {showCartDropdown && (
                <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50">
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-800">Shopping Cart</h3>
                      <button 
                        onClick={() => setShowCartDropdown(false)}
                        className="p-1 hover:bg-gray-100 rounded-full"
                      >
                        <X className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </div>

                  <div className="max-h-80 overflow-y-auto">
                    {cart.length === 0 ? (
                      <div className="p-8 text-center">
                        <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">Your cart is empty</p>
                        <p className="text-sm text-gray-400 mt-1">Add some products to get started</p>
                      </div>
                    ) : (
                      <div className="p-2">
                        {cart.map((item) => (
                          <div key={item.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg">
                            <img 
                              src={item.image || '/placeholder-product.jpg'} 
                              alt={item.title}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-medium text-gray-800 truncate">{item.title}</h4>
                              <p className="text-sm text-gray-500">{formatCurrency(item.price)}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <button 
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="p-1 hover:bg-gray-200 rounded"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-sm font-medium px-2">{item.quantity}</span>
                                <button 
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="p-1 hover:bg-gray-200 rounded"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="p-1 hover:bg-red-100 text-red-500 rounded"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {cart.length > 0 && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-lg font-semibold text-gray-800">Total:</span>
                        <span className="text-lg font-bold text-[#fe5c7a]">{formatCurrency(cartTotal)}</span>
                      </div>
                      <button 
                        onClick={() => {
                          setShowCartDropdown(false);
                          navigate('/cart');
                        }}
                        className="w-full bg-[#fe5c7a] hover:bg-[#e91e63] text-white py-3 rounded-xl font-medium transition-colors"
                      >
                        View Cart ({cartCount} items)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-[#1b1a41] px-4 md:px-6 py-4 rounded-b-3xl relative">
        <div className="flex items-center justify-between lg:justify-center">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="lg:hidden text-white p-2 hover:bg-[#2a2a5a] rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => navigate('/')}
              className="text-[#fe5c7a] font-semibold flex items-center gap-1 hover:opacity-80"
            >
              Home
            </button>
            <button
              onClick={() => navigate('/shop')}
              className="text-white font-semibold flex items-center gap-1 hover:text-[#fe5c7a]"
            >
              Feature
            </button>
            <button
              onClick={() => navigate('/shop')}
              className="text-white font-semibold hover:text-[#fe5c7a]"
            >
              Shop
            </button>
            <button
              onClick={() => navigate('/blog')}
              className="text-white font-semibold flex items-center gap-1 hover:text-[#fe5c7a]"
            >
              Blog
            </button>
            {/* Pages Dropdown */}
<div className="relative group">
  <button className="text-white font-semibold flex items-center gap-1 hover:text-[#fe5c7a]">
    Pages
    <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
  </button>

  {/* Dropdown */}
  <div className="absolute left-0 top-full mt-1 hidden group-hover:block z-50">
    <div className="bg-white rounded-2xl shadow-2xl p-6 w-[420px] border border-white/10">
      <div className="grid grid-cols-2 gap-6 text-sm">

        {/* Column 1 */}
        <ul className="space-y-3">
          <li
            onClick={() => navigate('/about')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            About Us
          </li>
          <li
            onClick={() => navigate('/services')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Services
          </li>
          <li
            onClick={() => navigate('/faq')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            FAQs
          </li>
          <li
            onClick={() => navigate('/contact')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Contact Us
          </li>
          <li
            onClick={() => navigate('/coming-soon')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Coming Soon
          </li>
          <li
            onClick={() => navigate('/sitemap')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Sitemap
          </li>
          <li
            onClick={() => navigate('/404')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Page 404
          </li>
        </ul>

        {/* Column 2 */}
        <ul className="space-y-3">
          <li
            onClick={() => navigate('/support')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Support 24/7
          </li>
          <li
            onClick={() => navigate('/gallery')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Photo Gallery
          </li>
          <li
            onClick={() => navigate('/special')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Special
          </li>
          <li
            onClick={() => navigate('/best-sellers')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Best Seller
          </li>
          <li
            onClick={() => navigate('/new-arrivals')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            New Arrivals
          </li>
          <li
            onClick={() => navigate('/most-rated')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Most Rated
          </li>
          <li
            onClick={() => navigate('/trending')}
            className="hover:text-[#fe5c7a] cursor-pointer"
          >
            Trending Items
          </li>
        </ul>

      </div>
    </div>
  </div>
</div>

            <button
              onClick={() => navigate('/about')}
              className="text-white font-semibold hover:text-[#fe5c7a]"
            >
              About
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="text-white font-semibold hover:text-[#fe5c7a]"
            >
              Contact
            </button>
          </nav>

          {/* Mobile Menu */}
          {showMobileMenu && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-[#1b1a41] border-t border-white/10 z-50">
              <div className="px-4 py-6 space-y-4">
                <button
                  onClick={() => {
                    navigate('/');
                    setShowMobileMenu(false);
                  }}
                  className="block w-full text-left text-[#fe5c7a] font-semibold py-2 hover:opacity-80"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    navigate('/features');
                    setShowMobileMenu(false);
                  }}
                  className="block w-full text-left text-white font-semibold py-2 hover:text-[#fe5c7a]"
                >
                  Feature
                </button>
                <button
                  onClick={() => {
                    navigate('/shop');
                    setShowMobileMenu(false);
                  }}
                  className="block w-full text-left text-white font-semibold py-2 hover:text-[#fe5c7a]"
                >
                  Shop
                </button>
                <button
                  onClick={() => {
                    navigate('/blog');
                    setShowMobileMenu(false);
                  }}
                  className="block w-full text-left text-white font-semibold py-2 hover:text-[#fe5c7a]"
                >
                  Blog
                </button>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-white font-semibold mb-3">Pages</p>
                  <div className="grid grid-cols-1 gap-2 text-sm">
                    <button onClick={() => { navigate('/about'); setShowMobileMenu(false); }} className="text-left text-white hover:text-[#fe5c7a] py-1">About Us</button>
                    <button onClick={() => { navigate('/services'); setShowMobileMenu(false); }} className="text-left text-white hover:text-[#fe5c7a] py-1">Services</button>
                    <button onClick={() => { navigate('/faq'); setShowMobileMenu(false); }} className="text-left text-white hover:text-[#fe5c7a] py-1">FAQs</button>
                    <button onClick={() => { navigate('/contact'); setShowMobileMenu(false); }} className="text-left text-white hover:text-[#fe5c7a] py-1">Contact Us</button>
                    <button onClick={() => { navigate('/support'); setShowMobileMenu(false); }} className="text-left text-white hover:text-[#fe5c7a] py-1">Support 24/7</button>
                    <button onClick={() => { navigate('/new-arrivals'); setShowMobileMenu(false); }} className="text-left text-white hover:text-[#fe5c7a] py-1">New Arrivals</button>
                    <button onClick={() => { navigate('/best-sellers'); setShowMobileMenu(false); }} className="text-left text-white hover:text-[#fe5c7a] py-1">Best Seller</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row">
        {/* Left Sidebar */}
        <div className="hidden lg:block w-80 bg-white p-3 m-4 mt-[-60px] rounded-2xl shadow-xl z-50">
          <button
            onClick={() => navigate('/shop')}
            className="w-full  bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white px-5 py-4 rounded-xl flex items-center gap-3 mb-2 hover:opacity-90 shadow-lg"
          >
            <Grid3x3 className="w-6 h-6" />
            <span className="text-lg font-medium">All Categories</span>
          </button>

          <div className="space-y-1 mt-4">
            <button
              onClick={() => navigate('/shop?category=hot-deals')}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#fecaca] to-[#fca5a5] rounded-full flex items-center justify-center">
                <Percent className="w-5 h-5 text-[#dc2626]" />
              </div>
              <span className="flex-1 text-left text-gray-800 font-normal">
                Hot Deals
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg]" />
            </button>

            <button
              onClick={() => navigate('/shop?category=electronics')}
              className="w-full flex items-center gap-3 px-4 py-1 hover:bg-gray-50 rounded-lg group"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-[#60a5fa] via-[#a78bfa] to-[#f472b6] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">💻</span>
                </div>
              </div>
              <span className="flex-1 text-left text-gray-800 font-normal">
                Electronics
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg]" />
            </button>

            <button
              onClick={() => navigate('/shop?category=furniture')}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#fed7aa] to-[#fdba74] rounded-full flex items-center justify-center">
                <span className="text-2xl">🛋️</span>
              </div>
              <span className="flex-1 text-left text-gray-800 font-normal">
                Furniture
              </span>
            </button>

            <button
              onClick={() => navigate('/shop?category=fashion')}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#1f2937] to-[#374151] rounded-full flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="flex-1 text-left text-gray-800 font-normal">
                Fashion
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg]" />
            </button>

            <button
              onClick={() => navigate('/shop?category=jewelry')}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#5eead4] to-[#14b8a6] rounded-full flex items-center justify-center">
                <Gem className="w-5 h-5 text-white" />
              </div>
              <span className="flex-1 text-left text-gray-800 font-normal">
                Jewelry & Accessories
              </span>
            </button>

            <button
              onClick={() => navigate('/shop?category=beauty')}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#fbcfe8] to-[#f9a8d4] rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#ec4899]" />
              </div>
              <span className="flex-1 text-left text-gray-800 font-normal">
                Health & Beauty
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg]" />
            </button>

            <button
              onClick={() => navigate('/shop?category=baby')}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#fde68a] to-[#fcd34d] rounded-full flex items-center justify-center">
                <Baby className="w-5 h-5 text-[#d97706]" />
              </div>
              <span className="flex-1 text-left text-gray-800 font-normal">
                Mom & Baby
              </span>
            </button>

            <button
              onClick={() => navigate('/shop?category=toys')}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#bfdbfe] to-[#93c5fd] rounded-full flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-[#2563eb]" />
              </div>
              <span className="flex-1 text-left text-gray-800 font-normal">
                Toys & Games
              </span>
            </button>

            <button
              onClick={() => navigate('/shop?category=cars')}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#fecaca] to-[#f87171] rounded-full flex items-center justify-center">
                <Car className="w-5 h-5 text-white" />
              </div>
              <span className="flex-1 text-left text-gray-800 font-normal">
                Cars & Motorbikes
              </span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 w-full lg:w-auto">
          {/* Category Tabs */}
          <div className="bg-white px-4 md:px-8 py-4">
            <div className="flex items-center gap-2 md:gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {categoryTabs.length > 0 ? (
                categoryTabs.map((category, index) => (
                  <button
                    key={`${category}-${index}`}
                    onClick={() => handleCategoryClick(category)}
                    className="
                      text-gray-700 font-normal whitespace-nowrap text-sm md:text-base
                      bg-[#f3f3f3] px-2 md:px-3 py-2
                      rounded-2xl md:rounded-3xl
                      border border-transparent
                      hover:bg-white hover:border-blue-600
                      transition-all duration-300 ease-in-out
                      flex-shrink-0
                    "
                  >
                    {category}
                  </button>
                ))
              ) : (
                // Fallback to some default categories if no products loaded
                ['Electronics', 'Fashion', 'Appliances', 'Beauty', 'Sports'].map((category, index) => (
                  <button
                    key={`fallback-${index}`}
                    className="
                      text-gray-700 font-normal whitespace-nowrap text-sm md:text-base
                      bg-[#f3f3f3] px-2 md:px-3 py-2
                      rounded-2xl md:rounded-3xl
                      border border-transparent
                      hover:bg-white hover:border-blue-600
                      transition-all duration-300 ease-in-out
                      flex-shrink-0
                    "
                  >
                    {category}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Hero Section - Carousel */}
          <div className="relative overflow-hidden m-2 md:m-5 rounded-2xl md:rounded-3xl">
            <div className="relative w-full h-[300px] md:h-[500px] lg:h-[600px]">
              {/* Carousel Images */}
              {carouselImages.map((image, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover rounded-2xl md:rounded-3xl"
                  />
                  {/* Overlay Content */}
                 
                </div>
              ))}

              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 md:p-3 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 md:p-3 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4 md:w-6 md:h-6" />
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {carouselImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'bg-white scale-125'
                        : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
