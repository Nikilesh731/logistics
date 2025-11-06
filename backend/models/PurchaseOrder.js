const mongoose = require('mongoose');

const poItemSchema = new mongoose.Schema({
  item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
  quantity: { type: Number, required: true },
  unit_price: { type: Number, required: true },
}, { _id: false });

const purchaseOrderSchema = new mongoose.Schema({
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier', required: true },
  items: [poItemSchema],
  status: { type: String, enum: ['pending', 'placed', 'received', 'cancelled'], default: 'pending' },
  created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  expected_date: { type: Date },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('PurchaseOrder', purchaseOrderSchema);
