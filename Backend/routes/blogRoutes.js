const express = require('express');
const router = express.Router();
const BlogController = require('../controllers/BlogController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { uploadBlogImage } = require('../config/multer');

// Public routes (no authentication required)
// GET /api/blogs - Get all blogs
router.get('/blogs', BlogController.getAllBlogs);

// GET /api/blogs/search - Search blogs (must come before /blogs/:id)
router.get('/blogs/search', BlogController.searchBlogs);

// GET /api/blogs/recent - Get recent blogs
router.get('/blogs/recent', BlogController.getRecentBlogs);

// GET /api/blogs/:id - Get blog by ID (must come after specific routes)
router.get('/blogs/:id', BlogController.getBlogById);

// Admin routes (authentication and admin role required)
// POST /api/blogs - Create new blog (Admin only)
router.post('/blogs', authenticateToken, requireAdmin, uploadBlogImage, BlogController.createBlog);

// PUT /api/blogs/:id - Update blog (Admin only)
router.put('/blogs/:id', authenticateToken, requireAdmin, uploadBlogImage, BlogController.updateBlog);

// DELETE /api/blogs/:id - Delete blog (Admin only)
router.delete('/blogs/:id', authenticateToken, requireAdmin, BlogController.deleteBlog);

// GET /api/blogs/creator/:created_by - Get blogs by creator (Admin only)
router.get('/blogs/creator/:created_by', authenticateToken, requireAdmin, BlogController.getBlogsByCreator);

module.exports = router;

