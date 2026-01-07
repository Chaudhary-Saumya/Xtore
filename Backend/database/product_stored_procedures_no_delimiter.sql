-- =============================================
-- Product Management Stored Procedures (No DELIMITER)
-- =============================================
-- Execute this file using Node.js script or command line
-- NOT compatible with MySQL Workbench (use original file for Workbench)

-- Drop existing procedures if they exist
DROP PROCEDURE IF EXISTS sp_get_all_products;
DROP PROCEDURE IF EXISTS sp_get_product_by_id;
DROP PROCEDURE IF EXISTS sp_get_product_by_code;
DROP PROCEDURE IF EXISTS sp_create_product;
DROP PROCEDURE IF EXISTS sp_update_product;
DROP PROCEDURE IF EXISTS sp_delete_product;
DROP PROCEDURE IF EXISTS sp_get_products_by_tag;
DROP PROCEDURE IF EXISTS sp_get_products_by_brand;
DROP PROCEDURE IF EXISTS sp_search_products;
DROP PROCEDURE IF EXISTS sp_get_featured_products;
DROP PROCEDURE IF EXISTS sp_get_product_count;
DROP PROCEDURE IF EXISTS sp_get_all_tags_with_count;
DROP PROCEDURE IF EXISTS sp_get_all_brands_with_count;

-- =============================================
-- 1. Get All Products
-- =============================================
CREATE PROCEDURE sp_get_all_products()
BEGIN
    SELECT
        p.id,
        p.product_name,
        p.description,
        p.price,
        p.old_price,
        p.tag,
        p.product_code,
        p.brand,
        p.image1,
        p.image2,
        p.image3,
        p.image4,
        p.created_at,
        p.updated_at,
        u.name as created_by_name,
        u2.name as updated_by_name
    FROM tbl_product p
    LEFT JOIN tbl_user u ON p.created_by = u.id
    LEFT JOIN tbl_user u2 ON p.updated_by = u2.id
    ORDER BY p.created_at DESC;
END;

-- =============================================
-- 2. Get Product by ID
-- =============================================
CREATE PROCEDURE sp_get_product_by_id(IN p_product_id INT)
BEGIN
    SELECT
        p.id,
        p.product_name,
        p.description,
        p.price,
        p.old_price,
        p.tag,
        p.product_code,
        p.brand,
        p.image1,
        p.image2,
        p.image3,
        p.image4,
        p.created_at,
        p.updated_at,
        u.name as created_by_name,
        u2.name as updated_by_name
    FROM tbl_product p
    LEFT JOIN tbl_user u ON p.created_by = u.id
    LEFT JOIN tbl_user u2 ON p.updated_by = u2.id
    WHERE p.id = p_product_id;
END;

-- =============================================
-- 3. Get Product by Product Code
-- =============================================
CREATE PROCEDURE sp_get_product_by_code(IN p_product_code VARCHAR(255))
BEGIN
    SELECT
        p.id,
        p.product_name,
        p.description,
        p.price,
        p.old_price,
        p.tag,
        p.product_code,
        p.brand,
        p.image1,
        p.image2,
        p.image3,
        p.image4,
        p.created_at,
        p.updated_at,
        u.name as created_by_name,
        u2.name as updated_by_name
    FROM tbl_product p
    LEFT JOIN tbl_user u ON p.created_by = u.id
    LEFT JOIN tbl_user u2 ON p.updated_by = u2.id
    WHERE p.product_code = p_product_code;
END;

