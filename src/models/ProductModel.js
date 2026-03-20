const productSchema = new mongoose.Schema({
  product_id: {
    type: String,
    required: true,
    unique: true
  },
  product_name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  }
}, { collection: 'ProductCollection' });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;