const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const connectDB = require('./db/connect');
const Item = require('./models/Item');
const Order = require('./models/Order');
const initialItems = require('./data/seedData');

const app = express();

app.use(cors());
app.use(express.json());

/**
 * Ensure the items collection is populated on first run.
 */
async function ensureSeeded() {
  const count = await Item.countDocuments();
  if (count === 0) {
    await Item.insertMany(initialItems);
  }
}

const apiRouter = express.Router();

apiRouter.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'API working' });
});

apiRouter.get('/health', async (_req, res) => {
  try {
    await connectDB();
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

apiRouter.get('/items', async (req, res) => {
  try {
    await connectDB();
    await ensureSeeded();

    const { category, q } = req.query;
    const filter = {};
    if (category && category !== 'All') {
      filter.category = category;
    }
    if (q && q.trim()) {
      const regex = new RegExp(q.trim(), 'i');
      filter.$or = [{ item_name: regex }, { company: regex }, { category: regex }];
    }

    const items = await Item.find(filter).sort({ id: 1 }).lean();
    res.json({ items });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch items.', error: error.message });
  }
});

apiRouter.get('/items/:id', async (req, res) => {
  try {
    await connectDB();
    const item = await Item.findOne({ id: req.params.id }).lean();
    if (!item) {
      return res.status(404).json({ message: 'Item not found.' });
    }
    res.json({ item });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch item.', error: error.message });
  }
});

apiRouter.post('/items', async (req, res) => {
  try {
    await connectDB();
    const itemData = req.body;
    const newItem = await Item.create({
      ...itemData,
      id: itemData.id || Date.now().toString(),
    });
    res.status(201).json({ message: 'Stored new item.', item: newItem });
  } catch (error) {
    res.status(400).json({ message: 'Failed to create item.', error: error.message });
  }
});

apiRouter.post('/orders', async (req, res) => {
  try {
    await connectDB();
    const { items, totalMRP, totalDiscount, convenienceFee, finalPayment } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item.' });
    }
    const order = await Order.create({
      items,
      totalMRP,
      totalDiscount,
      convenienceFee,
      finalPayment,
    });
    res.status(201).json({ message: 'Order placed successfully!', order });
  } catch (error) {
    res.status(500).json({ message: 'Failed to place order.', error: error.message });
  }
});

app.use('/api', apiRouter);
app.use('/', apiRouter);

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
