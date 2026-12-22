const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    image: { type: String, required: true },
    company: { type: String, required: true },
    item_name: { type: String, required: true },
    category: {
      type: String,
      enum: ['Men', 'Women', 'Kids', 'Home & Living', 'Beauty'],
      default: 'Women',
    },
    original_price: { type: Number, required: true },
    current_price: { type: Number, required: true },
    discount_percentage: { type: Number, default: 0 },
    return_period: { type: Number, default: 14 },
    delivery_date: { type: String, default: '3-5 Business Days' },
    rating: {
      stars: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Item || mongoose.model('Item', itemSchema);
