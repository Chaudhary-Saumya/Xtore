import api from './api';

// Blog service functions
export const blogService = {
  // Get all blogs
  async getAllBlogs() {
    try {
      const response = await api.get('/blogs');
      return response.data;
    } catch (error) {
      console.error('Error fetching blogs:', error);
      throw error;
    }
  },

  // Get blog by ID
  async getBlogById(id) {
    try {
      const response = await api.get(`/blogs/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching blog:', error);
      throw error;
    }
  },

  // Create new blog
  async createBlog(blogData) {
    try {
      // If blogData is already FormData, use it directly
      let formData;
      if (blogData instanceof FormData) {
        formData = blogData;
      } else {
        // Create FormData for file uploads
        formData = new FormData();
        
        // Add text fields
        Object.keys(blogData).forEach(key => {
          if (key !== 'blog_image' && blogData[key] !== null && blogData[key] !== undefined) {
            formData.append(key, blogData[key]);
          }
        });

        // Add image if provided
        if (blogData.blog_image instanceof File) {
          formData.append('blog_image', blogData.blog_image);
        }
      }

      const response = await api.post('/blogs', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error creating blog:', error);
      throw error;
    }
  },

  // Update blog
  async updateBlog(id, blogData) {
    try {
      // If blogData is already FormData, use it directly
      let formData;
      if (blogData instanceof FormData) {
        formData = blogData;
      } else {
        // Create FormData for file uploads
        formData = new FormData();
        
        // Add text fields
        Object.keys(blogData).forEach(key => {
          if (key !== 'blog_image' && blogData[key] !== null && blogData[key] !== undefined) {
            formData.append(key, blogData[key]);
          }
        });

        // Add image if provided
        if (blogData.blog_image instanceof File) {
          formData.append('blog_image', blogData.blog_image);
        }
      }

      const response = await api.put(`/blogs/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error updating blog:', error);
      throw error;
    }
  },

  // Delete blog
  async deleteBlog(id) {
    try {
      const response = await api.delete(`/blogs/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting blog:', error);
      throw error;
    }
  },

  // Search blogs
  async searchBlogs(query) {
    try {
      const response = await api.get(`/blogs/search?q=${encodeURIComponent(query)}`);
      return response.data;
    } catch (error) {
      console.error('Error searching blogs:', error);
      throw error;
    }
  },

  // Get recent blogs
  async getRecentBlogs(limit = 5) {
    try {
      const response = await api.get(`/blogs/recent?limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching recent blogs:', error);
      throw error;
    }
  },

  // Get blogs by creator
  async getBlogsByCreator(createdBy) {
    try {
      const response = await api.get(`/blogs/creator/${createdBy}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching blogs by creator:', error);
      throw error;
    }
  }
};

export default blogService;
