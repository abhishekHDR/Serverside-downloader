const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Bhai mera server chal gaya! 🔥');
});

app.listen(PORT, () => {
  console.log('Server chal raha hai');
});
