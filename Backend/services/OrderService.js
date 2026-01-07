const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Order = require('../models/Order');

class OrderService {
  // Extract user ID from JWT token
  static getUserIdFromToken(req) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return null;

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
      return decoded.id;
    } catch (e) {
      return null;
    }
  }

  // Validate order data
  static validateOrderData(orderData) {
    const errors = [];

    const {
      customer_name,
      customer_email,
      shipping_address,
      shipping_city,
      shipping_postcode
    } = orderData;

    if (!customer_name || typeof customer_name !== 'string' || customer_name.trim().length === 0) {
      errors.push('Customer name is required');
    }

    if (!customer_email || typeof customer_email !== 'string' || !customer_email.includes('@')) {
      errors.push('Valid customer email is required');
    }

    if (!shipping_address || typeof shipping_address !== 'string' || shipping_address.trim().length === 0) {
      errors.push('Shipping address is required');
    }

    if (!shipping_city || typeof shipping_city !== 'string' || shipping_city.trim().length === 0) {
      errors.push('Shipping city is required');
    }

    if (!shipping_postcode || typeof shipping_postcode !== 'string' || shipping_postcode.trim().length === 0) {
      errors.push('Shipping postcode is required');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Process and validate cart items
  static processCartItems(items) {
    if (!items || !Array.isArray(items) || items.length === 0) {
      return { isValid: false, processedItems: [], error: 'No items in cart' };
    }

    const processedItems = items.map(item => ({
      product_id: item.id || item.product_id || null,
      product_name: item.product_name || item.name || `Product ${item.id || item.product_id || 'Unknown'}`,
      product_code: item.product_code || item.code || `CODE-${Date.now()}`,
      quantity: parseInt(item.quantity) || 1,
      price: parseFloat(item.price) || 0,
      total: (parseFloat(item.price) || 0) * (parseInt(item.quantity) || 1)
    }));

    return { isValid: true, processedItems };
  }

  // Calculate order totals
  static calculateTotals(items, shippingMethod) {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const shippingCost = shippingMethod === 'express' ? 15.00 : 5.00;
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + shippingCost + tax;

    return { subtotal, shippingCost, tax, total };
  }

  // Create user account if requested
  static async createUserAccountIfRequested(orderData) {
    const { create_account, password, customer_email, customer_name } = orderData;

    if (!create_account || !password) {
      return null;
    }

    // Check if email already exists
    const existingUser = await User.getUserByEmail(customer_email);
    if (existingUser) {
      throw new Error('An account with this email already exists');
    }

    // Create new user
    const newUser = await User.createUser({
      name: customer_name,
      email: customer_email,
      password: password,
      role: 'User'
    });

    return newUser.id;
  }

  // Prepare order data for creation
  static async prepareOrderData(req) {
    const {
      customer_name,
      customer_email,
      customer_phone,
      shipping_address,
      shipping_address2,
      shipping_city,
      shipping_postcode,
      shipping_country,
      billing_address,
      billing_address2,
      billing_city,
      billing_postcode,
      billing_country,
      shipping_method,
      payment_method,
      notes,
      create_account,
      password,
      items
    } = req.body;

    // Process cart items
    let cartItems = items || [];
    if (typeof cartItems === 'string') {
      try {
        cartItems = JSON.parse(cartItems);
      } catch (e) {
        cartItems = [];
      }
    }

    const cartResult = this.processCartItems(cartItems);
    if (!cartResult.isValid) {
      throw new Error(cartResult.error);
    }

    // Calculate totals
    const totals = this.calculateTotals(cartResult.processedItems, shipping_method);

    // Get user ID from token or create account
    let userId = this.getUserIdFromToken(req);

    if (!userId && create_account && password) {
      userId = await this.createUserAccountIfRequested({
        create_account,
        password,
        customer_email,
        customer_name
      });
    }

    return {
      user_id: userId,
      customer_name: customer_name.trim(),
      customer_email: customer_email.trim(),
      customer_phone: customer_phone || null,
      shipping_address: shipping_address + (shipping_address2 ? `, ${shipping_address2}` : ''),
      shipping_city: shipping_city.trim(),
      shipping_postcode: shipping_postcode.trim(),
      shipping_country: shipping_country || 'United Kingdom',
      billing_address: billing_address || shipping_address + (shipping_address2 ? `, ${shipping_address2}` : ''),
      billing_city: billing_city || shipping_city,
      billing_postcode: billing_postcode || shipping_postcode,
      billing_country: billing_country || shipping_country || 'United Kingdom',
      shipping_method: shipping_method || 'standard',
      payment_method: payment_method || 'cash_on_delivery',
      ...totals,
      notes: notes || null,
      items: cartResult.processedItems
    };
  }

  // Validate order status update
  static validateOrderStatus(status) {
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    return validStatuses.includes(status);
  }
}

module.exports = OrderService;
