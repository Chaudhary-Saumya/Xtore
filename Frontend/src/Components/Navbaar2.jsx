"use client";

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import logo from "../assets/logo.png";
import {
  ChevronDown,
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

export default function Navbaar2() {
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { cart, cartCount, cartTotal, removeFromCart, updateQuantity } = useCart();
  const cartDropdownRef = useRef(null);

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
          <button
            onClick={() => navigate('/support')}
            className="flex items-center gap-2 hover:opacity-80"
          >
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
              className="text-white bg-[#1f2355] p-2 rounded-xl hover:opacity-80"
            >
              <Heart className="w-7 h-7" strokeWidth={1.5} />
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
                          navigate('/checkout');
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
              <ChevronDown className="w-3.5 h-3.5" />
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

     
    </div>
  );
}
