const fs = require('fs');
const path = require('path');

const CATEGORY_BY_ID = {
  '001': 'Women',
  '002': 'Women',
  '003': 'Women',
  '004': 'Men',
  '005': 'Men',
  '006': 'Men',
  '007': 'Men',
  '008': 'Beauty',
};

function loadItemsFromJson() {
  const jsonPath = path.resolve(__dirname, '../items.json');
  const raw = fs.readFileSync(jsonPath, 'utf-8');
  const parsed = JSON.parse(raw);
  const items = Array.isArray(parsed.items) ? parsed.items : [];

  return items.map((item) => ({
    ...item,
    image: item.image && !item.image.startsWith('/') && !item.image.startsWith('http')
      ? `/${item.image}`
      : item.image,
    category: item.category || CATEGORY_BY_ID[item.id] || 'Women',
    return_period: item.return_period ?? 14,
    delivery_date: item.delivery_date || '3-5 Business Days',
  }));
}

module.exports = loadItemsFromJson();
