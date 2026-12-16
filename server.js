const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// YOUTUBE VIA COBALT - NO yt-dlp NEEDED
app.get('/yt', async (req, res) => {
  try {
    const videoUrl = req.query.url;
    if (!videoUrl) return res.status(400).json({ error: 'URL missing' });

    const r = await fetch('https://api.cobalt.tools/api/json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        url: videoUrl,
        vCodec: 'h264',
        vQuality: '720',
        aFormat: 'mp3',
        isAudioOnly: false
      })
    });

    const data = await r.json();
    console.log('cobalt:', data);

    if (data.url) return res.redirect(data.url);
    if (data.picker) return res.json({ picker: data.picker });

    return res.status(500).json({ error: 'Cobalt failed', details: data });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'YT Error', details: String(e) });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on ' + PORT));
