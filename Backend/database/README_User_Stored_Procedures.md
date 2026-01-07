# User Management Stored Procedures

This document explains the conversion of UserController.js to use MySQL stored procedures instead of direct SQL queries for better performance, security, and maintainability.

## 📋 Overview

All user-related database operations have been converted to use stored procedures. The User model now calls stored procedures instead of executing raw SQL queries directly.

## 🔄 Changes Made

### 1. User Model Updates (`Backend/models/User.js`)

All methods in the User class now use stored procedures:

| Method | Old Approach | New Approach |
|--------|-------------|--------------|
| `getAllUsers()` | `SELECT * FROM tbl_user` | `CALL sp_get_all_users()` |
| `getUserById(id)` | `SELECT * FROM tbl_user WHERE id = ?` | `CALL sp_get_user_by_id(?)` |
| `getUserByEmail(email)` | `SELECT * FROM tbl_user WHERE email = ?` | `CALL sp_get_user_by_email(?)` |
| `createUser(data)` | `INSERT INTO tbl_user` | `CALL sp_create_user(?, ?, ?, ?)` |
| `updateUser(id, data)` | Dynamic UPDATE query | `CALL sp_update_user(?, ?, ?, ?, ?)` |
| `deleteUser(id)` | `DELETE FROM tbl_user` | `CALL sp_delete_user(?)` |
| `getUserCount()` | `SELECT COUNT(*)` | `CALL sp_get_user_count()` |
| `searchUsers(query)` | `SELECT ... LIKE` | `CALL sp_search_users(?)` |
| `getUsersByRole(role)` | `SELECT ... WHERE role = ?` | `CALL sp_get_users_by_role(?)` |

### 2. Password Handling

Password hashing remains in Node.js using bcrypt since stored procedures cannot perform bcrypt hashing. The stored procedures receive pre-hashed passwords.

## 🗄️ Stored Procedures Created

### File: `user_stored_procedures.sql`

Execute this file in MySQL Workbench to create all stored procedures.

#### Available Stored Procedures:

1. **`sp_get_all_users()`**
   - Returns all users ordered by creation date
   - Returns: id, name, email, role, created_at, updated_at

2. **`sp_get_user_by_id(user_id INT)`**
   - Get specific user by ID
   - Parameters: user_id
   - Returns: Single user record

3. **`sp_get_user_by_email(email VARCHAR(255))`**
   - Get user by email (used for login)
   - Parameters: email
   - Returns: User with password for verification

4. **`sp_create_user(name, email, password, role)`**
   - Create new user
   - Parameters: name, email, password (hashed), role
   - Returns: new user_id and user info

5. **`sp_update_user(user_id, name, email, password, role)`**
   - Update user information
   - Parameters: user_id, name, email, password (hashed), role
   - Handles NULL values for optional fields
   - Returns: affected_rows count

6. **`sp_delete_user(user_id INT)`**
   - Delete user by ID
   - Parameters: user_id
   - Returns: affected_rows count

7. **`sp_get_user_count()`**
   - Get total user count
   - Returns: user_count

8. **`sp_search_users(search_query VARCHAR(255))`**
   - Search users by name or email
   - Parameters: search_query (with wildcards)
   - Returns: Matching users ordered by creation date

9. **`sp_get_users_by_role(role VARCHAR(50))`**
   - Get users by role
   - Parameters: role
   - Returns: Users with specified role

## 🚀 Setup Instructions

### 1. Execute Stored Procedures in MySQL Workbench

```sql
-- Open MySQL Workbench
-- Connect to your database
-- Open: Backend/database/user_stored_procedures.sql
-- Execute the entire file (Ctrl+Shift+Enter)
```

### 2. Alternative: Use the Setup Script

```bash
cd Backend/database
node create_user_stored_procedures.js
```

### 3. Test the Setup

```bash
# Test stored procedures creation and functionality
node create_user_stored_procedures.js --test
```

### 4. Verify Installation

```sql
-- Check if stored procedures were created
SHOW PROCEDURE STATUS WHERE Db = 'your_database_name';

-- Test a stored procedure
CALL sp_get_user_count();
```

## 🔧 Configuration

Update database credentials in `create_user_stored_procedures.js`:

```javascript
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'xtore_db',
  multipleStatements: true
};
```

## 📊 Performance Benefits

- **Pre-compiled queries**: Stored procedures are pre-compiled and optimized
- **Reduced network traffic**: Multiple operations can be combined
- **Better security**: SQL injection prevention through parameterized queries
- **Centralized logic**: All user-related database logic in one place
- **Easier maintenance**: Changes to queries don't require application deployment

## 🧪 Testing

The application will work exactly the same as before, but now uses stored procedures under the hood. All existing API endpoints remain unchanged:

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `POST /api/users/login` - User login
- `GET /api/users/search?q=query` - Search users
- `GET /api/users/role/:role` - Get users by role

## 🔍 Troubleshooting

### Common Issues:

1. **Stored procedure not found error**
   - Ensure you've executed the `user_stored_procedures.sql` file
   - Check that you're connected to the correct database

2. **Permission denied**
   - Ensure your MySQL user has CREATE PROCEDURE and EXECUTE privileges
   - Grant permissions: `GRANT ALL PRIVILEGES ON your_database.* TO 'user'@'localhost';`

3. **Syntax errors**
   - Make sure you're using MySQL 5.7+ or MariaDB 10.0+
   - Check for any MySQL version-specific syntax issues

### Debug Commands:

```sql
-- Check stored procedure status
SHOW PROCEDURE STATUS WHERE Name LIKE 'sp_%';

-- View stored procedure definition
SHOW CREATE PROCEDURE sp_get_all_users;

-- Check MySQL version
SELECT VERSION();
```

## 📝 Notes

- Password verification (`verifyPassword`) remains in Node.js since bcrypt cannot be executed in stored procedures
- All datetime fields automatically use MySQL's `NOW()` function for consistency
- Error handling is maintained in the Node.js application layer
- The API responses remain identical to the previous implementation
