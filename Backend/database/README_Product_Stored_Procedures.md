# Product Management Stored Procedures

This document explains the conversion of ProductController.js to use MySQL stored procedures instead of direct SQL queries for better performance, security, and maintainability.

## 📋 Overview

All product-related database operations have been converted to use stored procedures. The Product model now calls stored procedures instead of executing raw SQL queries directly.

## 🔄 Changes Made

### 1. Product Model Updates (`Backend/models/Product.js`)

All methods in the Product class now use stored procedures:

| Method | Old Approach | New Approach |
|--------|-------------|--------------|
| `getAllProducts()` | `SELECT * FROM tbl_product` | `CALL sp_get_all_products()` |
| `getProductById(id)` | `SELECT * FROM tbl_product WHERE id = ?` | `CALL sp_get_product_by_id(?)` |
| `getProductByCode(code)` | `SELECT * FROM tbl_product WHERE product_code = ?` | `CALL sp_get_product_by_code(?)` |
| `createProduct(data, userId)` | `INSERT INTO tbl_product` | `CALL sp_create_product(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)` |
| `updateProduct(id, data, userId)` | Dynamic UPDATE query | `CALL sp_update_product(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)` |
| `deleteProduct(id)` | `DELETE FROM tbl_product` | `CALL sp_delete_product(?)` |
| `getProductsByTag(tag)` | `SELECT ... WHERE tag = ?` | `CALL sp_get_products_by_tag(?)` |
| `getProductsByBrand(brand)` | `SELECT ... WHERE brand = ?` | `CALL sp_get_products_by_brand(?)` |
| `searchProducts(query)` | `SELECT ... LIKE` | `CALL sp_search_products(?)` |
| `getFeaturedProducts(limit)` | `SELECT ... LIMIT` | `CALL sp_get_featured_products(?)` |
| `getProductCount()` | `SELECT COUNT(*)` | `CALL sp_get_product_count()` |
| `getAllTagsWithCount()` | Complex aggregation | `CALL sp_get_all_tags_with_count()` |
| `getAllBrandsWithCount()` | Complex aggregation | `CALL sp_get_all_brands_with_count()` |

### 2. Controller Updates (`Backend/controllers/ProductController.js`)

- Updated `getAllTags()` and `getAllBrands()` functions to use new stored procedures
- Removed unused `authenticateToken` and `requireAdmin` exports

## 🗄️ Stored Procedures Created

### File: `product_stored_procedures.sql`

Execute this file in MySQL Workbench to create all stored procedures.

#### Available Stored Procedures:

1. **`sp_get_all_products()`**
   - Returns all products with creator/updater names
   - Returns: id, name, description, price, old_price, tag, product_code, brand, images, timestamps, user names

2. **`sp_get_product_by_id(product_id INT)`**
   - Get specific product by ID
   - Parameters: product_id
   - Returns: Single product record with user info

3. **`sp_get_product_by_code(product_code VARCHAR(255))`**
   - Get product by product code
   - Parameters: product_code
   - Returns: Single product record

4. **`sp_create_product(name, desc, price, old_price, tag, code, brand, img1-4, created_by)`**
   - Create new product
   - Parameters: All product fields + created_by user ID
   - Returns: Created product information

5. **`sp_update_product(id, name, desc, price, old_price, tag, code, brand, img1-4, updated_by)`**
   - Update product information
   - Parameters: product_id + all fields (NULL for unchanged)
   - Uses dynamic SQL to handle optional updates
   - Returns: affected_rows count

6. **`sp_delete_product(product_id INT)`**
   - Delete product by ID
   - Parameters: product_id
   - Returns: affected_rows count

7. **`sp_get_products_by_tag(tag VARCHAR(255))`**
   - Get products by tag
   - Parameters: tag
   - Returns: Products with specified tag

8. **`sp_get_products_by_brand(brand VARCHAR(255))`**
   - Get products by brand
   - Parameters: brand
   - Returns: Products with specified brand

