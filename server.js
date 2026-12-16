
require('dotenv').config();

const express = require('express');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'Public')));

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;

app.get('/api/status', (_req, res) => {
  res.json({
    status: 'connected',
    paymentsEnabled: false,
    message: 'Servidor de rifa NS200 activo.'
  });
});

// Consultar los 1.000 números de la rifa
app.get('/api/numeros', async (_req, res) => {
  if (!supabase) {
    return res.status(503).json({
      error: 'Base de datos no configurada.'
    });
  }

  try {
    const { data, error } = await supabase
      .from('numeros')
      .select('numero, estado, reservado_hasta')
      .order('numero', { ascending: true });

    if (error) throw error;

    res.json(data);
  } catch (error) {
    console.error('Error consultando números:', error.message);

    res.status(500).json({
      error: 'No se pudieron consultar los números.'
    });
  }
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Rifa NS200 disponible en puerto ${port}`);
});
