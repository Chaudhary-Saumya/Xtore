-- =============================================
-- Order Management Stored Procedures
-- =============================================
-- Execute this file in MySQL Workbench to create all stored procedures

DELIMITER //

-- =============================================
-- 1. Create New Order with Items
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
    IN p_notes TEXT,
    IN p_items JSON
)
BEGIN
    DECLARE new_order_id INT;
    DECLARE order_number VARCHAR(100);
    DECLARE item_count INT DEFAULT 0;
    DECLARE current_item JSON;

    -- Start transaction
    START TRANSACTION;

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

    -- Insert order items
    IF p_items IS NOT NULL AND JSON_LENGTH(p_items) > 0 THEN
        SET item_count = JSON_LENGTH(p_items);

        WHILE item_count > 0 DO
            SET item_count = item_count - 1;
            SET current_item = JSON_EXTRACT(p_items, CONCAT('$[', item_count, ']'));

            INSERT INTO tbl_order_item (
                order_id,
                product_id,
                product_name,
                product_code,
                quantity,
                price,
                total
            ) VALUES (
                new_order_id,
                JSON_UNQUOTE(JSON_EXTRACT(current_item, '$.product_id')),
                JSON_UNQUOTE(JSON_EXTRACT(current_item, '$.product_name')),
                JSON_UNQUOTE(JSON_EXTRACT(current_item, '$.product_code')),
                JSON_EXTRACT(current_item, '$.quantity'),
                JSON_EXTRACT(current_item, '$.price'),
                JSON_EXTRACT(current_item, '$.total')
            );
        END WHILE;
    END IF;

    -- Commit transaction
    COMMIT;

    -- Return created order with items
    SELECT
        o.*,
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'id', oi.id,
                'product_id', oi.product_id,
                'product_name', oi.product_name,
                'product_code', oi.product_code,
                'quantity', oi.quantity,
                'price', oi.price,
                'total', oi.total,
                'created_at', oi.created_at
            )
        ) as items
    FROM tbl_order o
    LEFT JOIN tbl_order_item oi ON o.id = oi.order_id
    WHERE o.id = new_order_id
    GROUP BY o.id;

END //

-- =============================================
-- 2. Get Order by ID with Items
-- =============================================
CREATE PROCEDURE sp_get_order_by_id(IN p_order_id INT)
BEGIN
    SELECT
        o.*,
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'id', oi.id,
                'product_id', oi.product_id,
                'product_name', oi.product_name,
                'product_code', oi.product_code,
                'quantity', oi.quantity,
                'price', oi.price,
                'total', oi.total,
                'created_at', oi.created_at
            )
        ) as items
    FROM tbl_order o
    LEFT JOIN tbl_order_item oi ON o.id = oi.order_id
    WHERE o.id = p_order_id
    GROUP BY o.id;
END //

-- =============================================
-- 3. Get Order by Order Number with Items
-- =============================================
CREATE PROCEDURE sp_get_order_by_number(IN p_order_number VARCHAR(100))
BEGIN
    SELECT
        o.*,
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'id', oi.id,
                'product_id', oi.product_id,
                'product_name', oi.product_name,
                'product_code', oi.product_code,
                'quantity', oi.quantity,
                'price', oi.price,
                'total', oi.total,
                'created_at', oi.created_at
            )
        ) as items
    FROM tbl_order o
    LEFT JOIN tbl_order_item oi ON o.id = oi.order_id
    WHERE o.order_number = p_order_number
    GROUP BY o.id;
END //

-- =============================================
-- 4. Get Orders by User with Items
-- =============================================
CREATE PROCEDURE sp_get_orders_by_user(IN p_user_id INT)
BEGIN
    SELECT
        o.*,
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'id', oi.id,
                'product_id', oi.product_id,
                'product_name', oi.product_name,
                'product_code', oi.product_code,
                'quantity', oi.quantity,
                'price', oi.price,
                'total', oi.total,
                'created_at', oi.created_at
            )
        ) as items
    FROM tbl_order o
    LEFT JOIN tbl_order_item oi ON o.id = oi.order_id
    WHERE o.user_id = p_user_id
    GROUP BY o.id
    ORDER BY o.created_at DESC;
END //

-- =============================================
-- 5. Get All Orders with Items (Admin)
-- =============================================
CREATE PROCEDURE sp_get_all_orders()
BEGIN
    SELECT
        o.*,
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'id', oi.id,
                'product_id', oi.product_id,
                'product_name', oi.product_name,
                'product_code', oi.product_code,
                'quantity', oi.quantity,
                'price', oi.price,
                'total', oi.total,
                'created_at', oi.created_at
            )
        ) as items
    FROM tbl_order o
    LEFT JOIN tbl_order_item oi ON o.id = oi.order_id
    GROUP BY o.id
    ORDER BY o.created_at DESC;
END //

-- =============================================
-- 6. Update Order Status
-- =============================================
CREATE PROCEDURE sp_update_order_status(IN p_order_id INT, IN p_status VARCHAR(20))
BEGIN
    DECLARE affected_rows INT;

    UPDATE tbl_order
    SET status = p_status, updated_at = NOW()
    WHERE id = p_order_id;

    SET affected_rows = ROW_COUNT();

    SELECT affected_rows as affected_rows;
END //

-- =============================================
-- 7. Get Order Count
-- =============================================
CREATE PROCEDURE sp_get_order_count()
BEGIN
    SELECT COUNT(*) as order_count FROM tbl_order;
END //

-- =============================================
-- 8. Get Orders by Status
-- =============================================
CREATE PROCEDURE sp_get_orders_by_status(IN p_status VARCHAR(20))
BEGIN
    SELECT
        o.*,
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'id', oi.id,
                'product_id', oi.product_id,
                'product_name', oi.product_name,
                'product_code', oi.product_code,
                'quantity', oi.quantity,
                'price', oi.price,
                'total', oi.total,
                'created_at', oi.created_at
            )
        ) as items
    FROM tbl_order o
    LEFT JOIN tbl_order_item oi ON o.id = oi.order_id
    WHERE o.status = p_status
    GROUP BY o.id
    ORDER BY o.created_at DESC;
END //

-- =============================================
-- 9. Get Order Statistics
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
        SUM(total) as total_revenue,
        AVG(total) as average_order_value
    FROM tbl_order;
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
-- SHOW PROCEDURE STATUS WHERE Db = 'your_database_name' AND Name LIKE 'sp_%';
--
-- To test a stored procedure, run:
-- CALL sp_get_order_count();
-- CALL sp_get_all_orders();
-- =============================================


