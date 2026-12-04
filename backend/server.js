// Punto de entrada de la API de Uniko: lee las variables de entorno,
// conecta a MongoDB y pone a escuchar la aplicacion definida en app.js.
require('dotenv').config();
const app = require('./app');
const conectarBD = require('./src/config/db');

const PUERTO = process.env.PORT || 3000;

conectarBD().then(() => {
  app.listen(PUERTO, () => {
    console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
  });
});
