const express = require('express');
const router = express.Router();
const PurchaseOrder = require('../models/PurchaseOrder');
const auth = require('../middleware/auth');

// GET /api/orders - list recent orders
router.get('/', async (req, res) => {
  try {
    const orders = await PurchaseOrder.find().populate('supplier', 'name').sort({ createdAt: -1 }).limit(100);
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /api/orders/count
router.get('/count', async (req, res) => {
  try {
    const count = await PurchaseOrder.countDocuments();
    res.json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// POST /api/orders - create PO (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { supplier, items, expected_date, notes } = req.body;
    if (!supplier || !items || !Array.isArray(items) || items.length === 0) return res.status(400).json({ msg: 'Supplier and items required' });
    const po = new PurchaseOrder({ supplier, items, expected_date, notes, created_by: req.user.id });
    await po.save();
    res.json(po);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /api/orders/:id
router.get('/:id', async (req, res) => {
  try {
    const po = await PurchaseOrder.findById(req.params.id).populate('supplier', 'name').populate('items.item', 'name sku');
    if (!po) return res.status(404).json({ msg: 'Order not found' });
    res.json(po);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
