const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.static(__dirname));

// Direct file ke liye
app.get('/download', async (req, res) => {
  const fileUrl = req.query.url;
  if (!fileUrl) return res.send("Bhai url to de!");
  try {
    const response = await fetch(fileUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!response.ok) return res.send("Link se file nahi mili!");
    res.setHeader('Content-Disposition', 'attachment; filename="downloaded-file"');
    res.setHeader('Content-Type', response.headers.get('content-type') || 'application/octet-stream');
    const buffer = Buffer.from(await response.arrayBuffer());
    res.send(buffer);
  } catch (e) { res.send("Error aa gaya: " + e.message); }
});

// YouTube ke liye - Cobalt se
app.get('/yt', async (req, res) => {
  const ytUrl = req.query.url;
  if (!ytUrl) return res.send("Bhai YouTube url to de!");
  try {
    const response = await fetch("https://api.cobalt.tools/api/json", {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ url: ytUrl, vQuality: "720", filenamePattern: "basic", isAudioOnly: false })
    });
    const data = await response.json();
    if (!data.url) return res.send("YT Error: Cobalt se link nahi mila! " + JSON.stringify(data));
    res.redirect(data.url);
  } catch (e) {
    res.send("YT Error: " + e.message);
  }
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server chal gaya port " + PORT));
