# Order Management Stored Procedures

This document explains the conversion of OrderController.js to use MySQL stored procedures instead of direct SQL queries for better performance, security, and maintainability.

## 📋 Overview

All order-related database operations have been converted to use stored procedures. The Order model now calls stored procedures instead of executing raw SQL queries directly.

## 🔄 Changes Made

### 1. Order Model Updates (`Backend/models/Order.js`)

All methods in the Order class now use stored procedures:

| Method | Old Approach | New Approach |
|--------|-------------|--------------|
| `createOrder(orderData)` | Complex transaction with raw SQL | `CALL sp_create_order(...)` + `CALL sp_create_order_item(...)` |
| `getOrderById(orderId)` | `SELECT *` + separate items query | `CALL sp_get_order_by_id(?)` |
| `getOrderByNumber(orderNumber)` | `SELECT *` + separate items query | `CALL sp_get_order_by_number(?)` |
| `getOrdersByUser(userId)` | `SELECT *` + Promise.all for items | `CALL sp_get_orders_by_user(?)` |
| `getAllOrders()` | `SELECT *` + Promise.all for items | `CALL sp_get_all_orders()` |
| `updateOrderStatus(orderId, status)` | `UPDATE tbl_order` | `CALL sp_update_order_status(?, ?)` |
| `getOrderCount()` | `SELECT COUNT(*)` | `CALL sp_get_order_count()` |
| `getOrdersByStatus(status)` | `SELECT * WHERE status = ?` | `CALL sp_get_orders_by_status(?)` |
| `getOrderStats()` | Complex aggregation query | `CALL sp_get_order_stats()` |

## 🗄️ Stored Procedures Created

### File: `order_stored_procedures.sql`

Execute this file in MySQL Workbench to create all stored procedures.

#### Available Stored Procedures:

1. **`sp_create_order(...)`** - Create new order header
   - Parameters: All order fields (user_id, customer info, addresses, totals, etc.)
   - Returns: order_id and order_number

2. **`sp_create_order_item(order_id, product_id, name, code, qty, price, total)`** - Add item to order
   - Parameters: order_id + item details
   - Returns: item_id

3. **`sp_get_order_by_id(order_id INT)`** - Get order by ID with items
   - Parameters: order_id
   - Returns: Order header + all order items

4. **`sp_get_order_by_number(order_number VARCHAR)`** - Get order by order number
   - Parameters: order_number
   - Returns: Order header + all order items

5. **`sp_get_orders_by_user(user_id INT)`** - Get user's orders with items
   - Parameters: user_id
   - Returns: All user's orders + all their items (grouped by application)

6. **`sp_get_all_orders()`** - Get all orders with items (Admin)
   - Returns: All orders + all their items (grouped by application)

7. **`sp_update_order_status(order_id INT, status VARCHAR)`** - Update order status
   - Parameters: order_id, status
   - Returns: affected_rows count

8. **`sp_get_order_count()`** - Get total order count
   - Returns: order_count

9. **`sp_get_orders_by_status(status VARCHAR)`** - Get orders by status
   - Parameters: status
   - Returns: Orders with specified status + their items

10. **`sp_get_order_stats()`** - Get order statistics
    - Returns: total_orders, pending_orders, shipped_orders, delivered_orders, total_revenue, average_order_value

## 🚀 Setup Instructions

### 1. Execute Stored Procedures in MySQL Workbench

```sql
-- Open MySQL Workbench
-- Connect to your database
-- Open: Backend/database/order_stored_procedures.sql
-- Execute the entire file (Ctrl+Shift+Enter)
```

### 2. Alternative: Use the Setup Script

```bash
cd Backend/database
node create_order_stored_procedures.js
```

### 3. Test the Setup

```bash
# Test stored procedures creation and functionality
node create_order_stored_procedures.js --test
```

### 4. Verify Installation

```sql
-- Check if stored procedures were created
SHOW PROCEDURE STATUS WHERE Db = 'your_database_name' AND Name LIKE 'sp_%';

-- Test a stored procedure
CALL sp_get_order_count();
CALL sp_get_order_stats();
```

## 🔧 Configuration

Update database credentials in `create_order_stored_procedures.js`:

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

- **Transaction Management**: Order creation uses proper database transactions
- **Pre-compiled queries**: Stored procedures are pre-compiled and optimized
- **Reduced network traffic**: Multiple operations can be combined
- **Better security**: SQL injection prevention through parameterized queries
- **Centralized logic**: All order-related database logic in one place
- **Easier maintenance**: Changes to queries don't require application deployment
- **Statistics aggregation**: Order statistics efficiently calculated in database

## 🧪 Testing

The application will work exactly the same as before, but now uses stored procedures under the hood. All existing API endpoints remain unchanged:

- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders/number/:order_number` - Get order by number
- `GET /api/orders/my` - Get user's orders
- `GET /api/orders` - Get all orders (Admin)
- `PUT /api/orders/:id/status` - Update order status (Admin)

## 🔍 Troubleshooting

### Common Issues:

1. **Stored procedure not found error**
   - Ensure you've executed the `order_stored_procedures.sql` file
   - Check that you're connected to the correct database

2. **Permission denied**
   - Ensure your MySQL user has CREATE PROCEDURE and EXECUTE privileges
   - Grant permissions: `GRANT ALL PRIVILEGES ON Xtore.* TO 'user'@'localhost';`

3. **Transaction errors during order creation**
   - Ensure both `tbl_order` and `tbl_order_item` tables exist
   - Check foreign key constraints are properly set up

### Debug Commands:

```sql
-- Check stored procedure status
SHOW PROCEDURE STATUS WHERE Name LIKE 'sp_%';

-- View stored procedure definition
SHOW CREATE PROCEDURE sp_create_order;

-- Check table structure
DESCRIBE tbl_order;
DESCRIBE tbl_order_item;

-- Check MySQL version
SELECT VERSION();
```

## 📝 Notes

- **Order Creation**: Requires two-step process - create order header, then add items
- **Transaction Safety**: Order creation uses database transactions for consistency
- **Item Management**: Order items are inserted individually for better error handling
- **User Authentication**: Still handled in application layer (JWT verification)
- **Order Numbers**: Generated uniquely using timestamp + random number
- **Data Validation**: Input validation remains in the application layer
- **Error Handling**: Maintained in the Node.js application layer

## 🔄 Order Creation Flow

```
1. Application validates order data
2. CALL sp_create_order(...) - Creates order header
3. For each item: CALL sp_create_order_item(...) - Adds order items
4. Transaction commits or rolls back on error
5. Order confirmation returned to user
```

This ensures data consistency and provides better error recovery compared to the previous single large INSERT statement.


