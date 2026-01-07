const { pool } = require('../config/db');
const bcrypt = require('bcrypt');

class User {
  // Get all users
  static async getAllUsers() {
    try {
      const [rows] = await pool.execute('CALL sp_get_all_users()');
      return rows[0] || [];
    } catch (error) {
      throw new Error(`Error fetching users: ${error.message}`);
    }
  }

  // Get user by ID
  static async getUserById(id) {
    try {
      const [rows] = await pool.execute('CALL sp_get_user_by_id(?)', [id]);
      return rows[0][0] || null;
    } catch (error) {
      throw new Error(`Error fetching user: ${error.message}`);
    }
  }

  // Get user by email
  static async getUserByEmail(email) {
    try {
      const [rows] = await pool.execute('CALL sp_get_user_by_email(?)', [email]);
      return rows[0][0] || null;
    } catch (error) {
      throw new Error(`Error fetching user by email: ${error.message}`);
    }
  }

  // Create new user
  static async createUser(userData) {
    try {
      const { name, email, password, role = 'User' } = userData;

      // Hash password (cannot be done in stored procedure)
      const hashedPassword = await bcrypt.hash(password, 10);

      const [rows] = await pool.execute('CALL sp_create_user(?, ?, ?, ?)', [
        name, email, hashedPassword, role
      ]);

      return {
        id: rows[0][0].user_id,
        name,
        email,
        role
      };
    } catch (error) {
      throw new Error(`Error creating user: ${error.message}`);
    }
  }

  // Update user
  static async updateUser(id, userData) {
    try {
      const { name, email, password, role } = userData;

      // Handle password hashing separately if password is being updated
      let hashedPassword = null;
      if (password !== undefined) {
        hashedPassword = await bcrypt.hash(password, 10);
      }

      const [rows] = await pool.execute('CALL sp_update_user(?, ?, ?, ?, ?)', [
        id, name || null, email || null, hashedPassword, role || null
      ]);

      return { changes: rows[0][0].affected_rows };
    } catch (error) {
      throw new Error(`Error updating user: ${error.message}`);
    }
  }

  // Delete user
  static async deleteUser(id) {
    try {
      const [rows] = await pool.execute('CALL sp_delete_user(?)', [id]);
      return { changes: rows[0][0].affected_rows };
    } catch (error) {
      throw new Error(`Error deleting user: ${error.message}`);
    }
  }

  // Verify password
  static async verifyPassword(plainPassword, hashedPassword) {
    try {
      return await bcrypt.compare(plainPassword, hashedPassword);
    } catch (error) {
      throw new Error(`Error verifying password: ${error.message}`);
    }
  }

  // Count total users
  static async getUserCount() {
    try {
      const [rows] = await pool.execute('CALL sp_get_user_count()');
      return rows[0][0].user_count;
    } catch (error) {
      throw new Error(`Error counting users: ${error.message}`);
    }
  }

  // Search users
  static async searchUsers(query) {
    try {
      const [rows] = await pool.execute('CALL sp_search_users(?)', [`%${query}%`]);
      return rows[0] || [];
    } catch (error) {
      throw new Error(`Error searching users: ${error.message}`);
    }
  }

  // Get users by role
  static async getUsersByRole(role) {
    try {
      const [rows] = await pool.execute('CALL sp_get_users_by_role(?)', [role]);
      return rows[0] || [];
    } catch (error) {
      throw new Error(`Error fetching users by role: ${error.message}`);
    }
  }
}

module.exports = User;
