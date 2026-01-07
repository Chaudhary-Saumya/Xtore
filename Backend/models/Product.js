const { pool } = require('../config/db');

class Product {
  // Get all products
  static async getAllProducts() {
    try {
      const [rows] = await pool.execute('CALL sp_get_all_products()');
      return rows[0];
    } catch (error) {
      throw new Error(`Error fetching products: ${error.message}`);
    }
  }

  // Get product by ID
  static async getProductById(id) {
    try {
      const [rows] = await pool.execute('CALL sp_get_product_by_id(?)', [id]);
      return rows[0][0] || null;
    } catch (error) {
      throw new Error(`Error fetching product: ${error.message}`);
    }
  }

  // Get product by product code
  static async getProductByCode(productCode) {
    try {
      const [rows] = await pool.execute('CALL sp_get_product_by_code(?)', [productCode]);
      return rows[0][0] || null;
    } catch (error) {
      throw new Error(`Error fetching product by code: ${error.message}`);
    }
  }

  // Create new product
  static async createProduct(productData, createdBy) {
    try {
      const {
        product_name,
        description,
        price,
        old_price,
        tag,
        product_code,
        brand,
        image1,
        image2,
        image3,
        image4
      } = productData;

      const [rows] = await pool.execute('CALL sp_create_product(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [
        product_name,
        description || null,
        price,
        old_price || null,
        tag || null,
        product_code,
        brand || null,
        image1 || null,
        image2 || null,
        image3 || null,
        image4 || null,
        createdBy
      ]);

      return rows[0][0];
    } catch (error) {
      throw new Error(`Error creating product: ${error.message}`);
    }
  }

  // Update product
  static async updateProduct(id, productData, updatedBy) {
    try {
      const {
        product_name,
        description,
        price,
        old_price,
        tag,
        product_code,
        brand,
        image1,
        image2,
        image3,
        image4
      } = productData;

      const [rows] = await pool.execute('CALL sp_update_product(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [
        id,
        product_name !== undefined ? product_name : null,
        description !== undefined ? description : null,
        price !== undefined ? price : null,
        old_price !== undefined ? old_price : null,
        tag !== undefined ? tag : null,
        product_code !== undefined ? product_code : null,
        brand !== undefined ? brand : null,
        image1 !== undefined ? image1 : null,
        image2 !== undefined ? image2 : null,
        image3 !== undefined ? image3 : null,
        image4 !== undefined ? image4 : null,
        updatedBy
      ]);

      return { changes: rows[0][0].affected_rows };
    } catch (error) {
      throw new Error(`Error updating product: ${error.message}`);
    }
  }

  // Delete product
  static async deleteProduct(id) {
    try {
      const [rows] = await pool.execute('CALL sp_delete_product(?)', [id]);
      return { changes: rows[0][0].affected_rows };
    } catch (error) {
      throw new Error(`Error deleting product: ${error.message}`);
    }
  }

  // Get products by tag
  static async getProductsByTag(tag) {
    try {
      const [rows] = await pool.execute('CALL sp_get_products_by_tag(?)', [tag]);
      return rows[0];
    } catch (error) {
      throw new Error(`Error fetching products by tag: ${error.message}`);
    }
  }

  // Get products by brand
  static async getProductsByBrand(brand) {
    try {
      const [rows] = await pool.execute('CALL sp_get_products_by_brand(?)', [brand]);
      return rows[0];
    } catch (error) {
      throw new Error(`Error fetching products by brand: ${error.message}`);
    }
  }

  // Search products
  static async searchProducts(searchTerm) {
    try {
      const [rows] = await pool.execute('CALL sp_search_products(?)', [searchTerm]);
      return rows[0];
    } catch (error) {
      throw new Error(`Error searching products: ${error.message}`);
    }
  }

  // Get featured products (products with recent creation)
  static async getFeaturedProducts(limit = 10) {
    try {
      const [rows] = await pool.execute('CALL sp_get_featured_products(?)', [limit]);
      return rows[0];
    } catch (error) {
      throw new Error(`Error fetching featured products: ${error.message}`);
    }
  }

  // Count total products
  static async getProductCount() {
    try {
      const [rows] = await pool.execute('CALL sp_get_product_count()');
      return rows[0][0].product_count;
    } catch (error) {
      throw new Error(`Error counting products: ${error.message}`);
    }
  }

  // Get all tags with counts
  static async getAllTagsWithCount() {
    try {
      const [rows] = await pool.execute('CALL sp_get_all_tags_with_count()');
      return rows[0];
    } catch (error) {
      throw new Error(`Error fetching tags with count: ${error.message}`);
    }
  }

  // Get all brands with counts
  static async getAllBrandsWithCount() {
    try {
      const [rows] = await pool.execute('CALL sp_get_all_brands_with_count()');
      return rows[0];
    } catch (error) {
      throw new Error(`Error fetching brands with count: ${error.message}`);
    }
  }
}

module.exports = Product;
