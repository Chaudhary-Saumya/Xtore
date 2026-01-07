const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

// Test configuration
let adminToken = '';
let testBlogId = null;

// Test functions
async function testBlogAPI() {
  console.log('🧪 Starting Blog API Tests...\n');

  try {
    // Step 1: Register/Login as admin
    await testAdminLogin();
    
    // Step 2: Create a blog
    await testCreateBlog();
    
    // Step 3: Get all blogs
    await testGetAllBlogs();
    
    // Step 4: Get blog by ID
    await testGetBlogById();
    
    // Step 5: Search blogs
    await testSearchBlogs();
    
    // Step 6: Update blog
    await testUpdateBlog();
    
    // Step 7: Get recent blogs
    await testGetRecentBlogs();
    
    // Step 8: Get blogs by creator
    await testGetBlogsByCreator();
    
    // Step 9: Delete blog
    await testDeleteBlog();
    
    console.log('✅ All tests completed successfully!');
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Test: Admin Login
async function testAdminLogin() {
  console.log('🔐 Testing Admin Login...');
  
  try {
    // First, let's register an admin user
    const registerResponse = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'Admin User',
      email: 'admin@xtore.com',
      password: 'admin123',
      role: 'Admin'
    });
    
    console.log('✅ Admin user registered:', registerResponse.data);
    
    // Then login
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'admin@xtore.com',
      password: 'admin123'
    });
    
    adminToken = loginResponse.data.token;
    console.log('✅ Admin logged in successfully\n');
  } catch (error) {
    if (error.response?.status === 400) {
      // User already exists, try to login
      const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
        email: 'admin@xtore.com',
        password: 'admin123'
      });
      
      adminToken = loginResponse.data.token;
      console.log('✅ Admin logged in (existing user)\n');
    } else {
      throw error;
    }
  }
}

// Test: Create Blog
async function testCreateBlog() {
  console.log('📝 Testing Create Blog...');
  
  const formData = new FormData();
  formData.append('name', 'My First Blog Post');
  formData.append('description', 'This is the content of my first blog post. It contains detailed information about our products and services.');
  
  // Note: In a real test, you would add an actual image file
  // formData.append('blog_image', imageFile);
  
  const response = await axios.post(`${BASE_URL}/blogs`, formData, {
    headers: {
      'Authorization': `Bearer ${adminToken}`,
      'Content-Type': 'multipart/form-data'
    }
  });
  
  testBlogId = response.data.data.id;
  console.log('✅ Blog created:', response.data.data);
  console.log('');
}

// Test: Get All Blogs
async function testGetAllBlogs() {
  console.log('📋 Testing Get All Blogs...');
  
  const response = await axios.get(`${BASE_URL}/blogs`);
  console.log('✅ All blogs retrieved:', response.data);
  console.log('');
}

// Test: Get Blog by ID
async function testGetBlogById() {
  console.log('🔍 Testing Get Blog by ID...');
  
  const response = await axios.get(`${BASE_URL}/blogs/${testBlogId}`);
  console.log('✅ Blog by ID retrieved:', response.data.data);
  console.log('');
}

// Test: Search Blogs
async function testSearchBlogs() {
  console.log('🔎 Testing Search Blogs...');
  
  const response = await axios.get(`${BASE_URL}/blogs/search?q=first`);
  console.log('✅ Search results:', response.data);
  console.log('');
}

// Test: Update Blog
async function testUpdateBlog() {
  console.log('✏️ Testing Update Blog...');
  
  const formData = new FormData();
  formData.append('name', 'Updated Blog Post Title');
  formData.append('description', 'This blog post has been updated with new content and improved information.');
  
  const response = await axios.put(`${BASE_URL}/blogs/${testBlogId}`, formData, {
    headers: {
      'Authorization': `Bearer ${adminToken}`,
      'Content-Type': 'multipart/form-data'
    }
  });
  
  console.log('✅ Blog updated:', response.data);
  console.log('');
}

// Test: Get Recent Blogs
async function testGetRecentBlogs() {
  console.log('🕒 Testing Get Recent Blogs...');
  
  const response = await axios.get(`${BASE_URL}/blogs/recent?limit=5`);
  console.log('✅ Recent blogs retrieved:', response.data);
  console.log('');
}

// Test: Get Blogs by Creator
async function testGetBlogsByCreator() {
  console.log('👤 Testing Get Blogs by Creator...');
  
  const response = await axios.get(`${BASE_URL}/blogs/creator/1`, {
    headers: {
      'Authorization': `Bearer ${adminToken}`
    }
  });
  
  console.log('✅ Blogs by creator retrieved:', response.data);
  console.log('');
}

// Test: Delete Blog
async function testDeleteBlog() {
  console.log('🗑️ Testing Delete Blog...');
  
  const response = await axios.delete(`${BASE_URL}/blogs/${testBlogId}`, {
    headers: {
      'Authorization': `Bearer ${adminToken}`
    }
  });
  
  console.log('✅ Blog deleted:', response.data);
  console.log('');
}

// Run tests if this file is executed directly
if (require.main === module) {
  testBlogAPI();
}

module.exports = { testBlogAPI };
