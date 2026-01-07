const Blog = require('../models/Blog');
const BlogService = require('../services/BlogService');
const ErrorHandler = require('../utils/errorHandler');

// Get all blogs (public)
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.getAllBlogs();
    return ErrorHandler.success(res, blogs, 'Blogs retrieved successfully');
  } catch (error) {
    return ErrorHandler.error(res, 'Failed to retrieve blogs', 500, error);
  }
};

// Get blog by ID (public)
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.getBlogById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }
    res.json({
      success: true,
      data: blog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create new blog (Admin only)
const createBlog = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Validate blog data
    const validation = BlogService.validateBlogData(name, description);
    if (!validation.isValid) {
      return ErrorHandler.validationError(res, validation.errors);
    }

    // Check if blog name already exists
    const nameExists = await BlogService.checkBlogNameExists(name);
    if (nameExists) {
      return ErrorHandler.conflict(res, 'Blog with this name already exists');
    }

    // Prepare blog data with file processing
    const blogData = BlogService.prepareBlogData(req);

    const newBlog = await Blog.createBlog(blogData, req.user.id);

    return ErrorHandler.success(res, newBlog, 'Blog created successfully', 201);
  } catch (error) {
    console.error('Blog creation error:', error);
    return ErrorHandler.error(res, 'Failed to create blog', 500, error);
  }
};

// Update blog (Admin only)
const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;

    // Prepare blog update data with file processing
    const blogData = BlogService.prepareBlogUpdateData(req);

    // Validate if updating name and description
    if (blogData.name !== undefined || blogData.description !== undefined) {
      const name = blogData.name || '';
      const description = blogData.description || '';

      const validation = BlogService.validateBlogData(name, description);
      if (!validation.isValid) {
        return res.status(400).json({
          success: false,
          message: validation.errors.join(', ')
        });
      }
    }

    const updatedBlog = await Blog.updateBlog(id, blogData, req.user.id);

    if (updatedBlog.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    res.json({
      success: true,
      data: updatedBlog,
      message: 'Blog updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete blog (Admin only)
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBlog = await Blog.deleteBlog(id);
    
    if (deletedBlog.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Blog deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Search blogs (public)
const searchBlogs = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query required'
      });
    }
    
    const blogs = await Blog.searchBlogs(q);
    
    // Return success even if no blogs found
    res.json({
      success: true,
      data: blogs,
      count: blogs.length,
      message: blogs.length > 0 ? 'Blogs found' : 'No blogs found'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get blogs by creator (Admin only)
const getBlogsByCreator = async (req, res) => {
  try {
    const { created_by } = req.params;
    const blogs = await Blog.getBlogsByCreator(created_by);
    
    res.json({
      success: true,
      data: blogs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get recent blogs (public)
const getRecentBlogs = async (req, res) => {
  try {
    const { limit = 5 } = req.query;
    const blogs = await Blog.getRecentBlogs(parseInt(limit));
    
    res.json({
      success: true,
      data: blogs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  searchBlogs,
  getBlogsByCreator,
  getRecentBlogs
};
