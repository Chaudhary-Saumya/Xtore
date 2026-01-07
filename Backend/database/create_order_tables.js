const { pool } = require('../config/db');

const createOrderTables = async () => {
  try {
    console.log('🚀 Creating order tables...');
    
    // Create orders table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS tbl_order (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_number VARCHAR(100) UNIQUE NOT NULL,
        user_id INT NULL,
        customer_name VARCHAR(255) NOT NULL,
        customer_email VARCHAR(255) NOT NULL,
        customer_phone VARCHAR(50) NULL,
        
        shipping_address TEXT NOT NULL,
        shipping_city VARCHAR(100) NOT NULL,
        shipping_postcode VARCHAR(20) NOT NULL,
        shipping_country VARCHAR(100) DEFAULT 'United Kingdom',
        
        billing_address TEXT NULL,
        billing_city VARCHAR(100) NULL,
        billing_postcode VARCHAR(20) NULL,
        billing_country VARCHAR(100) NULL,
        
        shipping_method VARCHAR(50) DEFAULT 'standard',
        payment_method VARCHAR(50) DEFAULT 'cash_on_delivery',
        
        subtotal DECIMAL(10, 2) NOT NULL,
        shipping_cost DECIMAL(10, 2) DEFAULT 0,
        tax DECIMAL(10, 2) DEFAULT 0,
        total DECIMAL(10, 2) NOT NULL,
        
        notes TEXT NULL,
        status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
        
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        
        INDEX idx_user_id (user_id),
        INDEX idx_order_number (order_number),
        INDEX idx_status (status),
        INDEX idx_customer_email (customer_email),
        INDEX idx_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✅ tbl_order table created successfully');
    
    // Create order items table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS tbl_order_item (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        product_id INT NULL,
        product_name VARCHAR(255) NOT NULL,
        product_code VARCHAR(100) NULL,
        quantity INT NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        total DECIMAL(10, 2) NOT NULL,
        
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        
        INDEX idx_order_id (order_id),
        INDEX idx_product_id (product_id),
        
        FOREIGN KEY (order_id) REFERENCES tbl_order(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✅ tbl_order_item table created successfully');
    
    console.log('\n🎉 Order tables created successfully!');
    console.log('Tables: tbl_order, tbl_order_item');
    
  } catch (error) {
    console.error('❌ Error creating order tables:', error.message);
    throw error;
  }
};

// Run if executed directly
if (require.main === module) {
  createOrderTables()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

module.exports = createOrderTables;

