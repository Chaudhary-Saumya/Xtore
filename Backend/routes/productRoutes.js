
const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/ProductController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { uploadProductImages } = require('../config/multer');

// Public routes (no authentication required)
// GET /api/products - Get all products
router.get('/products', ProductController.getAllProducts);

// GET /api/products/search - Search products (must come before /products/:id)
router.get('/products/search', ProductController.searchProducts);

// GET /api/products/tag/:tag - Get products by tag
router.get('/products/tag/:tag', ProductController.getProductsByTag);

// GET /api/products/brand/:brand - Get products by brand
router.get('/products/brand/:brand', ProductController.getProductsByBrand);

// GET /api/products/tags - Get all unique tags with counts
router.get('/products/tags', ProductController.getAllTags);

// GET /api/products/brands - Get all unique brands with counts
router.get('/products/brands', ProductController.getAllBrands);

// GET /api/products/:id - Get product by ID (must come after specific routes)
router.get('/products/:id', ProductController.getProductById);


// Admin routes (authentication and admin role required)
// POST /api/products - Create new product (Admin only)
router.post('/products', authenticateToken, requireAdmin, uploadProductImages, ProductController.createProduct);

// PUT /api/products/:id - Update product (Admin only)
router.put('/products/:id', authenticateToken, requireAdmin, uploadProductImages, ProductController.updateProduct);

// DELETE /api/products/:id - Delete product (Admin only)
router.delete('/products/:id', authenticateToken, requireAdmin, ProductController.deleteProduct);

module.exports = router;
