const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
  ProductId:   { type: String, required: true, unique: true },
  ProductName: { type: String, required: true },
  Price:       { type: Number, required: true },
  MadeBy:      { type: String },
  CategoryId:  { type: String },
  Image:       { type: String },
  Stock:       { type: Number, default: 0 }
});
module.exports = mongoose.model('Product', ProductSchema, 'products');