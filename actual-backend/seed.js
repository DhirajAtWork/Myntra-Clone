const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const mongoose = require('mongoose');
const connectDB = require('./db/connect');
const Item = require('./models/Item');
const items = require('./data/seedData');

async function seed() {
  try {
    await connectDB();

    const ops = items.map((item) => ({
      updateOne: {
        filter: { id: item.id },
        update: { $set: item },
        upsert: true,
      },
    }));

    const result = await Item.bulkWrite(ops);
    const total = await Item.countDocuments();

    console.log(
      `Seeded items from items.json -> upserted: ${result.upsertedCount}, modified: ${result.modifiedCount}, total in DB: ${total}`
    );
  } finally {
    await mongoose.disconnect();
  }
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
