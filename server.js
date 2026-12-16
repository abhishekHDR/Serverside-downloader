const express = require('express');
const cors = require('cors');
const ytdlp = require('yt-dlp-exec');
const app = express();
app.use(cors());
app.use(express.static(__dirname));

// Purana wala - direct file ke liye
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

// Naya wala - YouTube ke liye
app.get('/yt', async (req, res) => {
  const ytUrl = req.query.url;
  if (!ytUrl) return res.send("Bhai YouTube url to de!");
  try {
    // YouTube se best mp4 link nikal rahe hain
    const output = await ytdlp(ytUrl, {
      dumpSingleJson: true,
      noCheckCertificates: true,
      noWarnings: true,
      preferFreeFormats: true,
      addHeader: ['referer:youtube.com', 'user-agent:Mozilla/5.0']
    });
    const info = JSON.parse(output.stdout);
    // mp4 wala format dhoondo
    let format = info.formats?.reverse().find(f => f.ext === 'mp4' && f.url && f.vcodec !== 'none' && f.acodec !== 'none');
    if (!format) format = info.formats?.reverse().find(f => f.url);
    if (!format) return res.send("Video ka link nahi mila!");

    // Video ko download kara do
    res.redirect(format.url);
  } catch (e) {
    res.send("YT Error: " + e.message);
  }
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server chal gaya port " + PORT));
