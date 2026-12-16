
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.send("Bhai mera server chal gaya!");
});

// Ye wala kaam karega - link la ke dega
app.get('/download', async (req, res) => {
  const fileUrl = req.query.url;
  if (!fileUrl) return res.send("Bhai url to de!");

  try {
    const response = await fetch(fileUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });

    if (!response.ok) return res.send("Link se file nahi mili!");

    // File ka naam aur type bhej rahe hain taaki download ho jaye
    res.setHeader('Content-Disposition', 'attachment; filename="downloaded-file"');
    res.setHeader('Content-Type', response.headers.get('content-type') || 'application/octet-stream');

    // File ko seedha user ko bhej do
    const buffer = Buffer.from(await response.arrayBuffer());
    res.send(buffer);

  } catch (e) {
    res.send("Error aa gaya: " + e.message);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server chal gaya port " + PORT));
