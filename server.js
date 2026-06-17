const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Helper to load JSON data
function loadData(filename) {
  try {
    const filePath = path.join(__dirname, 'data', filename);
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (err) {
    console.error(`Error loading data from ${filename}:`, err.message);
    return []; // Return empty array as fallback
  }
}

// ─── Page Routes ────────────────────────────────────────────
app.get('/', (req, res) => {
  const contacts = loadData('contacts.json');
  const resources = loadData('resources.json');
  res.render('index', {
    title: 'SafeHer — Women Safety Platform',
    page: 'home',
    contacts: contacts.slice(0, 4),
    articles: resources.filter(r => r.type === 'article').slice(0, 3)
  });
});

app.get('/contacts', (req, res) => {
  const contacts = loadData('contacts.json');
  res.render('contacts', {
    title: 'Emergency Contacts — SafeHer',
    page: 'contacts',
    contacts
  });
});

app.get('/help-centers', (req, res) => {
  const centers = loadData('help-centers.json');
  res.render('help-centers', {
    title: 'Nearby Help Centers — SafeHer',
    page: 'help-centers',
    centers
  });
});

app.get('/legal-rights', (req, res) => {
  const rights = loadData('legal-rights.json');
  res.render('legal-rights', {
    title: 'Know Your Legal Rights — SafeHer',
    page: 'legal-rights',
    rights
  });
});

app.get('/safety-tips', (req, res) => {
  const tips = loadData('safety-tips.json');
  res.render('safety-tips', {
    title: 'Safety Tips — SafeHer',
    page: 'safety-tips',
    tips
  });
});

app.get('/resources', (req, res) => {
  const resources = loadData('resources.json');
  res.render('resources', {
    title: 'Awareness Resources — SafeHer',
    page: 'resources',
    resources
  });
});

// ─── API Routes ─────────────────────────────────────────────
app.get('/api/contacts', (req, res) => {
  res.json(loadData('contacts.json'));
});

app.get('/api/help-centers', (req, res) => {
  res.json(loadData('help-centers.json'));
});

app.get('/api/legal-rights', (req, res) => {
  res.json(loadData('legal-rights.json'));
});

app.get('/api/safety-tips', (req, res) => {
  res.json(loadData('safety-tips.json'));
});

app.get('/api/resources', (req, res) => {
  res.json(loadData('resources.json'));
});

// ─── Start Server ───────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  🛡️  SafeHer server running at http://localhost:${PORT}\n`);
});
