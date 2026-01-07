const { pool } = require('../config/db');

class Order {
  // Create new order
  static async createOrder(orderData) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const {
        user_id,
        customer_name,
        customer_email,
        customer_phone,
        shipping_address,
        shipping_city,
        shipping_postcode,
        shipping_country,
        billing_address,
        billing_city,
        billing_postcode,
        billing_country,
        shipping_method,
        payment_method,
        subtotal,
        shipping_cost,
        tax,
        total,
        notes,
        items
      } = orderData;

      // Generate order number
      const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

      // Ensure all values are properly converted
      const cleanValue = (val, defaultVal = null) => (val === undefined || val === null) ? defaultVal : val;

      // Insert order header using raw SQL
      const [orderResult] = await connection.execute(`
        INSERT INTO tbl_order (
          order_number, user_id, customer_name, customer_email, customer_phone,
          shipping_address, shipping_city, shipping_postcode, shipping_country,
          billing_address, billing_city, billing_postcode, billing_country,
          shipping_method, payment_method, subtotal, shipping_cost, tax, total, notes, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
      `, [
        orderNumber,
        cleanValue(user_id),
        cleanValue(customer_name),
        cleanValue(customer_email),
        cleanValue(customer_phone),
        cleanValue(shipping_address),
        cleanValue(shipping_city),
        cleanValue(shipping_postcode),
        cleanValue(shipping_country, 'United Kingdom'),
        cleanValue(billing_address) || cleanValue(shipping_address),
        cleanValue(billing_city) || cleanValue(shipping_city),
        cleanValue(billing_postcode) || cleanValue(shipping_postcode),
        cleanValue(billing_country) || cleanValue(shipping_country, 'United Kingdom'),
        cleanValue(shipping_method, 'standard'),
        cleanValue(payment_method, 'cash_on_delivery'),
        parseFloat(subtotal || 0),
        parseFloat(shipping_cost || 0),
        parseFloat(tax || 0),
        parseFloat(total || 0),
        cleanValue(notes)
      ]);

      const orderId = orderResult.insertId;

      // Insert order items using raw SQL
      if (items && items.length > 0) {
        for (const item of items) {
          await connection.execute(`
            INSERT INTO tbl_order_item (
              order_id, product_id, product_name, product_code, quantity, price, total
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
          `, [
            orderId,
            cleanValue(item.product_id),
            cleanValue(item.product_name),
            cleanValue(item.product_code),
            parseInt(item.quantity || 1),
            parseFloat(item.price || 0),
            parseFloat(item.total || 0)
          ]);
        }
      }

      await connection.commit();

      return {
        id: orderId,
        order_number: orderNumber,
        ...orderData
      };
    } catch (error) {
      await connection.rollback();
      throw new Error(`Error creating order: ${error.message}`);
    } finally {
      connection.release();
    }
  }
  
  // Get order by ID
  static async getOrderById(orderId) {
    try {
      const [orders] = await pool.execute(`
        SELECT * FROM tbl_order WHERE id = ?
      `, [orderId]);

      if (orders.length === 0) return null;

      const order = orders[0];

      // Get order items
      const [items] = await pool.execute(`
        SELECT * FROM tbl_order_item WHERE order_id = ?
      `, [orderId]);

      return {
        ...order,
        items
      };
    } catch (error) {
      throw new Error(`Error fetching order: ${error.message}`);
    }
  }
  
  // Get order by order number
  static async getOrderByNumber(orderNumber) {
    try {
      const [orders] = await pool.execute(`
        SELECT * FROM tbl_order WHERE order_number = ?
      `, [orderNumber]);

      if (orders.length === 0) return null;

      const order = orders[0];

      // Get order items
      const [items] = await pool.execute(`
        SELECT * FROM tbl_order_item WHERE order_id = ?
      `, [order.id]);

      return {
        ...order,
        items
      };
    } catch (error) {
      throw new Error(`Error fetching order: ${error.message}`);
    }
  }
  
  // Get orders by user ID
  static async getOrdersByUser(userId) {
    try {
      const [orders] = await pool.execute(`
        SELECT * FROM tbl_order WHERE user_id = ? ORDER BY created_at DESC
      `, [userId]);

      // Get items for each order
      const ordersWithItems = await Promise.all(
        orders.map(async (order) => {
          const [items] = await pool.execute(`
            SELECT * FROM tbl_order_item WHERE order_id = ?
          `, [order.id]);
          return { ...order, items };
        })
      );

      return ordersWithItems;
    } catch (error) {
      throw new Error(`Error fetching user orders: ${error.message}`);
    }
  }
  
  // Get all orders (admin)
  static async getAllOrders() {
    try {
      const [orders] = await pool.execute(`
        SELECT * FROM tbl_order ORDER BY created_at DESC
      `);

      // Get items for each order
      const ordersWithItems = await Promise.all(
        orders.map(async (order) => {
          const [items] = await pool.execute(`
            SELECT * FROM tbl_order_item WHERE order_id = ?
          `, [order.id]);
          return { ...order, items };
        })
      );

      return ordersWithItems;
    } catch (error) {
      throw new Error(`Error fetching orders: ${error.message}`);
    }
  }
  
  // Update order status
  static async updateOrderStatus(orderId, status) {
    try {
      const [result] = await pool.execute(`
        UPDATE tbl_order SET status = ? WHERE id = ?
      `, [status, orderId]);

      return { changes: result.affectedRows };
    } catch (error) {
      throw new Error(`Error updating order status: ${error.message}`);
    }
  }

  // Get order count
  static async getOrderCount() {
    try {
      const [rows] = await pool.execute('SELECT COUNT(*) as count FROM tbl_order');
      return rows[0].count;
    } catch (error) {
      throw new Error(`Error counting orders: ${error.message}`);
    }
  }

  // Get orders by status
  static async getOrdersByStatus(status) {
    try {
      const [orders] = await pool.execute(`
        SELECT * FROM tbl_order WHERE status = ? ORDER BY created_at DESC
      `, [status]);

      return orders;
    } catch (error) {
      throw new Error(`Error fetching orders by status: ${error.message}`);
    }
  }

  // Get order statistics
  static async getOrderStats() {
    try {
      const [rows] = await pool.execute(`
        SELECT
          COUNT(*) as total_orders,
          COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
          COUNT(CASE WHEN status = 'processing' THEN 1 END) as processing_orders,
          COUNT(CASE WHEN status = 'shipped' THEN 1 END) as shipped_orders,
          COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered_orders,
          COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_orders,
          COALESCE(SUM(total), 0) as total_revenue,
          COALESCE(AVG(total), 0) as average_order_value
        FROM tbl_order
      `);
      return rows[0];
    } catch (error) {
      throw new Error(`Error fetching order stats: ${error.message}`);
    }
  }
}

module.exports = Order;

