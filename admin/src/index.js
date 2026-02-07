const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const bcrypt = require('bcryptjs');
const config = require('./config');
const Admin = require('./models/Admin');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/instances', require('./routes/instances'));
app.use('/api', require('./routes/nginx'));

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

async function seedAdmin() {
  const count = await Admin.countDocuments();
  if (count === 0) {
    const password = Buffer.from(config.defaultPasswordB64, 'base64').toString('utf-8');
    const passwordHash = await bcrypt.hash(password, 12);
    await Admin.create({ username: 'admin', passwordHash });
    console.log('Default admin account created (username: admin)');
  }
}

async function start() {
  await mongoose.connect(config.mongoUri);
  console.log('Connected to MongoDB');

  await seedAdmin();

  app.listen(config.port, () => {
    console.log(`Admin server listening on port ${config.port}`);
  });
}

start().catch(err => {
  console.error('Failed to start:', err);
  process.exit(1);
});
