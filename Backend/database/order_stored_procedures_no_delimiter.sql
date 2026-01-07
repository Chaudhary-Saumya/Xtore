-- =============================================
-- Order Management Stored Procedures (No DELIMITER)
-- =============================================
-- Execute this file using Node.js script or command line
-- NOT compatible with MySQL Workbench (use original file for Workbench)

-- Drop existing procedures if they exist
DROP PROCEDURE IF EXISTS sp_create_order;
DROP PROCEDURE IF EXISTS sp_get_order_by_id;
DROP PROCEDURE IF EXISTS sp_get_order_by_number;
DROP PROCEDURE IF EXISTS sp_get_orders_by_user;
DROP PROCEDURE IF EXISTS sp_get_all_orders;
DROP PROCEDURE IF EXISTS sp_update_order_status;
DROP PROCEDURE IF EXISTS sp_get_order_count;
DROP PROCEDURE IF EXISTS sp_get_orders_by_status;
DROP PROCEDURE IF EXISTS sp_get_order_stats;

-- =============================================
-- 1. Create New Order with Items (Simplified version)
-- =============================================
CREATE PROCEDURE sp_create_order(
    IN p_user_id INT,
    IN p_customer_name VARCHAR(255),
    IN p_customer_email VARCHAR(255),
    IN p_customer_phone VARCHAR(50),
    IN p_shipping_address TEXT,
    IN p_shipping_city VARCHAR(100),
    IN p_shipping_postcode VARCHAR(20),
    IN p_shipping_country VARCHAR(100),
    IN p_billing_address TEXT,
    IN p_billing_city VARCHAR(100),
    IN p_billing_postcode VARCHAR(20),
    IN p_billing_country VARCHAR(100),
    IN p_shipping_method VARCHAR(50),
    IN p_payment_method VARCHAR(50),
    IN p_subtotal DECIMAL(10,2),
    IN p_shipping_cost DECIMAL(10,2),
    IN p_tax DECIMAL(10,2),
    IN p_total DECIMAL(10,2),
    IN p_notes TEXT
)
BEGIN
    DECLARE new_order_id INT;
    DECLARE order_number VARCHAR(100);

    -- Generate order number
    SET order_number = CONCAT('ORD-', UNIX_TIMESTAMP(NOW()), '-', FLOOR(RAND() * 1000));

    -- Insert order header
    INSERT INTO tbl_order (
        order_number, user_id, customer_name, customer_email, customer_phone,
        shipping_address, shipping_city, shipping_postcode, shipping_country,
        billing_address, billing_city, billing_postcode, billing_country,
        shipping_method, payment_method, subtotal, shipping_cost, tax, total, notes, status
    ) VALUES (
        order_number,
        p_user_id,
        p_customer_name,
        p_customer_email,
        p_customer_phone,
        p_shipping_address,
        p_shipping_city,
        p_shipping_postcode,
        p_shipping_country,
        p_billing_address,
        p_billing_city,
        p_billing_postcode,
        p_billing_country,
        p_shipping_method,
        p_payment_method,
        p_subtotal,
        p_shipping_cost,
        p_tax,
        p_total,
        p_notes,
        'pending'
    );

    SET new_order_id = LAST_INSERT_ID();

    -- Return created order (items will be inserted separately)
    SELECT new_order_id as order_id, order_number;
END;

-- =============================================
-- 2. Create Order Item
-- =============================================
CREATE PROCEDURE sp_create_order_item(
    IN p_order_id INT,
    IN p_product_id INT,
    IN p_product_name VARCHAR(255),
    IN p_product_code VARCHAR(100),
    IN p_quantity INT,
    IN p_price DECIMAL(10,2),
    IN p_total DECIMAL(10,2)
)
BEGIN
    INSERT INTO tbl_order_item (
        order_id, product_id, product_name, product_code, quantity, price, total
    ) VALUES (
        p_order_id, p_product_id, p_product_name, p_product_code, p_quantity, p_price, p_total
    );

    SELECT LAST_INSERT_ID() as item_id;
END;

-- =============================================
-- 3. Get Order by ID with Items
-- =============================================
CREATE PROCEDURE sp_get_order_by_id(IN p_order_id INT)
BEGIN
    -- Get order header
    SELECT * FROM tbl_order WHERE id = p_order_id;

    -- Get order items
    SELECT * FROM tbl_order_item WHERE order_id = p_order_id ORDER BY id;
END;

-- =============================================
-- 4. Get Order by Order Number with Items
-- =============================================
CREATE PROCEDURE sp_get_order_by_number(IN p_order_number VARCHAR(100))
BEGIN
    -- Get order header
    SELECT * FROM tbl_order WHERE order_number = p_order_number;

    -- Get order items
    SELECT oi.* FROM tbl_order_item oi
    INNER JOIN tbl_order o ON oi.order_id = o.id
    WHERE o.order_number = p_order_number ORDER BY oi.id;
END;

-- =============================================
-- 5. Get Orders by User with Items
-- =============================================
CREATE PROCEDURE sp_get_orders_by_user(IN p_user_id INT)
BEGIN
    -- Get orders for user
    SELECT * FROM tbl_order WHERE user_id = p_user_id ORDER BY created_at DESC;

    -- Get all items for user's orders (will be processed in application)
    SELECT oi.*, o.order_number
    FROM tbl_order_item oi
    INNER JOIN tbl_order o ON oi.order_id = o.id
    WHERE o.user_id = p_user_id
    ORDER BY o.created_at DESC, oi.id;
END;

-- =============================================
-- 6. Get All Orders with Items (Admin)
-- =============================================
CREATE PROCEDURE sp_get_all_orders()
BEGIN
    -- Get all orders
    SELECT * FROM tbl_order ORDER BY created_at DESC;

    -- Get all order items
    SELECT oi.*, o.order_number
    FROM tbl_order_item oi
    INNER JOIN tbl_order o ON oi.order_id = o.id
    ORDER BY o.created_at DESC, oi.id;
END;

-- =============================================
-- 7. Update Order Status
-- =============================================
CREATE PROCEDURE sp_update_order_status(IN p_order_id INT, IN p_status VARCHAR(20))
BEGIN
    UPDATE tbl_order
    SET status = p_status, updated_at = NOW()
    WHERE id = p_order_id;

    SELECT ROW_COUNT() as affected_rows;
END;

-- =============================================
-- 8. Get Order Count
-- =============================================
CREATE PROCEDURE sp_get_order_count()
BEGIN
    SELECT COUNT(*) as order_count FROM tbl_order;
END;

-- =============================================
-- 9. Get Orders by Status
-- =============================================
CREATE PROCEDURE sp_get_orders_by_status(IN p_status VARCHAR(20))
BEGIN
    -- Get orders by status
    SELECT * FROM tbl_order WHERE status = p_status ORDER BY created_at DESC;

    -- Get items for those orders
    SELECT oi.*, o.order_number
    FROM tbl_order_item oi
    INNER JOIN tbl_order o ON oi.order_id = o.id
    WHERE o.status = p_status
    ORDER BY o.created_at DESC, oi.id;
END;

-- =============================================
-- 10. Get Order Statistics
-- =============================================
CREATE PROCEDURE sp_get_order_stats()
BEGIN
    SELECT
        COUNT(*) as total_orders,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
        COUNT(CASE WHEN status = 'processing' THEN 1 END) as processing_orders,
        COUNT(CASE WHEN status = 'shipped' THEN 1 END) as shipped_orders,
        COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered_orders,
        COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_orders,
        COALESCE(SUM(total), 0) as total_revenue,
        COALESCE(AVG(total), 0) as average_order_value
    FROM tbl_order;
END;