-- =============================================
-- 4. Create New Product
-- =============================================
CREATE PROCEDURE sp_create_product(
    IN p_product_name VARCHAR(255),
    IN p_description TEXT,
    IN p_price DECIMAL(10,2),
    IN p_old_price DECIMAL(10,2),
    IN p_tag VARCHAR(255),
    IN p_product_code VARCHAR(255),
    IN p_brand VARCHAR(255),
    IN p_image1 VARCHAR(255),
    IN p_image2 VARCHAR(255),
    IN p_image3 VARCHAR(255),
    IN p_image4 VARCHAR(255),
    IN p_created_by INT
)
BEGIN
    DECLARE new_product_id INT;

    INSERT INTO tbl_product (
        product_name, description, price, old_price, tag,
        product_code, brand, image1, image2, image3, image4,
        created_by
    ) VALUES (
        p_product_name, p_description, p_price, p_old_price, p_tag,
        p_product_code, p_brand, p_image1, p_image2, p_image3, p_image4,
        p_created_by
    );

    SET new_product_id = LAST_INSERT_ID();

    -- Return the created product info
    SELECT
        p.id,
        p.product_name,
        p.description,
        p.price,
        p.old_price,
        p.tag,
        p.product_code,
        p.brand,
        p.image1,
        p.image2,
        p.image3,
        p.image4,
        p.created_at,
        p.updated_at,
        u.name as created_by_name
    FROM tbl_product p
    LEFT JOIN tbl_user u ON p.created_by = u.id
    WHERE p.id = new_product_id;
END;

-- =============================================
-- 5. Update Product
-- =============================================
CREATE PROCEDURE sp_update_product(
    IN p_product_id INT,
    IN p_product_name VARCHAR(255),
    IN p_description TEXT,
    IN p_price DECIMAL(10,2),
    IN p_old_price DECIMAL(10,2),
    IN p_tag VARCHAR(255),
    IN p_product_code VARCHAR(255),
    IN p_brand VARCHAR(255),
    IN p_image1 VARCHAR(255),
    IN p_image2 VARCHAR(255),
    IN p_image3 VARCHAR(255),
    IN p_image4 VARCHAR(255),
    IN p_updated_by INT
)
BEGIN
    DECLARE affected_rows INT DEFAULT 0;

    -- Build dynamic update query
    SET @update_query = 'UPDATE tbl_product SET ';
    SET @update_fields = '';

    IF p_product_name IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'product_name = "', p_product_name, '", ');
    END IF;

    IF p_description IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'description = "', p_description, '", ');
    END IF;

    IF p_price IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'price = ', p_price, ', ');
    END IF;

    IF p_old_price IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'old_price = ', p_old_price, ', ');
    END IF;

    IF p_tag IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'tag = "', p_tag, '", ');
    END IF;

    IF p_product_code IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'product_code = "', p_product_code, '", ');
    END IF;

    IF p_brand IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'brand = "', p_brand, '", ');
    END IF;

    IF p_image1 IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'image1 = "', p_image1, '", ');
    END IF;

    IF p_image2 IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'image2 = "', p_image2, '", ');
    END IF;

    IF p_image3 IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'image3 = "', p_image3, '", ');
    END IF;

    IF p_image4 IS NOT NULL THEN
        SET @update_fields = CONCAT(@update_fields, 'image4 = "', p_image4, '", ');
    END IF;

    -- Remove trailing comma and space
    SET @update_fields = TRIM(TRAILING ', ' FROM @update_fields);

    -- Add updated_by and updated_at
    SET @update_query = CONCAT(
        @update_query,
        @update_fields,
        ', updated_by = ',
        p_updated_by,
        ', updated_at = NOW() WHERE id = ',
        p_product_id
    );

    -- Execute the dynamic query
    PREPARE stmt FROM @update_query;
    EXECUTE stmt;
    SET affected_rows = ROW_COUNT();
    DEALLOCATE PREPARE stmt;

    -- Return affected rows
    SELECT affected_rows as affected_rows;
END;

-- =============================================
-- 6. Delete Product
-- =============================================
CREATE PROCEDURE sp_delete_product(IN p_product_id INT)
BEGIN
    DECLARE affected_rows INT;

    DELETE FROM tbl_product WHERE id = p_product_id;
    SET affected_rows = ROW_COUNT();

    SELECT affected_rows as affected_rows;
