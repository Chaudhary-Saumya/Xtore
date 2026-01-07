import { useState, useEffect } from 'react';
import { Home, CreditCard, Truck, CheckCircle, AlertCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Navbaar2 from '../Components/Navbaar2';
import Footer from '../Components/Footer';
import { useCart } from '../Context/CartContext';
import orderService from '../Services/orderService';
import authService from '../Services/authService';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  
  // Form state
  const [formData, setFormData] = useState({
    // Personal Details
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Shipping Address
    company: '',
    address1: '',
    address2: '',
    city: '',
    postcode: '',
    country: 'United Kingdom',
    state: '',
    
    // Billing Address (same as shipping by default)
    sameAsShipping: true,
    billingAddress1: '',
    billingAddress2: '',
    billingCity: '',
    billingPostcode: '',
    billingCountry: 'United Kingdom',
    billingState: '',
    
    // Account creation
    createAccount: true,
    password: '',
    confirmPassword: '',
    
    // Preferences
    newsletter: false,
    agreeTerms: false,
    
    // Order info
    shippingMethod: 'standard',
    paymentMethod: 'cash_on_delivery',
    comments: ''
  });
  
  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [orderResult, setOrderResult] = useState(null);
  
  // Calculate totals
  const shippingCost = formData.shippingMethod === 'express' ? 15.00 : 5.00;
  const tax = cartTotal * 0.1;
  const orderTotal = cartTotal + shippingCost + tax;
  
  // Check if user is logged in
  const isLoggedIn = authService.isAuthenticated();
  
  // Pre-fill form if user is logged in
  useEffect(() => {
    if (isLoggedIn) {
      const user = authService.getCurrentUser();
      if (user) {
        const nameParts = user.name?.split(' ') || ['', ''];
        setFormData(prev => ({
          ...prev,
          firstName: nameParts[0] || '',
          lastName: nameParts.slice(1).join(' ') || '',
          email: user.email || '',
          createAccount: false
        }));
      }
    }
  }, [isLoggedIn]);
  
  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  // Validate form
  const validateForm = () => {
    const required = ['firstName', 'lastName', 'email', 'address1', 'city', 'postcode'];
    for (const field of required) {
      if (!formData[field.trim()]) {
        setError(`Please fill in ${field.replace(/([A-Z])/g, ' $1').trim()}`);
        return false;
      }
    }
    
    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return false;
    }
    
    if (formData.createAccount && formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    
    if (!formData.agreeTerms) {
      setError('Please agree to the terms and conditions');
      return false;
    }
    
    return true;
  };
  
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    
    if (cart.length === 0) {
      setError('Your cart is empty');
      return;
    }
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      const user = authService.getCurrentUser();
      const userId = user?.id || null;
      
      const orderData = {
        user_id: userId,
        customer_name: `${formData.firstName} ${formData.lastName}`,
        customer_email: formData.email,
        customer_phone: formData.phone,
        shipping_address: `${formData.address1}${formData.address2 ? `, ${formData.address2}` : ''}`,
        shipping_city: formData.city,
        shipping_postcode: formData.postcode,
        shipping_country: formData.country,
        billing_address: formData.sameAsShipping 
          ? `${formData.address1}${formData.address2 ? `, ${formData.address2}` : ''}`
          : `${formData.billingAddress1}${formData.billingAddress2 ? `, ${formData.billingAddress2}` : ''}`,
        billing_city: formData.sameAsShipping ? formData.city : formData.billingCity,
        billing_postcode: formData.sameAsShipping ? formData.postcode : formData.billingPostcode,
        billing_country: formData.sameAsShipping ? formData.country : formData.billingCountry,
        shipping_method: formData.shippingMethod,
        payment_method: formData.paymentMethod,
        notes: formData.comments,
        create_account: formData.createAccount,
        password: formData.createAccount ? formData.password : null,
        newsletter: formData.newsletter,
        agree_terms: formData.agreeTerms,
        items: cart.map(item => ({
          id: item.id,
          product_name: item.product_name || item.name,
          product_code: item.product_code,
          quantity: item.quantity,
          price: item.price
        }))
      };
      
      const response = await orderService.createOrder(orderData);
      
      if (response.success) {
        setOrderResult(response.data);
        setSuccess('Order placed successfully!');
        clearCart();
      } else {
        setError(response.message || 'Failed to place order');
      }
    } catch (err) {
      console.error('Order submission error:', err);
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  // If order was successful, show confirmation
  if (success && orderResult) {
    return (
      <>
        <Navbaar2 />
        <div className="bg-white min-h-screen py-12">
          <div className="max-w-3xl mx-auto px-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-green-800 mb-2">Order Confirmed!</h2>
              <p className="text-green-600 mb-4">
                Thank you for your order. Your order number is <strong>{orderResult.order_number}</strong>
              </p>
              <p className="text-gray-600 mb-6">
                A confirmation email has been sent to <strong>{formData.email}</strong>
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => navigate('/')}
                  className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
                >
                  Continue Shopping
                </button>
                <Link
                  to="/orders"
                  className="border border-black px-6 py-2 rounded hover:bg-gray-100"
                >
                  View Orders
                </Link>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }
  
  return (
    <>
      <Navbaar2 />
      
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs md:text-sm text-gray-400 mb-6 md:mb-8 overflow-x-auto">
            <Home size={14} className="md:w-4 md:h-4 flex-shrink-0" />
            <span>/</span>
            <Link to="/cart" className="hover:text-black whitespace-nowrap">Shopping Cart</Link>
            <span>/</span>
            <span className="text-gray-600 font-medium whitespace-nowrap">Checkout</span>
          </div>
          
          {/* Error/Success Messages */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6 flex items-center gap-2">
              <AlertCircle size={20} />
              {error}
            </div>
          )}
          
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6 flex items-center gap-2">
              <CheckCircle size={20} />
              {success}
            </div>
          )}
          
          {/* MAIN GRID */}
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] xl:grid-cols-[1fr_420px] gap-6 md:gap-10">
              
              {/* LEFT FORM */}
              <div className="space-y-10">
                
                {/* PERSONAL DETAILS */}
                <section>
                  <h2 className="font-semibold mb-4 text-lg">YOUR PERSONAL DETAILS</h2>
                  
                  <div className="flex items-center gap-6 mb-6 text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="createAccount" 
                        checked={formData.createAccount}
                        onChange={() => setFormData(prev => ({ ...prev, createAccount: true }))}
                      />
                      Register Account
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-gray-500">
                      <input 
                        type="radio" 
                        name="createAccount"
                        checked={!formData.createAccount}
                        onChange={() => setFormData(prev => ({ ...prev, createAccount: false }))}
                      />
                      Guest Checkout
                    </label>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-1">First Name *</label>
                      <input 
                        type="text" 
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                        placeholder="First Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Last Name *</label>
                      <input 
                        type="text" 
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                        placeholder="Last Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">E-Mail *</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                        placeholder="E-Mail"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Telephone</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                        placeholder="Telephone"
                      />
                    </div>
                  </div>
                </section>
                
                {/* SHIPPING ADDRESS */}
                <section>
                  <h2 className="font-semibold mb-4 text-lg">SHIPPING ADDRESS</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1">Company</label>
                      <input 
                        type="text" 
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                        placeholder="Company"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1">Address 1 *</label>
                      <input 
                        type="text" 
                        name="address1"
                        value={formData.address1}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                        placeholder="Address 1"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1">Address 2</label>
                      <input 
                        type="text" 
                        name="address2"
                        value={formData.address2}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                        placeholder="Address 2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">City *</label>
                      <input 
                        type="text" 
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Post Code *</label>
                      <input 
                        type="text" 
                        name="postcode"
                        value={formData.postcode}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                        placeholder="Post Code"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Country</label>
                      <select 
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                      >
                        <option>United Kingdom</option>
                        <option>United States</option>
                        <option>Canada</option>
                        <option>Australia</option>
                        <option>Germany</option>
                        <option>France</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Region / State</label>
                      <select 
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                      >
                        <option value="">--- Please Select ---</option>
                        <option>England</option>
                        <option>Scotland</option>
                        <option>Wales</option>
                        <option>Northern Ireland</option>
                      </select>
                    </div>
                  </div>
                </section>
                
                {/* BILLING ADDRESS */}
                <section>
                  <h2 className="font-semibold mb-4 text-lg">BILLING ADDRESS</h2>
                  <label className="flex items-center gap-2 mb-6 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="sameAsShipping"
                      checked={formData.sameAsShipping}
                      onChange={(e) => setFormData(prev => ({ ...prev, sameAsShipping: e.target.checked }))}
                    />
                    Same as shipping address
                  </label>
                  
                  {!formData.sameAsShipping && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-1">Address 1 *</label>
                        <input 
                          type="text" 
                          name="billingAddress1"
                          value={formData.billingAddress1}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                          placeholder="Address 1"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-1">Address 2</label>
                        <input 
                          type="text" 
                          name="billingAddress2"
                          value={formData.billingAddress2}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                          placeholder="Address 2"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">City *</label>
                        <input 
                          type="text" 
                          name="billingCity"
                          value={formData.billingCity}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                          placeholder="City"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Post Code *</label>
                        <input 
                          type="text" 
                          name="billingPostcode"
                          value={formData.billingPostcode}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                          placeholder="Post Code"
                        />
                      </div>
                    </div>
                  )}
                </section>
                
                {/* PASSWORD (only for new account) */}
                {formData.createAccount && (
                  <section>
                    <h2 className="font-semibold mb-4 text-lg">YOUR PASSWORD</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-1">Password *</label>
                        <input 
                          type="password" 
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                          placeholder="Password (min 6 characters)"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Confirm Password *</label>
                        <input 
                          type="password" 
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
                          placeholder="Confirm Password"
                        />
                      </div>
                    </div>
                  </section>
                )}
              </div>
              
              {/* RIGHT SUMMARY */}
              <div className="space-y-6">
                
                {/* SHIPPING METHOD */}
                <div>
                  <h2 className="font-semibold mb-3 flex items-center gap-2">
                    <Truck size={20} />
                    SHIPPING METHOD
                  </h2>
                  <div className="border rounded overflow-hidden">
                    <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 border-b">
                      <div className="flex items-center gap-3">
                        <input 
                          type="radio" 
                          name="shippingMethod"
                          value="standard"
                          checked={formData.shippingMethod === 'standard'}
                          onChange={handleChange}
                        />
                        <div>
                          <div className="font-medium">Standard Shipping</div>
                          <div className="text-sm text-gray-500">3-5 business days</div>
                        </div>
                      </div>
                      <span className="font-medium">$5.00</span>
                    </label>
                    <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <input 
                          type="radio" 
                          name="shippingMethod"
                          value="express"
                          checked={formData.shippingMethod === 'express'}
                          onChange={handleChange}
                        />
                        <div>
                          <div className="font-medium">Express Shipping</div>
                          <div className="text-sm text-gray-500">1-2 business days</div>
                        </div>
                      </div>
                      <span className="font-medium">$15.00</span>
                    </label>
                  </div>
                </div>
                
                {/* PAYMENT METHOD */}
                <div>
                  <h2 className="font-semibold mb-3 flex items-center gap-2">
                    <CreditCard size={20} />
                    PAYMENT METHOD
                  </h2>
                  <div className="border rounded overflow-hidden">
                    <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 border-b">
                      <div className="flex items-center gap-3">
                        <input 
                          type="radio" 
                          name="paymentMethod"
                          value="cash_on_delivery"
                          checked={formData.paymentMethod === 'cash_on_delivery'}
                          onChange={handleChange}
                        />
                        <div>
                          <div className="font-medium">Cash on Delivery</div>
                          <div className="text-sm text-gray-500">Pay when you receive</div>
                        </div>
                      </div>
                    </label>
                    <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 border-b">
                      <div className="flex items-center gap-3">
                        <input 
                          type="radio" 
                          name="paymentMethod"
                          value="bank_transfer"
                          checked={formData.paymentMethod === 'bank_transfer'}
                          onChange={handleChange}
                        />
                        <div>
                          <div className="font-medium">Bank Transfer</div>
                          <div className="text-sm text-gray-500">Direct bank transfer</div>
                        </div>
                      </div>
                    </label>
                    <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <input 
                          type="radio" 
                          name="paymentMethod"
                          value="credit_card"
                          checked={formData.paymentMethod === 'credit_card'}
                          onChange={handleChange}
                        />
                        <div>
                          <div className="font-medium">Credit/Debit Card</div>
                          <div className="text-sm text-gray-500">Pay with card</div>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
                
                {/* COMMENTS */}
                <div>
                  <h2 className="font-semibold mb-3">Add Comments About Your Order</h2>
                  <textarea
                    name="comments"
                    value={formData.comments}
                    onChange={handleChange}
                    rows={4}
                    className="w-full border rounded p-3 focus:outline-none"
                    placeholder="Special instructions for delivery..."
                  />
                </div>
                
                {/* ORDER SUMMARY */}
                <div className="border rounded">
                  <div className="grid grid-cols-2 bg-gray-100 px-4 py-3 text-sm font-medium">
                    <span>PRODUCT</span>
                    <span className="text-right">TOTAL</span>
                  </div>
                  
                  {/* Cart Items */}
                  <div className="px-4 py-4 border-t text-sm max-h-48 overflow-y-auto">
                    {cart.length === 0 ? (
                      <p className="text-gray-500 text-center py-4">Your cart is empty</p>
                    ) : (
                      cart.map((item, index) => (
                        <div key={index} className="flex justify-between mb-3 last:mb-0">
                          <div>
                            <span>{item.quantity}x </span>
                            <span>{item.product_name || item.name}</span>
                            {item.product_code && (
                              <p className="text-gray-400 text-xs">- Model: {item.product_code}</p>
                            )}
                          </div>
                          <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))
                    )}
                  </div>
                  
                  {/* Totals */}
                  <div className="border-t px-4 py-3 flex justify-between text-sm">
                    <span className="font-medium">Sub-Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="border-t px-4 py-3 flex justify-between text-sm">
                    <span>Shipping ({formData.shippingMethod})</span>
                    <span>${shippingCost.toFixed(2)}</span>
                  </div>
                  
                  <div className="border-t px-4 py-3 flex justify-between text-sm">
                    <span>Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  
                  <div className="border-t px-4 py-3 flex justify-between text-sm font-semibold">
                    <span>Total</span>
                    <span>${orderTotal.toFixed(2)}</span>
                  </div>
                </div>
                
                {/* Terms & Conditions */}
                <div className="space-y-3 text-sm text-gray-500">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="newsletter"
                      checked={formData.newsletter}
                      onChange={handleChange}
                    />
                    I wish to subscribe to the newsletter
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                    />
                    I have read and agree to the 
                    <Link to="/faq" className="text-blue-600 hover:underline">Terms & Conditions</Link>
                  </label>
                </div>
                
                {/* Confirm Order Button */}
                <button 
                  type="submit"
                  disabled={loading || cart.length === 0}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded text-sm font-medium disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    `CONFIRM ORDER - $${orderTotal.toFixed(2)}`
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      
      <Footer />
    </>
  );
}

