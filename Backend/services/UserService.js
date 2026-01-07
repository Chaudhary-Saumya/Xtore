const jwt = require('jsonwebtoken');
const User = require('../models/User');

class UserService {
  // Generate JWT token
  static generateToken(user) {
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );
  }

  // Validate user registration data
  static validateRegistrationData(name, email, password) {
    const errors = [];

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      errors.push('Name is required and must be a non-empty string');
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      errors.push('Valid email is required');
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
      errors.push('Password is required and must be at least 6 characters long');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Validate login data
  static validateLoginData(email, password) {
    const errors = [];

    if (!email || typeof email !== 'string' || email.trim().length === 0) {
      errors.push('Email is required');
    }

    if (!password || typeof password !== 'string' || password.length === 0) {
      errors.push('Password is required');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Check if user exists by email
  static async checkUserExistsByEmail(email) {
    const existingUser = await User.getUserByEmail(email);
    return existingUser !== null;
  }

  // Validate user update data
  static validateUpdateData(updateData) {
    const errors = [];

    if (updateData.name !== undefined && (!updateData.name || typeof updateData.name !== 'string' || updateData.name.trim().length === 0)) {
      errors.push('Name must be a non-empty string if provided');
    }

    if (updateData.email !== undefined && (!updateData.email || typeof updateData.email !== 'string' || !updateData.email.includes('@'))) {
      errors.push('Valid email must be provided if updating email');
    }

    if (updateData.password !== undefined && (!updateData.password || typeof updateData.password !== 'string' || updateData.password.length < 6)) {
      errors.push('Password must be at least 6 characters long if provided');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Clean update data (remove undefined values and trim strings)
  static cleanUpdateData(updateData) {
    const cleaned = {};

    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined) {
        if (typeof updateData[key] === 'string') {
          cleaned[key] = updateData[key].trim();
        } else {
          cleaned[key] = updateData[key];
        }
      }
    });

    return cleaned;
  }
}

module.exports = UserService;