END;

-- =============================================
-- 7. Get Products by Tag
-- =============================================
CREATE PROCEDURE sp_get_products_by_tag(IN p_tag VARCHAR(255))
BEGIN
    SELECT
        p.id,
        p.product_name,
        p.description,
        p.price,
        p.old_price,
        p.tag,
        p.product_code,
        p.brand,
        p.image1,
        p.image2,
        p.image3,
        p.image4,
        p.created_at,
        p.updated_at,
        u.name as created_by_name
    FROM tbl_product p
    LEFT JOIN tbl_user u ON p.created_by = u.id
    WHERE p.tag = p_tag
    ORDER BY p.created_at DESC;
END;

-- =============================================
-- 8. Get Products by Brand
-- =============================================
CREATE PROCEDURE sp_get_products_by_brand(IN p_brand VARCHAR(255))
BEGIN
    SELECT
        p.id,
        p.product_name,
        p.description,
        p.price,
        p.old_price,
        p.tag,
        p.product_code,
        p.brand,
        p.image1,
        p.image2,
        p.image3,
        p.image4,
        p.created_at,
        p.updated_at,
        u.name as created_by_name
    FROM tbl_product p
    LEFT JOIN tbl_user u ON p.created_by = u.id
    WHERE p.brand = p_brand
    ORDER BY p.created_at DESC;
END;

-- =============================================
-- 9. Search Products
-- =============================================
CREATE PROCEDURE sp_search_products(IN p_search_query VARCHAR(255))
BEGIN
    SELECT
        p.id,
        p.product_name,
        p.description,
        p.price,
        p.old_price,
        p.tag,
        p.product_code,
        p.brand,
        p.image1,
        p.image2,
        p.image3,
        p.image4,
        p.created_at,
        p.updated_at,
        u.name as created_by_name
    FROM tbl_product p
    LEFT JOIN tbl_user u ON p.created_by = u.id
    WHERE p.product_name LIKE CONCAT('%', p_search_query, '%')
       OR p.description LIKE CONCAT('%', p_search_query, '%')
       OR p.brand LIKE CONCAT('%', p_search_query, '%')
       OR p.tag LIKE CONCAT('%', p_search_query, '%')
    ORDER BY p.created_at DESC;
END;

-- =============================================
-- 10. Get Featured Products (Recent products)
-- =============================================
CREATE PROCEDURE sp_get_featured_products(IN p_limit INT)
BEGIN
    SELECT
        p.id,
        p.product_name,
        p.description,
        p.price,
        p.old_price,
        p.tag,
        p.product_code,
        p.brand,
        p.image1,
        p.image2,
        p.image3,
        p.image4,
        p.created_at,
        p.updated_at,
        u.name as created_by_name
    FROM tbl_product p
    LEFT JOIN tbl_user u ON p.created_by = u.id
    ORDER BY p.created_at DESC
    LIMIT p_limit;
END;

-- =============================================
-- 11. Get Product Count
-- =============================================
CREATE PROCEDURE sp_get_product_count()
BEGIN
    SELECT COUNT(*) as product_count FROM tbl_product;
END;

-- =============================================
-- 12. Get All Tags with Product Counts
-- =============================================
CREATE PROCEDURE sp_get_all_tags_with_count()
BEGIN
    SELECT
        tag,
        COUNT(*) as count
    FROM tbl_product
    WHERE tag IS NOT NULL AND tag != ''
    GROUP BY tag
    ORDER BY count DESC, tag ASC;
END;

-- =============================================
-- 13. Get All Brands with Product Counts
-- =============================================
CREATE PROCEDURE sp_get_all_brands_with_count()
BEGIN
    SELECT
        brand,
        COUNT(*) as count
    FROM tbl_product
    WHERE brand IS NOT NULL AND brand != ''
    GROUP BY brand
    ORDER BY count DESC, brand ASC;
END;


