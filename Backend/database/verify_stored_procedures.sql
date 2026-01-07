-- =============================================
-- Verify User Stored Procedures
-- =============================================
-- Run this after executing user_stored_procedures.sql
-- to verify all stored procedures are working

-- Check if stored procedures exist
SHOW PROCEDURE STATUS WHERE Db = 'xtore_db' AND Name LIKE 'sp_%';

-- Test each stored procedure (commented out to avoid errors if no data exists)
-- Uncomment and run individually as needed

-- Test sp_get_user_count
-- CALL sp_get_user_count();

-- Test sp_get_all_users (will return empty if no users)
-- CALL sp_get_all_users();

-- Test sp_get_user_by_id (replace 1 with actual user ID)
-- CALL sp_get_user_by_id(1);

-- Test sp_get_user_by_email (replace with actual email)
-- CALL sp_get_user_by_email('admin@xtore.com');

-- Test sp_search_users
-- CALL sp_search_users('%admin%');

-- Test sp_get_users_by_role
-- CALL sp_get_users_by_role('Admin');

-- =============================================
-- Expected Results:
-- =============================================
-- SHOW PROCEDURE STATUS should return 9 rows:
-- 1. sp_get_all_users
-- 2. sp_get_user_by_id
-- 3. sp_get_user_by_email
-- 4. sp_create_user
-- 5. sp_update_user
-- 6. sp_delete_user
-- 7. sp_get_user_count
-- 8. sp_search_users
-- 9. sp_get_users_by_role
-- =============================================
