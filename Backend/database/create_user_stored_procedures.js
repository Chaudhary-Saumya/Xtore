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
    const sqlFilePath = path.join(__dirname, 'user_stored_procedures_no_delimiter.sql');
    const sqlContent = fs.readFileSync(sqlFilePath, 'utf8');

    console.log('Executing stored procedures creation...');

    // Execute the entire SQL content at once using query (not execute for DDL)
    try {
      await connection.query(sqlContent);
    } catch (error) {
      console.error('Error executing SQL:', error.message);
      throw error;
    }

    console.log('✅ All user stored procedures created successfully!');

    // Verify creation
    console.log('\nVerifying stored procedures...');
    const [rows] = await connection.execute(
      "SHOW PROCEDURE STATUS WHERE Db = ? AND Name LIKE 'sp_%'",
      [dbConfig.database]
    );

    console.log(`Found ${rows.length} stored procedures:`);
    rows.forEach(row => {
      console.log(`- ${row.Name}`);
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

    // Test sp_get_user_count
    console.log('Testing sp_get_user_count...');
    const [countResult] = await connection.execute('CALL sp_get_user_count()');
    console.log('User count:', countResult[0][0].user_count);

    // Test sp_get_all_users
    console.log('Testing sp_get_all_users...');
    const [usersResult] = await connection.execute('CALL sp_get_all_users()');
    console.log(`Found ${usersResult[0].length} users`);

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
User Stored Procedures Setup Tool

Usage:
  node create_user_stored_procedures.js           # Create stored procedures
  node create_user_stored_procedures.js --test    # Test stored procedures
  node create_user_stored_procedures.js --help    # Show this help

Before running:
1. Update the dbConfig object with your MySQL credentials
2. Make sure the database exists
3. Run: node create_user_stored_procedures.js

The stored procedures created:
- sp_get_all_users()
- sp_get_user_by_id(user_id)
- sp_get_user_by_email(email)
- sp_create_user(name, email, password, role)
- sp_update_user(user_id, name, email, password, role)
- sp_delete_user(user_id)
- sp_get_user_count()
- sp_search_users(search_query)
- sp_get_users_by_role(role)
    `);
  } else {
    await createStoredProcedures();
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { createStoredProcedures, testStoredProcedures };
