const express = require('express');
const router = express.Router();
const Supplier = require('../models/Supplier');
const auth = require('../middleware/auth');

// GET /api/suppliers - list suppliers (simple)
router.get('/', async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ name: 1 }).limit(100);
    res.json(suppliers);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /api/suppliers/count - supplier count
router.get('/count', async (req, res) => {
  try {
    const count = await Supplier.countDocuments();
    res.json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// POST /api/suppliers - create supplier (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { name, contact_person, email, phone, address, notes } = req.body;
    if (!name) return res.status(400).json({ msg: 'Name required' });
    const supplier = new Supplier({ name, contact_person, email, phone, address, notes });
    await supplier.save();
    res.json(supplier);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /api/suppliers/:id
router.get('/:id', async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) return res.status(404).json({ msg: 'Supplier not found' });
    res.json(supplier);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
