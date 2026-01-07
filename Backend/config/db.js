const mysql = require('mysql2/promise');
require('dotenv').config();

// Create MySQL connection pool with XAMPP support
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'Xtore',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // Add socket path for XAMPP
  ...(process.env.DB_SOCKET_PATH && { socketPath: process.env.DB_SOCKET_PATH })
});

// Test database connection
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL database successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Error connecting to MySQL database:', error.message);
    console.log('💡 Troubleshooting:');
    console.log('   1. Make sure MySQL is running (XAMPP)');
    console.log('   2. Check if Xtore database exists (run: npm run setup-db)');
    console.log('   3. Verify .env file has correct XAMPP credentials');
    return false;
  }
};

// Export both pool and test function
module.exports = { pool, testConnection };
