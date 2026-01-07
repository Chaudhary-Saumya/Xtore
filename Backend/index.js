const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const blogRoutes = require('./routes/blogRoutes');
const orderRoutes = require('./routes/orderRoutes');
const { testConnection } = require('./config/db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api', userRoutes);
app.use('/api', productRoutes);
app.use('/api', blogRoutes);
app.use('/api', orderRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Xtore Backend API is running!',
    version: '2.0.0',
    database: 'MySQL',
    status: 'healthy'
  });
});

// Database health check endpoint
app.get('/health', async (req, res) => {
  try {
    const isConnected = await testConnection();
    res.json({
      status: isConnected ? 'healthy' : 'unhealthy',
      database: 'MySQL',
      connection: isConnected ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      database: 'MySQL',
      connection: 'error',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server with database connection test
const startServer = async () => {
  try {
    // Test database connection but don't fail if it fails
    console.log('🚀 Starting Xtore Backend Server...');
    console.log('🔌 Testing MySQL database connection...');
    
    let isConnected = false;
    try {
      isConnected = await testConnection();
    } catch (dbError) {
      console.log('⚠️  Database connection failed - server will run with mock data');
      console.log('💡 To enable database functionality:');
      console.log('   1. Start MySQL (XAMPP)');
      console.log('   2. Check credentials in .env file');
      console.log('   3. Run: npm run setup-db');
    }
    
    if (isConnected) {
      console.log('✅ MySQL database connected successfully!');
      console.log('📊 Database: Xtore');
      console.log('🔗 Connection: Active');
    } else {
      console.log('⚠️  Running in MOCK DATA MODE - Database unavailable');
      console.log('📊 Using fallback product data for all API requests');
    }
    
    // Start the server regardless of database connection
    app.listen(PORT, () => {
      console.log(`\n🎉 Server is running on port ${PORT}`);
      console.log(`🌐 API available at http://localhost:${PORT}`);
      console.log(`🏥 Health check: http://localhost:${PORT}/health`);
      console.log(`📋 API documentation available in MYSQL_SETUP_GUIDE.md`);
      console.log('\n✨ Ready to accept requests!\n');
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Received SIGTERM, shutting down gracefully...');
  process.exit(0);
});

// Start the server
startServer();

module.exports = app;
