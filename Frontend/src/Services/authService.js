import api from './api';

// Authentication service functions
export const authService = {
  // Login admin user
  async login(email, password) {
    try {
      const response = await api.post('/users/login', { email, password });
      
      if (response.data.success) {
        // Store token and user data
        localStorage.setItem('adminToken', response.data.token);
        localStorage.setItem('adminUser', JSON.stringify(response.data.data));
        return response.data;
      }
      
      throw new Error(response.data.message || 'Login failed');
    } catch (err) {
      console.error('Login error:', err);
      throw err;
    }
  },

  // Register new admin user
  async register(userData) {
    try {
      const response = await api.post('/users', userData);
      
      if (response.data.success) {
        // Store token and user data
        localStorage.setItem('adminToken', response.data.token);
        localStorage.setItem('adminUser', JSON.stringify(response.data.data));
        return response.data;
      }
      
      throw new Error(response.data.message || 'Registration failed');
    } catch (err) {
      console.error('Registration error:', err);
      throw err;
    }
  },

  // Logout admin user
  async logout() {
    try {
      await api.post('/users/logout');
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      // Always clear local storage
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
    }
  },

  // Get current admin user
  getCurrentUser() {
    try {
      const userStr = localStorage.getItem('adminUser');
      return userStr ? JSON.parse(userStr) : null;
    } catch (err) {
      console.error('Error getting current user:', err);
      localStorage.removeItem('adminUser');
      return null;
    }
  },

  // Check if admin is authenticated
  isAuthenticated() {
    const token = localStorage.getItem('adminToken');
    const user = this.getCurrentUser();
    return !!(token && user && user.role === 'Admin');
  },

  // Check if token is valid
  isTokenValid() {
    const token = localStorage.getItem('adminToken');
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp > currentTime;
    } catch (error) {
      return false;
    }
  },

  // Refresh token (if implemented in backend)
  async refreshToken() {
    try {
      const response = await api.post('/users/refresh-token');
      if (response.data.success) {
        localStorage.setItem('adminToken', response.data.token);
        return response.data;
      }
      throw new Error('Token refresh failed');
    } catch (err) {
      console.error('Token refresh error:', err);
      this.logout();
      throw err;
    }
  }
};

export default authService;
