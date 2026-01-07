const Product = require('../models/Product');

class ProductService {
  // Process uploaded product images
  static processProductImages(req) {
    const imageUrls = {
      image1: req.body.image1 || null,
      image2: req.body.image2 || null,
      image3: req.body.image3 || null,
      image4: req.body.image4 || null
    };

    if (req.files && req.files.length > 0) {
      // Map uploaded files to image fields
      req.files.forEach((file, index) => {
        const imageUrl = `/uploads/products/${file.filename}`;
        switch (index) {
          case 0:
            imageUrls.image1 = imageUrl;
            break;
          case 1:
            imageUrls.image2 = imageUrl;
            break;
          case 2:
            imageUrls.image3 = imageUrl;
            break;
          case 3:
            imageUrls.image4 = imageUrl;
            break;
        }
      });
    }

    return imageUrls;
  }

  // Process product images for update
  static processProductImagesUpdate(req) {
    const imageUrls = {};

    if (req.files && req.files.length > 0) {
      // Map uploaded files to image fields
      req.files.forEach((file, index) => {
        const imageUrl = `/uploads/products/${file.filename}`;
        switch (index) {
          case 0:
            imageUrls.image1 = imageUrl;
            break;
          case 1:
            imageUrls.image2 = imageUrl;
            break;
          case 2:
            imageUrls.image3 = imageUrl;
            break;
          case 3:
            imageUrls.image4 = imageUrl;
            break;
        }
      });
    }

    return imageUrls;
  }

  // Validate product data
  static validateProductData(productData) {
    const errors = [];

    const { product_name, price, product_code } = productData;

    if (!product_name || typeof product_name !== 'string' || product_name.trim().length === 0) {
      errors.push('Product name is required and must be a non-empty string');
    }

    if (price === undefined || price === null || isNaN(parseFloat(price))) {
      errors.push('Valid price is required');
    }

    if (!product_code || typeof product_code !== 'string' || product_code.trim().length === 0) {
      errors.push('Product code is required and must be a non-empty string');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Check if product code exists (for creation)
  static async checkProductCodeExists(product_code) {
    const existingProduct = await Product.getProductByCode(product_code);
    return existingProduct !== null;
  }

  // Prepare product data for creation
  static prepareProductData(req) {
    const {
      product_name,
      description,
      price,
      old_price,
      tag,
      product_code,
      brand
    } = req.body;

    const images = this.processProductImages(req);

    return {
      product_name: product_name.trim(),
      description: description ? description.trim() : null,
      price: parseFloat(price),
      old_price: old_price ? parseFloat(old_price) : null,
      tag: tag ? tag.trim() : null,
      product_code: product_code.trim(),
      brand: brand ? brand.trim() : null,
      ...images
    };
  }

  // Prepare product data for update
  static prepareProductUpdateData(req) {
    const {
      product_name,
      description,
      price,
      old_price,
      tag,
      product_code,
      brand
    } = req.body;

    const updateData = {};
    const images = this.processProductImagesUpdate(req);

    // Add text fields
    if (product_name !== undefined) updateData.product_name = product_name.trim();
    if (description !== undefined) updateData.description = description ? description.trim() : null;
    if (price !== undefined) updateData.price = parseFloat(price);
    if (old_price !== undefined) updateData.old_price = old_price ? parseFloat(old_price) : null;
    if (tag !== undefined) updateData.tag = tag ? tag.trim() : null;
    if (product_code !== undefined) updateData.product_code = product_code.trim();
    if (brand !== undefined) updateData.brand = brand ? brand.trim() : null;

    // Add image fields
    Object.assign(updateData, images);

    return updateData;
  }

  // Clean undefined values from update data
  static cleanUpdateData(updateData) {
    const cleaned = {};
    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined) {
        cleaned[key] = updateData[key];
      }
    });
    return cleaned;
  }
}

module.exports = ProductService;
