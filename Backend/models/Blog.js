const { pool } = require('../config/db');

class Blog {
  // Get all blogs
  static async getAllBlogs() {
    try {
      const [rows] = await pool.execute(`
        SELECT b.*, u.name as created_by_name, u2.name as updated_by_name 
        FROM tbl_blog b 
        LEFT JOIN tbl_user u ON b.created_by = u.id 
        LEFT JOIN tbl_user u2 ON b.updated_by = u2.id 
        ORDER BY b.created_at DESC
      `);
      return rows;
    } catch (error) {
      throw new Error(`Error fetching blogs: ${error.message}`);
    }
  }

  // Get blog by ID
  static async getBlogById(id) {
    try {
      const [rows] = await pool.execute(`
        SELECT b.*, u.name as created_by_name, u2.name as updated_by_name
        FROM tbl_blog b 
        LEFT JOIN tbl_user u ON b.created_by = u.id 
        LEFT JOIN tbl_user u2 ON b.updated_by = u2.id
        WHERE b.id = ?
      `, [id]);
      return rows[0] || null;
    } catch (error) {
      throw new Error(`Error fetching blog: ${error.message}`);
    }
  }

  // Get blog by name
  static async getBlogByName(name) {
    try {
      const [rows] = await pool.execute('SELECT * FROM tbl_blog WHERE name = ?', [name]);
      return rows[0] || null;
    } catch (error) {
      throw new Error(`Error fetching blog by name: ${error.message}`);
    }
  }

  // Create new blog
  static async createBlog(blogData, createdBy) {
    try {
      const {
        blog_image,
        name,
        description
      } = blogData;

      // Ensure all values are properly handled (undefined -> null)
      const values = [
        blog_image || null,
        name,
        description,
        createdBy
      ];

      const [result] = await pool.execute(`
        INSERT INTO tbl_blog (
          blog_image, name, description, created_by
        ) VALUES (?, ?, ?, ?)
      `, values);

      return { id: result.insertId, ...blogData, created_by: createdBy };
    } catch (error) {
      throw new Error(`Error creating blog: ${error.message}`);
    }
  }

  // Update blog
  static async updateBlog(id, blogData, updatedBy) {
    try {
      const {
        blog_image,
        name,
        description
      } = blogData;

      let updates = [];
      let params = [];

      if (blog_image !== undefined) {
        updates.push('blog_image = ?');
        params.push(blog_image);
      }
      if (name !== undefined) {
        updates.push('name = ?');
        params.push(name);
      }
      if (description !== undefined) {
        updates.push('description = ?');
        params.push(description);
      }

      // Always update updated_by
      updates.push('updated_by = ?');
      params.push(updatedBy);

      if (updates.length === 0) {
        throw new Error('No fields to update');
      }

      const query = `UPDATE tbl_blog SET ${updates.join(', ')} WHERE id = ?`;
      params.push(id);

      const [result] = await pool.execute(query, params);
      return { changes: result.affectedRows };
    } catch (error) {
      throw new Error(`Error updating blog: ${error.message}`);
    }
  }

  // Delete blog
  static async deleteBlog(id) {
    try {
      const [result] = await pool.execute('DELETE FROM tbl_blog WHERE id = ?', [id]);
      return { changes: result.affectedRows };
    } catch (error) {
      throw new Error(`Error deleting blog: ${error.message}`);
    }
  }

  // Search blogs
  static async searchBlogs(searchTerm) {
    try {
      const searchPattern = `%${searchTerm}%`;
      const [rows] = await pool.execute(`
        SELECT b.*, u.name as created_by_name, u2.name as updated_by_name 
        FROM tbl_blog b 
        LEFT JOIN tbl_user u ON b.created_by = u.id 
        LEFT JOIN tbl_user u2 ON b.updated_by = u2.id 
        WHERE b.name LIKE ? OR b.description LIKE ?
        ORDER BY b.created_at DESC
      `, [searchPattern, searchPattern]);
      return rows;
    } catch (error) {
      throw new Error(`Error searching blogs: ${error.message}`);
    }
  }

  // Get blogs by creator
  static async getBlogsByCreator(createdBy) {
    try {
      const [rows] = await pool.execute(`
        SELECT b.*, u.name as created_by_name, u2.name as updated_by_name 
        FROM tbl_blog b 
        LEFT JOIN tbl_user u ON b.created_by = u.id 
        LEFT JOIN tbl_user u2 ON b.updated_by = u2.id 
        WHERE b.created_by = ?
        ORDER BY b.created_at DESC
      `, [createdBy]);
      return rows;
    } catch (error) {
      throw new Error(`Error fetching blogs by creator: ${error.message}`);
    }
  }

  // Get recent blogs (for homepage)
  static async getRecentBlogs(limit = 5) {
    try {
      const [rows] = await pool.execute(`
        SELECT b.*, u.name as created_by_name 
        FROM tbl_blog b 
        LEFT JOIN tbl_user u ON b.created_by = u.id 
        ORDER BY b.created_at DESC
        LIMIT ?
      `, [limit]);
      return rows;
    } catch (error) {
      throw new Error(`Error fetching recent blogs: ${error.message}`);
    }
  }

  // Count total blogs
  static async getBlogCount() {
    try {
      const [rows] = await pool.execute('SELECT COUNT(*) as count FROM tbl_blog');
      return rows[0].count;
    } catch (error) {
      throw new Error(`Error counting blogs: ${error.message}`);
    }
  }
}

module.exports = Blog;
