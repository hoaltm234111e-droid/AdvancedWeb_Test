const mongoose = require('mongoose');
const OrderDetailSchema = new mongoose.Schema({
  OrderDetailId: { type: String, required: true, unique: true },
  OrderId:       { type: String, required: true },
  ProductId:     { type: String, required: true },
  Quantity:      { type: Number, required: true },
  UnitPrice:     { type: Number, required: true }
});
module.exports = mongoose.model('OrderDetail', OrderDetailSchema, 'orderdetails');