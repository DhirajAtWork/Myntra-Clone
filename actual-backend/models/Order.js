const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        id: { type: String, required: true },
        item_name: { type: String, required: true },
        company: { type: String, required: true },
        current_price: { type: Number, required: true },
        original_price: { type: Number, required: true },
        image: { type: String },
      },
    ],
    totalMRP: { type: Number, required: true },
    totalDiscount: { type: Number, required: true },
    convenienceFee: { type: Number, required: true },
    finalPayment: { type: Number, required: true },
    status: { type: String, default: 'Confirmed' },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Order || mongoose.model('Order', orderSchema);
