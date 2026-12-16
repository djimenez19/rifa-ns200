
require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'Public')));

app.get('/api/status', (_req, res) => {
  res.json({
    status: 'prototype',
    paymentsEnabled: false,
    message: 'Prototipo: pagos deshabilitados.'
  });
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Rifa NS200 disponible en puerto ${port}`);
});
