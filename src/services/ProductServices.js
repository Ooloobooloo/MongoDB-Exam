const Product = require('../models/Product');

// Lấy tất cả sản phẩm
const getAllProducts = async () => {
  try {
    const products = await Product.find();
    return products;
    } catch (error) {   
    console.error('Error fetching products:', error);
    throw error;
    }
};