const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  discountPrice: Number,
  category: String,
  subCategory: String,
  brand: String,
  images: [String],
  sizes: [String],
  colors: [String],
  stock: { type: Number, required: true },
  sold: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
  specifications: Object,
  tags: [String],
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
