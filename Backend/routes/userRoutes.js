const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController');

// Routes for user operations

// GET /api/users - Get all users
router.get('/users', UserController.getAllUsers);

// GET /api/users/:id - Get user by ID
router.get('/users/:id', UserController.getUserById);

// POST /api/users - Create new user
router.post('/users', UserController.createUser);

// PUT /api/users/:id - Update user
router.put('/users/:id', UserController.updateUser);

// DELETE /api/users/:id - Delete user
router.delete('/users/:id', UserController.deleteUser);


// POST /api/users/login - User login
router.post('/users/login', UserController.loginUser);

// POST /api/users/logout - User logout
router.post('/users/logout', UserController.logoutUser);

// GET /api/users/search?q=query - Search users
router.get('/users/search', UserController.searchUsers);

// GET /api/users/role/:role - Get users by role
router.get('/users/role/:role', UserController.getUsersByRole);

module.exports = router;
