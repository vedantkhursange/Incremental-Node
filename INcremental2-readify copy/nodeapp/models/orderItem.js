const mongoose = require('mongoose');
const { Schema } = mongoose;

// OrderItem schema:
// - quantity: number, required, min 1
// - price: number, required, min 0
// - book: ObjectId reference to Book, required
// - order: ObjectId reference to Order, required
// - timestamps: createdAt, updatedAt
const orderItemSchema = new Schema(
  {
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be a non-negative value'],
    },
    book: {
      type: Schema.Types.ObjectId,
      ref: 'Book',
      required: [true, 'Book reference is required'],
    },
    order: {
      type: Schema.Types.ObjectId,
      ref: 'Order',
      required: [true, 'Order reference is required'],
    },
  },
  {
    timestamps: true,
  }
);

// Export the model. Using singular 'OrderItem' as model name.
module.exports = mongoose.models.OrderItem || mongoose.model('OrderItem', orderItemSchema);
