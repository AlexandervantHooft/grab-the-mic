const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

const txtFile = 'lyric_250_unique_words.txt';
// const txtFile = 'test_file.txt';

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// Default route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve the iPad page
app.get('/ipad', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'ipad.html'));
});

// Keep track of used words
let usedWords = new Set();

app.get('/api/random-word', (req, res) => {
  const txtFilePath = path.join(__dirname, 'data', txtFile);

  fs.readFile(txtFilePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading the file:', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }

    // Split the file content into an array of words
    const words = data.split(/\r?\n/).filter(word => word.trim() !== '');

    // Filter out words that have already been used
    const availableWords = words.filter(word => !usedWords.has(word));

    if (availableWords.length === 0) {
      // Reset the used words list if all words have been used
      usedWords.clear();
      return res.json({ message: 'All words have been used. Resetting the list.' });
    }

    // Pick a random word from the available words
    const randomWord = availableWords[Math.floor(Math.random() * availableWords.length)];

    // Add the word to the used words set
    usedWords.add(randomWord);

    res.json({ word: randomWord });
  });
});

// Start the server
app.listen(PORT, function () {
  console.log('Server is running on http://localhost:' + PORT);
});