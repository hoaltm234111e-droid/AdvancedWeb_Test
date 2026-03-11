const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
  OrderId:   { type: String, required: true, unique: true },
  CustomerId:{ type: String, required: true },
  OrderDate: { type: String },
  Status:    { type: String, default: 'pending' }, // pending | paid
  Total:     { type: Number, default: 0 }
});
module.exports = mongoose.model('Order', OrderSchema, 'orders');