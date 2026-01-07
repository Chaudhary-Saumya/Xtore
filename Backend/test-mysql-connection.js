// Test MySQL connection and basic operations
const { testConnection } = require('./config/db');

async function testDatabase() {
  console.log('🧪 Testing MySQL Database Connection...\n');

  try {
    // Test connection
    console.log('1. Testing database connection...');
    const isConnected = await testConnection();
    
    if (!isConnected) {
      console.log('❌ Database connection failed!');
      console.log('\n🔧 Troubleshooting:');
      console.log('1. Make sure MySQL is running');
      console.log('2. Check your .env file credentials');
      console.log('3. Ensure database "Xtore" exists');
      return;
    }

    console.log('✅ Database connection successful!\n');

    // Test basic operations
    console.log('2. Testing basic database operations...');
    
    // Import models to test them
    const User = require('./models/User');
    const Product = require('./models/Product');
    const Blog = require('./models/Blog');

    // Test user operations
    console.log('   - Testing User model...');
    const userCount = await User.getUserCount();
    console.log(`   ✅ User model working - Total users: ${userCount}`);

    // Test product operations
    console.log('   - Testing Product model...');
    const productCount = await Product.getProductCount();
    console.log(`   ✅ Product model working - Total products: ${productCount}`);

    // Test blog operations
    console.log('   - Testing Blog model...');
    const blogCount = await Blog.getBlogCount();
    console.log(`   ✅ Blog model working - Total blogs: ${blogCount}`);

    console.log('\n🎉 All database operations working perfectly!\n');

    // Test admin user
    console.log('3. Testing admin user...');
    const adminUser = await User.getUserByEmail('admin@xtore.com');
    if (adminUser) {
      console.log('   ✅ Admin user found:');
      console.log(`   - Name: ${adminUser.name}`);
      console.log(`   - Email: ${adminUser.email}`);
      console.log(`   - Role: ${adminUser.role}`);
    } else {
      console.log('   ⚠️  Admin user not found. Run "npm run setup-db" to create it.');
    }

    console.log('\n📊 Database Summary:');
    console.log(`   Users: ${userCount}`);
    console.log(`   Products: ${productCount}`);
    console.log(`   Blogs: ${blogCount}`);

    console.log('\n✅ MySQL Migration Test Completed Successfully!');
    console.log('\n🚀 You can now:');
    console.log('1. Start the server: npm start');
    console.log('2. Open MySQL Workbench and connect to your database');
    console.log('3. View all tables and data visually');
    console.log('4. Test your API endpoints');

  } catch (error) {
    console.error('❌ Database test failed:', error.message);
    console.log('\n🔧 Possible solutions:');
    console.log('1. Check if MySQL service is running');
    console.log('2. Verify .env file credentials');
    console.log('3. Run: npm run setup-db');
    console.log('4. Check MySQL Workbench connection');
  }
}

// Run test if this file is executed directly
if (require.main === module) {
  testDatabase();
}

module.exports = { testDatabase };
