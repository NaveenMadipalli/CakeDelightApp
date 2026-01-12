const express = require('express');
const axios = require('axios');
const cors = require('cors');  

const app = express();

app.use(cors());              
app.use(express.json());

// const CATALOG_URL = 'http://localhost:3001';
// const ORDER_URL   = 'http://localhost:3002';
// const RATING_URL  = 'http://localhost:3003';


const CATALOG_URL = "http://cakecatalog:3001";
const ORDER_URL   = "http://order:3002";
const RATING_URL  = "http://rating:3003";


app.get('/cakes', async (req, res) => {
  try {
    const response = await axios.get(`${CATALOG_URL}/cakes`, {
      params: req.query
    });
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching cakes:', error.message);
    res.status(500).json({ error: 'Cake service not available' });
  }
});

app.post('/cart', async (req, res) => {
  try {
    const response = await axios.post(`${ORDER_URL}/cart`, req.body);
    res.json(response.data);
  } catch (error) {
    console.error('Error adding to cart:', error.message);
    res.status(500).json({ error: 'Order service not available' });
  }
});

app.get('/cart', async (req, res) => {
  try {
    const response = await axios.get(`${ORDER_URL}/cart`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching cart:', error.message);
    res.status(500).json({ error: 'Order service not available' });
  }
});

app.delete('/cart/:cakeid', async (req, res) => {
  try {
    const response = await axios.delete(
      `${ORDER_URL}/cart/${req.params.cakeid}`
    );
    res.json(response.data);
  } catch (error) {
    console.error('Error removing item:', error.message);
    res.status(500).json({ error: 'Order service not available' });
  }
});

app.post('/checkout', async (req, res) => {
  try {
    const response = await axios.post(`${ORDER_URL}/checkout`);
    res.json(response.data);
  } catch (error) {
    console.error('Error during checkout:', error.message);
    res.status(500).json({ error: 'Checkout failed' });
  }
});

app.post('/rate', async (req, res) => {
  try {
    const response = await axios.post(`${RATING_URL}/rate`, req.body);
    res.json(response.data);
  } catch (error) {
    console.error('Error submitting rating:', error.message);
    res.status(500).json({ error: 'Rating service not available' });
  }
});
app.listen(3000, () => {
  console.log('✅ API Gateway running on http://localhost:3000');
});
