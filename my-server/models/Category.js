const mongoose = require('mongoose');
const CategorySchema = new mongoose.Schema({
  CategoryId:     { type: String, required: true, unique: true },
  CategoryName:   { type: String, required: true },
  Description:    { type: String }
});
module.exports = mongoose.model('Category', CategorySchema, 'categories');
 