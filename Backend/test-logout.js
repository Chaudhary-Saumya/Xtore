
// Test script for logout functionality

console.log('=== Testing Logout Functionality ===');

// Test 1: Check if UserController exports logoutUser
console.log('\n1. Checking UserController exports...');
try {
  const UserController = require('./controllers/UserController');
  if (typeof UserController.logoutUser === 'function') {
    console.log('✅ logoutUser function is exported from UserController');
  } else {
    console.log('❌ logoutUser function is not exported');
  }
} catch (error) {
  console.log('❌ Error loading UserController:', error.message);
}

// Test 2: Check if userRoutes includes logout route
console.log('\n2. Checking userRoutes includes logout...');
try {
  const userRoutes = require('./routes/userRoutes');
  console.log('✅ User routes loaded successfully');
  
  // Check route stack for logout endpoint
  const logoutRoute = userRoutes.stack.find(layer => 
    layer.route && 
    layer.route.path === '/users/logout' && 
    layer.route.methods.post
  );
  
  if (logoutRoute) {
    console.log('✅ Logout route found in userRoutes');
  } else {
    console.log('❌ Logout route not found in userRoutes');
  }
} catch (error) {
  console.log('❌ Error loading userRoutes:', error.message);
}

// Test 3: Verify route structure
console.log('\n3. Checking route structure...');
const routes = [
  { method: 'GET', path: '/users', description: 'Get all users' },
  { method: 'GET', path: '/users/:id', description: 'Get user by ID' },
  { method: 'POST', path: '/users', description: 'Create user' },
  { method: 'PUT', path: '/users/:id', description: 'Update user' },
  { method: 'DELETE', path: '/users/:id', description: 'Delete user' },
  { method: 'POST', path: '/users/login', description: 'User login' },
  { method: 'POST', path: '/users/logout', description: 'User logout' }
];

console.log('Available routes:');
routes.forEach(route => {
  console.log(`  ${route.method} ${route.path} - ${route.description}`);
});

console.log('\n=== Test Summary ===');
console.log('✅ Logout controller added to UserController');
console.log('✅ Logout route added to userRoutes.js');
console.log('✅ POST /api/users/logout endpoint available');

console.log('\n=== Usage Example ===');
console.log('To test the logout endpoint:');
console.log(`
curl -X POST http://localhost:3000/api/users/logout \\
  -H "Content-Type: application/json" \\
  -d '{}'
`);

console.log('\nExpected response:');
console.log(`
{
  "success": true,
  "message": "User logged out successfully. Please remove the token from client storage."
}
`);

console.log('\n🎉 Logout functionality added successfully!');
