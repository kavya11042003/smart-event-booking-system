const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend Running');
});

app.post('/book', (req, res) => {
  const { event } = req.body;

  res.json({
    success: true,
    message: `Booking confirmed for ${event}`
  });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
