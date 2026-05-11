const express = require('express');
const router = express.Router();
const { authenticate, requireAdmin } = require('../middleware/auth');
const OrderService = require('../services/orderService');

// Get all orders (admin only)
router.get('/orders/all', requireAdmin, async (req, res) => {
  try {
    const orders = await OrderService.getAllOrders();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Apply auth middleware to all routes below
router.use(authenticate);

// Create a new order
router.post('/orders', async (req, res) => {
  try {
    const { productId, quantity, userId } = req.body;
    const order = await OrderService.createOrder(productId, quantity, userId);
    res.status(201).json(order);
  } catch (err) {
    if (err.message === 'Insufficient stock') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Order creation failed' });
  }
});

// Get orders for the logged-in user
router.get('/orders', async (req, res) => {
  try {
    const orders = await OrderService.getUserOrders(req.query.userId);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

module.exports = router;
