#!/bin/bash

# User Management Stored Procedures Setup Script
# This script will execute the stored procedures SQL file

echo "🔧 Xtore User Stored Procedures Setup"
echo "====================================="

# Database configuration
DB_HOST="localhost"
DB_USER="root"
DB_PASSWORD="root"  # Update this with your MySQL password
DB_NAME="xtore_db"

echo "📋 Configuration:"
echo "  Host: $DB_HOST"
echo "  User: $DB_USER"
echo "  Database: $DB_NAME"
echo ""

# Check if mysql command is available
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL client not found. Please install MySQL client or use MySQL Workbench."
    echo ""
    echo "📖 Alternative: Use MySQL Workbench"
    echo "1. Open MySQL Workbench"
    echo "2. Connect to your database"
    echo "3. Open file: Backend/database/user_stored_procedures.sql"
    echo "4. Click Execute (or press Ctrl+Shift+Enter)"
    exit 1
fi

echo "🔗 Connecting to MySQL database..."

# Execute the SQL file
mysql -h"$DB_HOST" -u"$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" < user_stored_procedures.sql

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Stored procedures created successfully!"
    echo ""
    echo "🧪 Testing stored procedures..."

    # Test the stored procedures
    echo "Testing sp_get_user_count..."
    USER_COUNT=$(mysql -h"$DB_HOST" -u"$DB_USER" -p"$DB_PASSWORD" -D"$DB_NAME" -se "CALL sp_get_user_count();")

    if [ $? -eq 0 ]; then
        echo "✅ Stored procedures are working correctly!"
        echo "📊 Current user count: $USER_COUNT"
    else
        echo "❌ Error testing stored procedures"
    fi

else
    echo ""
    echo "❌ Failed to create stored procedures"
    echo ""
    echo "🔍 Troubleshooting:"
    echo "1. Check your MySQL credentials"
    echo "2. Make sure the database '$DB_NAME' exists"
    echo "3. Ensure you have CREATE PROCEDURE privileges"
    echo ""
    echo "📖 Alternative: Use MySQL Workbench"
    echo "1. Open MySQL Workbench"
    echo "2. Connect to your database"
    echo "3. Open file: Backend/database/user_stored_procedures.sql"
    echo "4. Click Execute (or press Ctrl+Shift+Enter)"
fi

echo ""
echo "🎉 Setup complete!"
