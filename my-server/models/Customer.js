const mongoose = require('mongoose');
const CustomerSchema = new mongoose.Schema({
  CustomerId:     { type: String, required: true, unique: true },
  Name:           { type: String, required: true },
  Email:          { type: String, required: true, unique: true },
  Password:       { type: String, required: true },
  Phone:          { type: String },
  TotalPurchase:  { type: Number, default: 0 }
});
module.exports = mongoose.model('Customer', CustomerSchema, 'customers');