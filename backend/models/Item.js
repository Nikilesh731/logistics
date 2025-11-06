const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  sku: { type: String, required: true, trim: true, unique: true, index: true },
  name: { type: String, required: true, trim: true, index: true },
  description: { type: String },
  quantity: { type: Number, default: 0 },
  location: { type: String, trim: true },
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier' },
  reorder_level: { type: Number, default: 0 },
}, { timestamps: true });

itemSchema.index({ sku: 1 });
itemSchema.index({ name: 1 });

module.exports = mongoose.model('Item', itemSchema);
