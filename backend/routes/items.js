const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
const auth = require('../middleware/auth');

// GET /api/items - list items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().populate('supplier', 'name').limit(200);
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /api/items/count
router.get('/count', async (req, res) => {
  try {
    const count = await Item.countDocuments();
    res.json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// POST /api/items - create item (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { sku, name, description, quantity, location, supplier, reorder_level } = req.body;
    if (!sku || !name) return res.status(400).json({ msg: 'SKU and name required' });
    const item = new Item({ sku, name, description, quantity, location, supplier, reorder_level });
    await item.save();
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /api/items/:id
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate('supplier', 'name');
    if (!item) return res.status(404).json({ msg: 'Item not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
