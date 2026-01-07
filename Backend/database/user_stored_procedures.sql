-- =============================================
-- User Management Stored Procedures
-- =============================================
-- Execute this file in MySQL Workbench to create all stored procedures

DELIMITER //

-- =============================================
-- 1. Get All Users
-- =============================================
CREATE PROCEDURE sp_get_all_users()
BEGIN
    SELECT id, name, email, role, created_at, updated_at
    FROM tbl_user
    ORDER BY created_at DESC;
END //

-- =============================================
-- 2. Get User by ID
-- =============================================
CREATE PROCEDURE sp_get_user_by_id(IN p_user_id INT)
BEGIN
    SELECT id, name, email, role, created_at, updated_at
    FROM tbl_user
    WHERE id = p_user_id;
END //

-- =============================================
-- 3. Get User by Email (for login)
-- =============================================
CREATE PROCEDURE sp_get_user_by_email(IN p_email VARCHAR(255))
BEGIN
    SELECT id, name, email, password, role, created_at, updated_at
    FROM tbl_user
    WHERE email = p_email;
END //

-- =============================================
-- 4. Create New User
-- =============================================
CREATE PROCEDURE sp_create_user(
    IN p_name VARCHAR(255),
    IN p_email VARCHAR(255),
    IN p_password VARCHAR(255),
    IN p_role VARCHAR(50)
)
BEGIN
    DECLARE new_user_id INT;

    INSERT INTO tbl_user (name, email, password, role)
    VALUES (p_name, p_email, p_password, p_role);

    SET new_user_id = LAST_INSERT_ID();

    -- Return the created user info
    SELECT new_user_id as user_id, p_name as name, p_email as email, p_role as role;
END //

-- =============================================
-- 5. Update User
-- =============================================
CREATE PROCEDURE sp_update_user(
    IN p_user_id INT,
    IN p_name VARCHAR(255),
    IN p_email VARCHAR(255),
    IN p_password VARCHAR(255),
    IN p_role VARCHAR(50)
)
BEGIN
    DECLARE affected_rows INT DEFAULT 0;

    -- Build dynamic update query
    SET @update_query = 'UPDATE tbl_user SET ';
    SET @update_fields = '';

    IF p_name IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'name = "', p_name, '", ');
    END IF;

    IF p_email IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'email = "', p_email, '", ');
    END IF;

    IF p_password IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'password = "', p_password, '", ');
    END IF;

    IF p_role IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'role = "', p_role, '", ');
    END IF;

    -- Remove trailing comma and space
    SET @update_fields = TRIM(TRAILING ', ' FROM @update_fields);

    -- Add WHERE clause and updated_at
    SET @update_query = CONCAT(
        @update_query,
        @update_fields,
        ', updated_at = NOW() WHERE id = ',
        p_user_id
    );

    -- Execute the dynamic query
    PREPARE stmt FROM @update_query;
    EXECUTE stmt;
    SET affected_rows = ROW_COUNT();
    DEALLOCATE PREPARE stmt;

    -- Return affected rows
    SELECT affected_rows as affected_rows;
END //

-- =============================================
-- 6. Delete User
-- =============================================
CREATE PROCEDURE sp_delete_user(IN p_user_id INT)
BEGIN
    DECLARE affected_rows INT;

    DELETE FROM tbl_user WHERE id = p_user_id;
    SET affected_rows = ROW_COUNT();

    SELECT affected_rows as affected_rows;
END //

-- =============================================
-- 7. Get User Count
-- =============================================
CREATE PROCEDURE sp_get_user_count()
BEGIN
    SELECT COUNT(*) as user_count FROM tbl_user;
END //

-- =============================================
-- 8. Search Users
-- =============================================
CREATE PROCEDURE sp_search_users(IN p_search_query VARCHAR(255))
BEGIN
    SELECT id, name, email, role, created_at, updated_at
    FROM tbl_user
    WHERE name LIKE p_search_query
       OR email LIKE p_search_query
    ORDER BY created_at DESC;
END //

-- =============================================
-- 9. Get Users by Role
-- =============================================
CREATE PROCEDURE sp_get_users_by_role(IN p_role VARCHAR(50))
BEGIN
    SELECT id, name, email, role, created_at, updated_at
    FROM tbl_user
    WHERE role = p_role
    ORDER BY created_at DESC;
END //

DELIMITER ;

-- =============================================
-- How to execute this file in MySQL Workbench:
-- =============================================
-- 1. Open MySQL Workbench
-- 2. Connect to your database
-- 3. Open this SQL file
-- 4. Click "Execute" or press Ctrl+Shift+Enter
-- 5. All stored procedures will be created
--
-- To verify creation, run:
-- SHOW PROCEDURE STATUS WHERE Db = 'your_database_name';
--
-- To test a stored procedure, run:
-- CALL sp_get_all_users();
-- =============================================
