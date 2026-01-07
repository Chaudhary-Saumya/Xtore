const db = require('../config/db');

// Create tbl_blog table
const createBlogTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS tbl_blog (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      blog_image TEXT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      created_by INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_by INTEGER,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (created_by) REFERENCES tbl_user(id),
      FOREIGN KEY (updated_by) REFERENCES tbl_user(id)
    )
  `;

  db.run(query, (err) => {
    if (err) {
      console.error('Error creating tbl_blog table:', err);
    } else {
      console.log('tbl_blog table created successfully');
    }
  });
};

// Run the table creation
createBlogTable();

module.exports = { createBlogTable };
