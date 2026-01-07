const Blog = require('../models/Blog');

class BlogService {
  // Process file upload for blog creation
  static processBlogImage(req) {
    if (req.file) {
      return `/uploads/products/${req.file.filename}`;
    }
    return req.body.blog_image || null;
  }

  // Process file upload for blog update
  static processBlogImageUpdate(req) {
    if (req.file) {
      return `/uploads/products/${req.file.filename}`;
    }
    return req.body.blog_image;
  }

  // Validate blog data
  static validateBlogData(name, description) {
    const errors = [];

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      errors.push('Blog name is required and must be a non-empty string');
    }

    if (!description || typeof description !== 'string' || description.trim().length === 0) {
      errors.push('Blog description is required and must be a non-empty string');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Check if blog name exists (for creation)
  static async checkBlogNameExists(name) {
    const existingBlog = await Blog.getBlogByName(name);
    return existingBlog !== null;
  }

  // Prepare blog data for creation
  static prepareBlogData(req) {
    const { name, description } = req.body;
    const blog_image = this.processBlogImage(req);

    return {
      blog_image,
      name: name.trim(),
      description: description.trim()
    };
  }

  // Prepare blog data for update
  static prepareBlogUpdateData(req) {
    const { name, description } = req.body;
    const blog_image = this.processBlogImageUpdate(req);

    const updateData = {};

    if (blog_image !== undefined) {
      updateData.blog_image = blog_image;
    }

    if (name !== undefined) {
      updateData.name = name.trim();
    }

    if (description !== undefined) {
      updateData.description = description.trim();
    }

    return updateData;
  }
}

module.exports = BlogService;
