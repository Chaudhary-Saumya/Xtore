const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
require('dotenv').config();

// MySQL configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create database
const createDatabase = async () => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    await connection.execute(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'Xtore'}`);
    await connection.end();
    console.log('✅ Database created/verified successfully');
  } catch (error) {
    console.error('❌ Error creating database:', error.message);
    throw error;
  }
};

// Create tables
const createTables = async () => {
  try {
    const connection = await mysql.createConnection({
      ...dbConfig,
      database: process.env.DB_NAME || 'Xtore'
    });

    // Create tbl_user table
    const createUserTable = `
      CREATE TABLE IF NOT EXISTS tbl_user (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('Admin', 'User') DEFAULT 'User',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_role (role)
      ) ENGINE=InnoDB
    `;

    // Create tbl_product table
    const createProductTable = `
      CREATE TABLE IF NOT EXISTS tbl_product (
        id INT PRIMARY KEY AUTO_INCREMENT,
        product_name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        old_price DECIMAL(10,2),
        tag VARCHAR(255),
        product_code VARCHAR(255) UNIQUE NOT NULL,
        brand VARCHAR(255),
        image1 VARCHAR(255),
        image2 VARCHAR(255),
        image3 VARCHAR(255),
        image4 VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        created_by INT,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        updated_by INT,
        FOREIGN KEY (created_by) REFERENCES tbl_user(id) ON DELETE SET NULL,
        FOREIGN KEY (updated_by) REFERENCES tbl_user(id) ON DELETE SET NULL,
        INDEX idx_product_code (product_code),
        INDEX idx_tag (tag),
        INDEX idx_brand (brand),
        INDEX idx_created_by (created_by)
      ) ENGINE=InnoDB
    `;

    // Create tbl_blog table
    const createBlogTable = `
      CREATE TABLE IF NOT EXISTS tbl_blog (
        id INT PRIMARY KEY AUTO_INCREMENT,
        blog_image VARCHAR(255),
        name VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        created_by INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_by INT,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (created_by) REFERENCES tbl_user(id) ON DELETE CASCADE,
        FOREIGN KEY (updated_by) REFERENCES tbl_user(id) ON DELETE SET NULL,
        INDEX idx_created_by (created_by),
        INDEX idx_updated_by (updated_by)
      ) ENGINE=InnoDB
    `;

    await connection.execute(createUserTable);
    console.log('✅ Table tbl_user created successfully');

    await connection.execute(createProductTable);
    console.log('✅ Table tbl_product created successfully');

    await connection.execute(createBlogTable);
    console.log('✅ Table tbl_blog created successfully');

    await connection.end();
  } catch (error) {
    console.error('❌ Error creating tables:', error.message);
    throw error;
  }
};

// Insert default admin user
const insertDefaultAdmin = async () => {
  try {
    const connection = await mysql.createConnection({
      ...dbConfig,
      database: process.env.DB_NAME || 'Xtore'
    });

    // Check if admin already exists
    const [rows] = await connection.execute('SELECT id FROM tbl_user WHERE email = ?', ['admin@xtore.com']);
    
    if (rows.length === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await connection.execute(
        'INSERT INTO tbl_user (name, email, password, role) VALUES (?, ?, ?, ?)',
        ['Admin User', 'admin@xtore.com', hashedPassword, 'Admin']
      );
      console.log('✅ Default admin user created:');
      console.log('  Email: admin@xtore.com');
      console.log('  Password: admin123');
    } else {
      console.log('✅ Admin user already exists');
    }

    await connection.end();
  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
    throw error;
  }
};

// Run complete setup
const setupDatabase = async () => {
  console.log('🚀 Starting MySQL database setup...\n');
  
  try {
    await createDatabase();
    await createTables();
    await insertDefaultAdmin();
    console.log('\n🎉 Database setup completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Update your .env file with correct MySQL credentials');
    console.log('2. Start the server: npm start');
    console.log('3. Connect to MySQL Workbench using the credentials in .env');
  } catch (error) {
    console.error('\n❌ Database setup failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure MySQL is running');
    console.log('2. Check your credentials in .env file');
    console.log('3. Ensure you have permission to create databases');
  }
};

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = { setupDatabase };
