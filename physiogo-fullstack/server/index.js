const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DATA_DIR = path.join(__dirname, 'data');
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.json');

// ensure feedback file exists
if (!fs.existsSync(FEEDBACK_FILE)) {
  fs.writeFileSync(FEEDBACK_FILE, JSON.stringify([]));
}

app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', time: Date.now() });
});

app.get('/api/feedback', (req, res) => {
  const raw = fs.readFileSync(FEEDBACK_FILE, 'utf8');
  const arr = JSON.parse(raw || '[]');
  res.json(arr);
});

app.post('/api/feedback', (req, res) => {
  const entry = {
    id: Date.now(),
    douleur: req.body.douleur,
    fatigue: req.body.fatigue,
    difficulte: req.body.difficulte,
    note: req.body.note || null,
    createdAt: new Date().toISOString()
  };
  const raw = fs.readFileSync(FEEDBACK_FILE, 'utf8');
  const arr = JSON.parse(raw || '[]');
  arr.push(entry);
  fs.writeFileSync(FEEDBACK_FILE, JSON.stringify(arr, null, 2));
  res.json({ ok: true, entry });
});

app.get('/api/badges', (req, res) => {
  // simple mock
  res.json([
    { id: 1, title: '3 séances validées', icon: '🏅' },
    { id: 2, title: '1 semaine sans manquer', icon: '🔥' },
    { id: 3, title: 'Progression continue', icon: '📈' }
  ]);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log('PhysioGo server listening on port', PORT);
});
