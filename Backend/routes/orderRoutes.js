const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/OrderController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Public routes
// POST /api/orders - Create new order
router.post('/orders', OrderController.createOrder);

// GET /api/orders/:id - Get order by ID
router.get('/orders/:id', OrderController.getOrderById);

// GET /api/orders/number/:order_number - Get order by order number
router.get('/orders/number/:order_number', OrderController.getOrderByNumber);

// Protected routes (authentication required)
// GET /api/orders/my - Get current user's orders
router.get('/orders/my', authenticateToken, OrderController.getMyOrders);

// Admin routes
// GET /api/orders/admin/all - Get all orders (admin only)
router.get('/orders/admin/all', authenticateToken, requireAdmin, OrderController.getAllOrders);

// PUT /api/orders/admin/:id/status - Update order status (admin only)
router.put('/orders/admin/:id/status', authenticateToken, requireAdmin, OrderController.updateOrderStatus);

module.exports = router;

