const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Rutas
const matriculasRoutes = require('./routes/matriculas.routes');
const facturasRoutes = require('./routes/facturas.routes');
const usuariosRoutes = require('./routes/usuarios.routes');

app.use('/api/matriculas', matriculasRoutes);
app.use('/api/facturas', facturasRoutes);
app.use('/api/usuarios', usuariosRoutes);

// Ruta simple
app.get('/', (req, res) => {
  res.json({ message: 'Backend del Acueducto Villamoreno — funcionando' });
});

// Conexión a MongoDB (usa MONGODB_URI en .env dentro de frontend/backend)
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/acueducto_villamoreno';
mongoose.connect(mongoUri)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error conectando a MongoDB:', err.message));

app.listen(PORT, () => console.log(`Servidor backend corriendo en http://localhost:${PORT}`));
