const express = require('express');
const cakes = require('./cakes.json');

const app = express();

app.get('/cakes', (req, res) => {
  let result = cakes;
  const { name, minPrice, maxPrice } = req.query;

  if (name) {
    result = result.filter(c =>
      c.name.toLowerCase().includes(name.toLowerCase())
    );
  }
  if (minPrice) result = result.filter(c => c.price >= minPrice);
  if (maxPrice) result = result.filter(c => c.price <= maxPrice);

  res.json(result);
});

app.listen(3001, () => console.log('CakeCatalog Service running on 3001'));
