const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  full_name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  username: { type: String, required: true, unique: true, trim: true, index: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['warehouse_manager', 'supplier', 'admin'], default: 'warehouse_manager' },
  company_name: { type: String, trim: true },
  contact_phone: { type: String, trim: true },
  company_address: { type: String, trim: true },
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

// create indexes (Mongoose will ensure them)
userSchema.index({ email: 1 });
userSchema.index({ username: 1 });

module.exports = mongoose.model('User', userSchema);
