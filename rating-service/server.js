const express = require('express');
const app = express();
app.use(express.json());

let ratings = [];

app.post('/rate', (req, res) => {
  ratings.push(req.body);
  res.json({ message: 'Rating submitted', ratings });
});

app.listen(3003, () => console.log('Rating Service running on 3003'));
