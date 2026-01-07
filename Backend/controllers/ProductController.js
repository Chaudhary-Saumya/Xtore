

const Product = require('../models/Product');
const ProductService = require('../services/ProductService');

// Mock products data for fallback
const mockProducts = [
  {
    id: 1,
    product_name: "Apple Watch Series 9 Pink",
    description: "Latest Apple Watch with advanced health monitoring",
    price: 45.00,
    old_price: 76.00,
    tag: "Electronics",
    product_code: "AW-001",
    brand: "Apple",
    image1: "/uploads/products/product_1766570338144-141274684.jpg",
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    product_name: "Apple Watch Series 9 White",
    description: "Elegant white Apple Watch with premium features",
    price: 70.00,
    old_price: 82.00,
    tag: "Electronics",
    product_code: "AW-002",
    brand: "Apple",
    image1: "/uploads/products/product_1766570338144-424964961.jpg",
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    product_name: "Black Rouge Lipstick Rose Velvet",
    description: "Long-lasting matte lipstick with rose velvet finish",
    price: 67.00,
    old_price: 71.00,
    tag: "Beauty",
    product_code: "BR-001",
    brand: "Black Rouge",
    image1: "/uploads/products/product_1766902953000-142609941.jpg",
    created_at: new Date().toISOString()
  },
  {
    id: 4,
    product_name: "Collagen Daily Face Moisturizer",
    description: "Hydrating moisturizer with collagen for anti-aging",
    price: 67.00,
    old_price: 79.00,
    tag: "Beauty",
    product_code: "CM-001",
    brand: "SkinCare Pro",
    image1: "/uploads/products/product_1766903017148-519888161.jpg",
    created_at: new Date().toISOString()
  },
  {
    id: 5,
    product_name: "Dainty Solitaire Swarovski Crystals",
    description: "Elegant necklace with genuine Swarovski crystals",
    price: 36.00,
    old_price: 49.00,
    tag: "Jewelry",
    product_code: "DN-001",
    brand: "Crystal Elegance",
    image1: "/uploads/products/product_1766903054856-492554888.jpg",
    created_at: new Date().toISOString()
  },
  {
    id: 6,
    product_name: "HomePop Upholstered Modern",
    description: "Modern upholstered chair with premium comfort",
    price: 62.00,
    old_price: 79.00,
    tag: "Furniture",
    product_code: "HP-001",
    brand: "HomePop",
    image1: "/uploads/products/product_1766903114144-294346057.jpg",
    created_at: new Date().toISOString()
  }
];

// Get all products (public)
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.getAllProducts();
    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.log('⚠️  Database connection failed, returning mock data');
    res.json({
      success: true,
      data: mockProducts,
      message: 'Using mock data - database connection unavailable'
    });
  }
};

