const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  invoiceNumber: { type: String, required: true },
  items: [{
    description: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 }
  }],
  tax: { type: Number, default: 0 },      // percent
  discount: { type: Number, default: 0 }, // amount
  total: { type: Number, default: 0 },
  status: { type: String, enum: ['Draft', 'Sent', 'Paid'], default: 'Draft' },
  dueDate: Date
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);