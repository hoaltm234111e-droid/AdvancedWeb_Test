const mongoose = require('mongoose');
const EmployeeSchema = new mongoose.Schema({
  EmployeeId:     { type: String, required: true, unique: true },
  Name:           { type: String, required: true },
  Email:          { type: String, required: true, unique: true },
  Password:       { type: String, required: true },
  Role:           { type: String, default: 'staff' }, // staff | manager | admin
});
module.exports = mongoose.model('Employee', EmployeeSchema, 'employees');