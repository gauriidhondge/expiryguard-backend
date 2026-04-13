const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: ['Food', 'Medicine', 'Dairy', 'Cosmetics', 'Beverage', 'Household', 'Other'],
      default: 'Other',
    },
    mfgDate: {
      type: String,
      default: null,
    },
    expDate: {
      type: String,
      required: [true, 'Expiry date is required'],
    },
    icon: {
      type: String,
      default: '📦',
    },
    productImage: {
      type: String, // base64 data URL stored directly
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema);
