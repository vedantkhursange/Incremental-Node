const Order = require('../models/order');

async function getAllOrders(req, res) {
  try {
    // support chained mocks: Order.find().populate(...).exec()
    const query = Order.find({});
    if (typeof query.populate === 'function') {
      query.populate('user', 'username email mobileNumber');
      query.populate({
        path: 'orderItems.book',
        select: 'title category coverImage price'
      });
      const orders = typeof query.exec === 'function' ? await query.exec() : await query;
      return res.status(200).json(orders);
    }
    const orders = await Order.find({});
    return res.status(200).json(orders);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function deleteOrder(req, res) {
  try {
    const { id } = req.params;
    const deleted = await Order.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: `Cannot find any order with ID ${id}` });
    return res.status(200).json({ message: 'Order Deleted Successfully' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = {
  getAllOrders,
  deleteOrder
};
