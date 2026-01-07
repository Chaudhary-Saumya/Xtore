import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, Package, Clock, CheckCircle, XCircle, Truck, Eye, AlertCircle } from 'lucide-react';
import Navbaar2 from '../Components/Navbaar2';
import Footer from '../Components/Footer';
import orderService from '../Services/orderService';
import authService from '../Services/authService';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  
  const isLoggedIn = authService.isAuthenticated();
  
  useEffect(() => {
    if (!isLoggedIn) {
      setError('Please login to view your orders');
      setLoading(false);
      return;
    }
    fetchOrders();
  }, [isLoggedIn]);
  
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderService.getMyOrders();
      if (response.success) {
        setOrders(response.data || []);
      } else {
        setError(response.message || 'Failed to fetch orders');
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock size={18} className="text-yellow-500" />;
      case 'processing':
        return <Package size={18} className="text-blue-500" />;
      case 'shipped':
        return <Truck size={18} className="text-purple-500" />;
      case 'delivered':
        return <CheckCircle size={18} className="text-green-500" />;
      case 'cancelled':
        return <XCircle size={18} className="text-red-500" />;
      default:
        return <Clock size={18} className="text-gray-500" />;
    }
  };
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  const formatPrice = (price) => {
    return parseFloat(price).toFixed(2);
  };
  
  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
  };
  
  const closeOrderDetails = () => {
    setSelectedOrder(null);
  };
  
  if (!isLoggedIn) {
    return (
      <>
        <Navbaar2 />
        <div className="bg-white min-h-screen py-12">
          <div className="max-w-3xl mx-auto px-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
              <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-yellow-800 mb-2">Login Required</h2>
              <p className="text-yellow-600 mb-6">
                Please login to view your order history.
              </p>
              <Link
                to="/admin/login"
                className="inline-block bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
              >
                Login
              </Link>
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
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Home size={16} />
            <span>/</span>
            <span>Orders</span>
          </div>
          
          <h1 className="text-2xl font-semibold mb-8">My Orders</h1>
          
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6 flex items-center gap-2">
              <AlertCircle size={20} />
              {error}
            </div>
          )}
          
          {/* Loading State */}
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-800 mb-2">No Orders Yet</h2>
              <p className="text-gray-600 mb-6">
                You haven't placed any orders yet.
              </p>
              <Link
                to="/"
                className="inline-block bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="border rounded-lg overflow-hidden">
                  {/* Order Header */}
                  <div className="bg-gray-50 px-6 py-4 border-b flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                      <div>
                        <span className="text-sm text-gray-500">Order Number</span>
                        <p className="font-medium">{order.order_number}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Date</span>
                        <p className="font-medium">{formatDate(order.created_at)}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Total</span>
                        <p className="font-medium">${formatPrice(order.total)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      <button
                        onClick={() => viewOrderDetails(order)}
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
                      >
                        <Eye size={18} />
                        View Details
                      </button>
                    </div>
                  </div>
                  
                  {/* Order Items Preview */}
                  <div className="p-6">
                    <div className="flex flex-wrap gap-4">
                      {order.items && order.items.slice(0, 3).map((item, index) => (
                        <div key={index} className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2">
                          <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">
                            IMG
                          </div>
                          <div>
                            <p className="font-medium text-sm truncate max-w-[200px]">
                              {item.product_name}
                            </p>
                            <p className="text-sm text-gray-500">
                              Qty: {item.quantity} × ${formatPrice(item.price)}
                            </p>
                          </div>
                        </div>
                      ))}
                      {order.items && order.items.length > 3 && (
                        <div className="flex items-center text-gray-500">
                          +{order.items.length - 3} more items
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <Footer />
      
      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-4 md:px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg md:text-xl font-semibold">Order {selectedOrder.order_number}</h2>
              <button
                onClick={closeOrderDetails}
                className="text-gray-500 hover:text-gray-700 text-xl md:text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="p-4 md:p-6 space-y-4 md:space-y-6">
              {/* Order Status */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${getStatusColor(selectedOrder.status)}`}>
                  {getStatusIcon(selectedOrder.status)}
                  {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                </span>
                <span className="text-gray-500 text-sm">
                  Placed on {formatDate(selectedOrder.created_at)}
                </span>
              </div>
              
              {/* Shipping Address */}
              <div>
                <h3 className="font-semibold mb-2">Shipping Address</h3>
                <p className="text-gray-600">{selectedOrder.customer_name}</p>
                <p className="text-gray-600">{selectedOrder.shipping_address}</p>
                <p className="text-gray-600">{selectedOrder.shipping_city}, {selectedOrder.shipping_postcode}</p>
                <p className="text-gray-600">{selectedOrder.shipping_country}</p>
              </div>
              
              {/* Order Items */}
              <div>
                <h3 className="font-semibold mb-2">Order Items</h3>
                <div className="space-y-3">
                  {selectedOrder.items && selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between border-b pb-3 last:border-0">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">
                          IMG
                        </div>
                        <div>
                          <p className="font-medium">{item.product_name}</p>
                          {item.product_code && (
                            <p className="text-sm text-gray-500">Model: {item.product_code}</p>
                          )}
                          <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-medium">${formatPrice(item.total)}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Order Summary */}
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${formatPrice(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>${formatPrice(selectedOrder.shipping_cost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span>${formatPrice(selectedOrder.tax)}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg border-t pt-2">
                  <span>Total</span>
                  <span>${formatPrice(selectedOrder.total)}</span>
                </div>
              </div>
              
              {/* Payment Method */}
              <div>
                <h3 className="font-semibold mb-2">Payment Method</h3>
                <p className="text-gray-600 capitalize">{selectedOrder.payment_method.replace(/_/g, ' ')}</p>
              </div>
              
              {/* Notes */}
              {selectedOrder.notes && (
                <div>
                  <h3 className="font-semibold mb-2">Order Notes</h3>
                  <p className="text-gray-600">{selectedOrder.notes}</p>
                </div>
              )}
            </div>
            
            <div className="sticky bottom-0 bg-gray-50 border-t px-4 md:px-6 py-4">
              <button
                onClick={closeOrderDetails}
                className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 text-sm md:text-base"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

