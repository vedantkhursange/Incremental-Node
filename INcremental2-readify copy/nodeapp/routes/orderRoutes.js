const express = require('express');
const router = express.Router();
const { getAllOrders, deleteOrder } = require('../controllers/orderController');

// GET /order/getAllOrders
router.get('/order/getAllOrders', getAllOrders);

// DELETE /order/deleteOrder/:id
router.delete('/order/deleteOrder/:id', deleteOrder);

module.exports = router;
