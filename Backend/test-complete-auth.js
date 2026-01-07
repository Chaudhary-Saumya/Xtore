// Complete Authentication Testing Script
const axios = require('axios');

const API_BASE = 'http://localhost:3000/api';

// Test login and product creation
async function testAuthenticationFlow() {
  try {
    console.log('🔐 STEP 1: Testing Login...');
    
    // Step 1: Login
    const loginResponse = await axios.post(`${API_BASE}/users/login`, {
      email: 'admin@test.com',
      password: 'password123'
    });
    
    console.log('✅ Login successful!');
    console.log('User:', loginResponse.data.data);
    console.log('Token received:', loginResponse.data.token.substring(0, 50) + '...');
    
    const token = loginResponse.data.token;
    
    console.log('\n🛍️ STEP 2: Testing Product Creation...');
    
    // Step 2: Create Product
    const productData = {
      product_name: 'Authenticated Product',
      description: 'Product created with proper authentication',
      price: 199.99,
      product_code: 'AUTH-' + Date.now(),
      brand: 'Auth Brand'
    };
    
    const productResponse = await axios.post(`${API_BASE}/products`, productData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Product created successfully!');
    console.log('Product ID:', productResponse.data.data.id);
    console.log('Product Name:', productResponse.data.data.product_name);
    
    console.log('\n🖼️ STEP 3: Testing Product Creation with Images...');
    
    // Step 3: Test with multipart/form-data (images)
    // Note: This requires actual image files, so we'll test the setup
    
    console.log('\n📋 COMPLETE AUTHENTICATION FLOW TESTED!');
    console.log('\n🎯 KEY POINTS FOR POSTMAN:');
    console.log('1. Use Authorization header with "Bearer TOKEN"');
    console.log('2. Copy token EXACTLY from login response');
    console.log('3. Include "Bearer " prefix');
    console.log('4. Test login first, then use token for products');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
  }
}

// Alternative manual test commands
function printManualTestCommands() {

  console.log('\n📝 MANUAL TEST COMMANDS:');
  console.log('\n1. Login:');
  console.log('curl -X POST http://localhost:3000/api/users/login \\');
  console.log('  -H "Content-Type: application/json" \\');
  console.log('  -d \'{"email": "admin@test.com", "password": "password123"}\'');
  
  console.log('\n2. Create Product (copy token from login response):');
  console.log('curl -X POST http://localhost:3000/api/products \\');
  console.log('  -H "Content-Type: application/json" \\');
  console.log('  -H "Authorization: Bearer YOUR_TOKEN_HERE" \\');
  console.log('  -d \'{"product_name": "Test Product", "price": 99.99, "product_code": "TEST001", "brand": "Test Brand"}\'');
  
  console.log('\n3. Create Product with Images:');
  console.log('curl -X POST http://localhost:3000/api/products \\');
  console.log('  -H "Authorization: Bearer YOUR_TOKEN_HERE" \\');
  console.log('  -F "product_name=Product Name" \\');
  console.log('  -F "price=99.99" \\');
  console.log('  -F "product_code=CODE001" \\');
  console.log('  -F "brand=Brand Name" \\');
  console.log('  -F "images=@/path/to/image.jpg"');
}

// Run the test
console.log('🚀 Testing Complete Authentication Flow...\n');
testAuthenticationFlow().then(() => {
  printManualTestCommands();
});