// Get product by ID (public)
const getProductById = async (req, res) => {
  try {
    const product = await Product.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.log('⚠️  Database connection failed, searching in mock data');
    const product = mockProducts.find(p => p.id == req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    res.json({
      success: true,
      data: product,
      message: 'Using mock data - database connection unavailable'
    });
  }
};


// Create new product (Admin only)
const createProduct = async (req, res) => {
  try {
    const { product_name, price, product_code } = req.body;

    // Basic validation for required fields
    if (!product_name || !price || !product_code) {
      return res.status(400).json({
        success: false,
        message: 'Product name, price, and product code are required'
      });
    }

    // Check if product code already exists
    const codeExists = await ProductService.checkProductCodeExists(product_code);
    if (codeExists) {
      return res.status(400).json({
        success: false,
        message: 'Product with this code already exists'
      });
    }

    // Prepare product data with validation and file processing
    const productData = ProductService.prepareProductData(req);

    // Validate the prepared data
    const validation = ProductService.validateProductData(productData);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.errors.join(', ')
      });
    }

    const newProduct = await Product.createProduct(productData, req.user.id);

    res.status(201).json({
      success: true,
      data: newProduct,
      message: 'Product created successfully'
    });
  } catch (error) {
    console.error('Product creation error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// Update product (Admin only)
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Prepare product update data with file processing
    const productData = ProductService.prepareProductUpdateData(req);

    // Validate if updating required fields
    if (productData.product_name !== undefined || productData.price !== undefined || productData.product_code !== undefined) {
      const tempData = {
        product_name: productData.product_name,
        price: productData.price,
        product_code: productData.product_code
      };

      const validation = ProductService.validateProductData(tempData);
      if (!validation.isValid) {
        return res.status(400).json({
          success: false,
          message: validation.errors.join(', ')
        });
      }
    }

    // Clean undefined values
    const cleanedProductData = ProductService.cleanUpdateData(productData);

    const updatedProduct = await Product.updateProduct(id, cleanedProductData, req.user.id);

    if (updatedProduct.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: updatedProduct,
      message: 'Product updated successfully'
    });
  } catch (error) {
    console.error('Product update error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete product (Admin only)
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.deleteProduct(id);
    
    if (deletedProduct.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get products by tag (public)
const getProductsByTag = async (req, res) => {
  try {
    const { tag } = req.params;
    const products = await Product.getProductsByTag(tag);
    
    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.log('⚠️  Database connection failed, filtering mock data');
    const products = mockProducts.filter(p => p.tag.toLowerCase() === tag.toLowerCase());
    res.json({
      success: true,
      data: products,
      message: 'Using mock data - database connection unavailable'
    });
  }
};

// Get products by brand (public)
const getProductsByBrand = async (req, res) => {
  try {
    const { brand } = req.params;
    const products = await Product.getProductsByBrand(brand);
    
    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.log('⚠️  Database connection failed, filtering mock data');
    const products = mockProducts.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
    res.json({
      success: true,
      data: products,
      message: 'Using mock data - database connection unavailable'
    });
  }
};


// Search products (public)
const searchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query required'
      });
    }
    
    const products = await Product.searchProducts(q);
    
    // Return success even if no products found
    res.json({
      success: true,
      data: products,
      count: products.length,
      message: products.length > 0 ? 'Products found' : 'No products found'
    });
  } catch (error) {
    console.log('⚠️  Database connection failed, searching in mock data');
    const searchTerm = req.query.q.toLowerCase();
    const products = mockProducts.filter(p => 
      p.product_name.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm) ||
      p.brand.toLowerCase().includes(searchTerm) ||
      p.tag.toLowerCase().includes(searchTerm)
    );
    
    res.json({
      success: true,
      data: products,
      count: products.length,
      message: products.length > 0 ? 'Products found' : 'No products found',
      note: 'Using mock data - database connection unavailable'
    });
  }
};

// Get all unique tags with product counts (public)
const getAllTags = async (req, res) => {
  try {
    const tagsWithCounts = await Product.getAllTagsWithCount();
    res.json({
      success: true,
      data: tagsWithCounts
    });
  } catch (error) {
    console.log('⚠️  Database connection failed, using mock data for tags');
    const tagCounts = {};

    mockProducts.forEach(product => {
      if (product.tag) {
        tagCounts[product.tag] = (tagCounts[product.tag] || 0) + 1;
      }
    });

    const tagsWithCounts = Object.entries(tagCounts).map(([tag, count]) => ({
      tag,
      count
    }));

    res.json({
      success: true,
      data: tagsWithCounts,
      message: 'Using mock data - database connection unavailable'
    });
  }
};

// Get all unique brands with product counts (public)
const getAllBrands = async (req, res) => {
  try {
    const brandsWithCounts = await Product.getAllBrandsWithCount();
    res.json({
      success: true,
      data: brandsWithCounts
    });
  } catch (error) {
    console.log('⚠️  Database connection failed, using mock data for brands');
    const brandCounts = {};

    mockProducts.forEach(product => {
      if (product.brand) {
        brandCounts[product.brand] = (brandCounts[product.brand] || 0) + 1;
      }
    });

    const brandsWithCounts = Object.entries(brandCounts).map(([brand, count]) => ({
      brand,
      count
    }));

    res.json({
      success: true,
      data: brandsWithCounts,
      message: 'Using mock data - database connection unavailable'
    });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByTag,
  getProductsByBrand,
  searchProducts,
  getAllTags,
  getAllBrands
};
