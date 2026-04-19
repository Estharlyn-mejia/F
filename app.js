require('dotenv').config();

console.log('DB_HOST:', process.env.DB_HOST);

const express = require('express');
require('dotenv').config();

const productoRoutes = require('./routes/productoRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

// Ruta base (prueba)
app.get('/', (req, res) => {
  res.send('API funcionando 🚀');
});

// 👇 AQUÍ conectas tus rutas
app.use('/api/productos', productoRoutes);

// Middleware de errores
app.use(errorHandler);

// Servidor
app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});