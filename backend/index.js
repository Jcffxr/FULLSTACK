// index.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Item = require('./models/Item');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors()); // permite solicitudes desde cualquier origen (para dev)
app.use(express.json()); // parsea JSON del body

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB conectado'))
.catch(err => {
  console.error('Error al conectar MongoDB:', err.message);
  process.exit(1);
});

/*
  Endpoints:
  GET  /api/items  -> lista items
  POST /api/items  -> crea item { name }
*/

// GET -> devuelve todos los items
app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

// POST -> crear un item
app.post('/api/items', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || name.trim().length === 0) {
      return res.status(400).json({ message: 'El nombre es requerido' });
    }
    const newItem = new Item({ name: name.trim() });
    const saved = await newItem.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