9. **`sp_search_products(search_query VARCHAR(255))`**
   - Search products by name, description, brand, or tag
   - Parameters: search_query (with wildcards)
   - Returns: Matching products

10. **`sp_get_featured_products(limit INT)`**
    - Get recent products (featured)
    - Parameters: limit (default 10)
    - Returns: Most recent products

11. **`sp_get_product_count()`**
    - Get total product count
    - Returns: product_count

12. **`sp_get_all_tags_with_count()`**
    - Get all unique tags with product counts
    - Returns: tag, count pairs ordered by count

13. **`sp_get_all_brands_with_count()`**
    - Get all unique brands with product counts
    - Returns: brand, count pairs ordered by count

## 🚀 Setup Instructions

### 1. Execute Stored Procedures in MySQL Workbench

```sql
-- Open MySQL Workbench
-- Connect to your database
-- Open: Backend/database/product_stored_procedures.sql
-- Execute the entire file (Ctrl+Shift+Enter)
```

### 2. Alternative: Use the Setup Script

```bash
cd Backend/database
node create_product_stored_procedures.js
```

### 3. Test the Setup

```bash
# Test stored procedures creation and functionality
node create_product_stored_procedures.js --test
```

### 4. Verify Installation

```sql
-- Check if stored procedures were created
SHOW PROCEDURE STATUS WHERE Db = 'your_database_name' AND Name LIKE 'sp_%';

-- Test a stored procedure
CALL sp_get_product_count();
CALL sp_get_all_products();
```

## 🔧 Configuration

Update database credentials in `create_product_stored_procedures.js`:

```javascript
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // Empty for XAMPP
  database: 'Xtore',
  multipleStatements: true,
  socketPath: '/Applications/XAMPP/xamppfiles/var/mysql/mysql.sock' // XAMPP socket
};
```

## 📊 Performance Benefits

- **Pre-compiled queries**: Stored procedures are pre-compiled and optimized
- **Reduced network traffic**: Multiple operations can be combined
- **Better security**: SQL injection prevention through parameterized queries
- **Centralized logic**: All product-related database logic in one place
- **Easier maintenance**: Changes to queries don't require application deployment
- **Complex aggregations**: Tags and brands with counts efficiently handled in database

## 🧪 Testing

The application will work exactly the same as before, but now uses stored procedures under the hood. All existing API endpoints remain unchanged:

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `GET /api/products/tag/:tag` - Get products by tag
- `GET /api/products/brand/:brand` - Get products by brand
- `GET /api/products/search?q=query` - Search products
- `GET /api/products/tags` - Get all tags with counts
- `GET /api/products/brands` - Get all brands with counts

## 🔍 Troubleshooting

### Common Issues:

1. **Stored procedure not found error**
   - Ensure you've executed the `product_stored_procedures.sql` file
   - Check that you're connected to the correct database

2. **Permission denied**
   - Ensure your MySQL user has CREATE PROCEDURE and EXECUTE privileges
   - Grant permissions: `GRANT ALL PRIVILEGES ON Xtore.* TO 'user'@'localhost';`

3. **Syntax errors**
   - Make sure you're using MySQL 5.7+ or MariaDB 10.0+
   - Check for any MySQL version-specific syntax issues

### Debug Commands:

```sql
-- Check stored procedure status
SHOW PROCEDURE STATUS WHERE Name LIKE 'sp_%';

-- View stored procedure definition
SHOW CREATE PROCEDURE sp_get_all_products;

-- Check MySQL version
SELECT VERSION();
```

## 📝 Notes

- Image handling remains in Node.js application layer
- File upload validation and processing stays in the controller
- Error handling is maintained in the Node.js application layer
- The API responses remain identical to the previous implementation
- Dynamic updates in `sp_update_product` handle NULL values for optional fields
- Tags and brands aggregation moved to database for better performance


