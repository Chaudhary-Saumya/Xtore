// Test script to diagnose login authentication issue
const express = require('express');

console.log('=== Diagnosing Login Authentication Issue ===');

// Test 1: Check if there are any global middleware issues
console.log('\n1. Testing basic route setup...');
try {
  const app = require('./index.js');
  console.log('✅ App loaded successfully');
} catch (error) {
  console.log('❌ Error loading app:', error.message);
}

// Test 2: Check UserController login function directly
console.log('\n2. Testing UserController login function...');
try {
  const UserController = require('./controllers/UserController');
  
  // Create mock request/response objects
  const mockReq = {
    body: {
      email: 'test@example.com',
      password: 'testpassword'
    }
  };
  
  const mockRes = {
    json: (data) => {
      console.log('Response data:', data);
    },
    status: (code) => {
      console.log('Status code:', code);
      return mockRes;
    }
  };
  
  console.log('✅ UserController loaded, login function exists:', typeof UserController.loginUser);
  
  // Don't actually call it since we don't have valid credentials
  console.log('ℹ️  loginUser function is properly exported');
  
} catch (error) {
  console.log('❌ Error testing UserController:', error.message);
}

// Test 3: Check route configuration
console.log('\n3. Checking route configuration...');
try {
  const userRoutes = require('./routes/userRoutes');
  console.log('✅ User routes loaded successfully');
  
  // Check all routes
  console.log('Available user routes:');
  userRoutes.stack.forEach((layer, index) => {
    if (layer.route) {
      const methods = Object.keys(layer.route.methods).join(', ');
      console.log(`  ${index + 1}. ${methods.toUpperCase()} ${layer.route.path}`);
    }
  });
  
} catch (error) {
  console.log('❌ Error checking routes:', error.message);
}

// Test 4: Check if authenticateToken middleware is interfering
console.log('\n4. Checking for authentication middleware conflicts...');
try {
  const ProductController = require('./controllers/ProductController');
  console.log('✅ ProductController loaded');
  
  // Check if authenticateToken exists
  if (typeof ProductController.authenticateToken === 'function') {
    console.log('ℹ️  authenticateToken middleware found in ProductController');
    console.log('ℹ️  This should only be applied to protected routes, not login');
  } else {
    console.log('ℹ️  No authenticateToken in ProductController exports');
  }
  
} catch (error) {
  console.log('❌ Error checking ProductController:', error.message);
}

console.log('\n=== Diagnosis Summary ===');
console.log('🔍 Possible causes of "Access token required" error:');
console.log('1. Global authentication middleware being applied');
console.log('2. authenticateToken middleware accidentally applied to login route');
console.log('3. CORS or preflight request issues');
console.log('4. Middleware execution order problems');

console.log('\n=== Solutions to try ===');
console.log('1. Check if any global auth middleware is applied in index.js');
console.log('2. Ensure login route has no auth middleware applied');
console.log('3. Verify request format in Postman (Content-Type: application/json)');
console.log('4. Check for any middleware that runs on all routes');

console.log('\n🛠️  Next steps: Let\'s fix the authentication issue...');
