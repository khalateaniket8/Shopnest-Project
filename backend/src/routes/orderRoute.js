const express = require('express');
const {admin} = require('../middleware/adminMiddleware');
const {protect} = require('../middleware/authMiddleware');
const {createOrder, getOrders, myOrders, UpdateOrderStatus} = require('../controller/orderController');

const router = express.Router();

router.route('/').post(protect, createOrder).get(protect, admin, getOrders);
router.route('/myorders').get(protect, myOrders);
router.route('/:id/status').put(protect, admin, UpdateOrderStatus);

module.exports = router;