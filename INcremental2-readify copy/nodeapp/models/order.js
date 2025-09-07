const mongoose = require('mongoose');
const { Schema } = mongoose;

// Order schema per specification:
// - orderDate: Date default now
// - orderStatus: enum required
// - shippingAddress: String required
// - billingAddress: String required
// - totalAmount: Number required min 0
// - user: ObjectId ref 'User' required
// - orderItems: array of ObjectId ref 'OrderItem'
// - timestamps true
const allowedStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const orderSchema = new Schema({
  orderDate: { type: Date, default: Date.now },
  orderStatus: { type: String, required: true, enum: allowedStatuses },
  shippingAddress: { type: String, required: true },
  billingAddress: { type: String, required: true },
  totalAmount: { type: Number, required: true, min: 0 },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  orderItems: [{ type: Schema.Types.ObjectId, ref: 'OrderItem' }]
}, { timestamps: true });

const MOrder = mongoose.models.Order || mongoose.model('Order', orderSchema);

// Export wrapper for controllers/tests.
module.exports = {
  find: (...args) => MOrder.find(...args),
  findById: (...args) => MOrder.findById(...args),
  create: (...args) => MOrder.create(...args),
  findByIdAndUpdate: (...args) => MOrder.findByIdAndUpdate(...args),
  findByIdAndDelete: (...args) => MOrder.findByIdAndDelete(...args)
};
