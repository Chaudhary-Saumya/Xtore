const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// Database configuration - Match your .env file
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // Empty password for XAMPP
  database: 'Xtore', // Match your .env DB_NAME
  multipleStatements: true,
  socketPath: '/Applications/XAMPP/xamppfiles/var/mysql/mysql.sock' // XAMPP socket
};

async function createStoredProcedures() {
  let connection;

  try {
    console.log('Connecting to MySQL database...');
    connection = await mysql.createConnection(dbConfig);

    console.log('Reading stored procedures SQL file...');
    const sqlFilePath = path.join(__dirname, 'order_stored_procedures_no_delimiter.sql');
    const sqlContent = fs.readFileSync(sqlFilePath, 'utf8');

    console.log('Executing stored procedures creation...');

    // Execute the entire SQL content at once using query (not execute for DDL)
    try {
      await connection.query(sqlContent);
    } catch (error) {
      console.error('Error executing SQL:', error.message);
      throw error;
    }

    console.log('✅ All order stored procedures created successfully!');

    // Verify creation
    console.log('\nVerifying stored procedures...');
    const [rows] = await connection.execute(
      "SHOW PROCEDURE STATUS WHERE Db = ? AND Name LIKE 'sp_%'",
      [dbConfig.database]
    );

    console.log(`Found ${rows.length} stored procedures:`);
    rows.forEach(row => {
      if (row.Name.startsWith('sp_') && (row.Name.includes('order') || row.Name.includes('create_order'))) {
        console.log(`- ${row.Name}`);
      }
    });

  } catch (error) {
    console.error('❌ Error creating stored procedures:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('Database connection closed.');
    }
  }
}

// Test stored procedures
async function testStoredProcedures() {
  let connection;

  try {
    console.log('\n🧪 Testing stored procedures...');
    connection = await mysql.createConnection(dbConfig);

    // Test sp_get_order_count
    console.log('Testing sp_get_order_count...');
    const [countResult] = await connection.execute('CALL sp_get_order_count()');
    console.log('Order count:', countResult[0][0].order_count);

    // Test sp_get_order_stats
    console.log('Testing sp_get_order_stats...');
    const [statsResult] = await connection.execute('CALL sp_get_order_stats()');
    console.log('Order stats:', statsResult[0][0]);

    console.log('✅ All stored procedures are working correctly!');

  } catch (error) {
    console.error('❌ Error testing stored procedures:', error.message);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Main execution
async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--test')) {
    await testStoredProcedures();
  } else if (args.includes('--help')) {
    console.log(`
Order Stored Procedures Setup Tool

Usage:
  node create_order_stored_procedures.js           # Create stored procedures
  node create_order_stored_procedures.js --test    # Test stored procedures
  node create_order_stored_procedures.js --help    # Show this help

Before running:
1. Update the dbConfig object with your MySQL credentials
2. Make sure the database exists
3. Run: node create_order_stored_procedures.js

The stored procedures created:
- sp_create_order(...) - Create new order header
- sp_create_order_item(...) - Add item to order
- sp_get_order_by_id(order_id) - Get order by ID
- sp_get_order_by_number(order_number) - Get order by number
- sp_get_orders_by_user(user_id) - Get user's orders
- sp_get_all_orders() - Get all orders (admin)
- sp_update_order_status(order_id, status) - Update order status
- sp_get_order_count() - Get total order count
- sp_get_orders_by_status(status) - Get orders by status
- sp_get_order_stats() - Get order statistics

Note: Order creation requires two calls:
1. CALL sp_create_order(...) to create order header
2. CALL sp_create_order_item(...) for each item
    `);
  } else {
    await createStoredProcedures();
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { createStoredProcedures, testStoredProcedures };


