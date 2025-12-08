const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// Default route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
app.listen(PORT, function () {
  console.log('Server is running on http://localhost:' + PORT);
});

app.get('/api/random-word', (req, res) => {
  const txtFilePath = path.join(__dirname, 'data', 'lyric_words.txt');

fs.readFile(txtFilePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading the file:', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }

    const words = data.split(/\r?\n/).filter(word => word.trim() !== '');
    const randomWord = words[Math.floor(Math.random() * words.length)];
    res.json({ word: randomWord });
  });
});