const express = require('express');
const {
  createOrder,
  verifyPayment,
  getMyOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const { protect, isAdmin } = require('../middleware/auth');

const router = express.Router();

// All order routes require authentication
router.use(protect);

// Customer routes
router.post('/create', createOrder);
router.post('/verify', verifyPayment);
router.get('/', getMyOrders);
router.get('/:id', getOrder);

// Admin routes
router.get('/admin/all', isAdmin, getAllOrders);
router.put('/:id/status', isAdmin, updateOrderStatus);

module.exports = router;
