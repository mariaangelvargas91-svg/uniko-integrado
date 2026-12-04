// Aplicacion Express: configura middlewares y rutas. Se separa de server.js
// para poder probarla sin abrir el puerto ni conectar a la base de datos.
const express = require('express');
const cors = require('cors');
const authRoutes = require('./src/routes/authRoutes');
const usuarioRoutes = require('./src/routes/usuarioRoutes');
const clienteRoutes = require('./src/routes/clienteRoutes');
const pedidoRoutes = require('./src/routes/pedidoRoutes');
const { noEncontrada, manejarErrores } = require('./src/middlewares/errores');

const app = express();

// CORS_ORIGIN limita quien puede consumir la API (ej. la URL del front desplegado).
// Si no se define, se permite cualquier origen (util en desarrollo).
const origen = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*';
app.use(cors({ origin: origen }));
app.use(express.json());

// Ruta de comprobacion para saber si la API esta activa
app.get('/', (req, res) => {
  res.json({ mensaje: 'API Uniko funcionando' });
});

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/pedidos', pedidoRoutes);

app.use(noEncontrada);
app.use(manejarErrores);

module.exports = app;
