const express = require('express');
const app = express();

app.use(express.json());

let cart = [];

app.post('/cart', (req, res) => {
  cart.push(req.body);
  res.json({ message: 'Added to cart', cart });
});

app.get('/cart', (req, res) => {
  res.json(cart);
});


app.delete('/cart/:cakeid', (req, res) => {
  const cakeid = Number(req.params.cakeid);
  cart = cart.filter(item => item.cakeid !== cakeid);
  res.json({ message: 'Item removed', cart });
});


app.post('/checkout', (req, res) => {
  const checkedOutItems = [...cart]; 
  cart = [];

  res.json({
    message: 'Checkout successful',
    items: checkedOutItems
  });
});


app.listen(3002, () =>
  console.log('Order Service running on port 3002')
);
