const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/ordersController');
const { ORDER_COLLECTIONS } = require('../config/constants');

// GET /api/orders - Get all unshipped orders (default)
router.get('/', ordersController.getAllOrders);

// GET /api/orders/:orderType - Get all orders by type (unshipped, pending, canceled, cancelled, shipped) with pagination
router.get('/:orderType', (req, res, next) => {
  const { orderType } = req.params;
  
  // Normalize 'cancelled' to 'canceled' for consistency
  const normalizedType = orderType === 'cancelled' ? 'canceled' : orderType;
  
  // Check if it's a valid order type (check both original and normalized)
  const collectionName = ORDER_COLLECTIONS[normalizedType] || ORDER_COLLECTIONS[orderType];
  
  if (collectionName) {
    // Update req.params with normalized type for controller
    req.params.orderType = normalizedType;
    return ordersController.getAllOrders(req, res);
  }
  
  // If not a valid order type, return error
  return res.status(400).json({
    success: false,
    error: `Invalid order type: ${orderType}. Valid types are: unshipped, pending, canceled, cancelled, shipped`
  });
});

module.exports = router;
