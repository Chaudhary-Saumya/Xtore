const Order = require('../models/Order');
const OrderService = require('../services/OrderService');

// Create new order
const createOrder = async (req, res) => {
  try {
    // Validate basic required fields
    const { customer_name, customer_email, shipping_address, shipping_city, shipping_postcode } = req.body;

    if (!customer_name || !customer_email || !shipping_address || !shipping_city || !shipping_postcode) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields (Name, Email, Address, City, Post Code)'
      });
    }

    // Prepare order data using service
    const orderData = await OrderService.prepareOrderData(req);

    // Validate the prepared data
    const validation = OrderService.validateOrderData(orderData);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.errors.join(', ')
      });
    }

    // Create order
    const order = await Order.createOrder(orderData);

    res.status(201).json({
      success: true,
      data: order,
      message: 'Order created successfully'
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get order by ID
const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.getOrderById(id);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    
    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get order by order number
const getOrderByNumber = async (req, res) => {
  try {
    const { order_number } = req.params;
    const order = await Order.getOrderByNumber(order_number);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    
    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get user's orders
const getMyOrders = async (req, res) => {
  try {
    // Get user ID from token using service
    const userId = OrderService.getUserIdFromToken(req);
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const orders = await Order.getOrdersByUser(userId);

    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all orders (admin)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.getAllOrders();
    
    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update order status (admin)
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status using service
    if (!OrderService.validateOrderStatus(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const result = await Order.updateOrderStatus(id, status);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      message: 'Order status updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createOrder,
  getOrderById,
  getOrderByNumber,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
};

