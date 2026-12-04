// Conexion a MongoDB usando Mongoose. La direccion sale del archivo .env
// para no escribir datos sensibles dentro del codigo fuente.
const mongoose = require('mongoose');

const URI_POR_DEFECTO = 'mongodb://127.0.0.1:27017/uniko_proyecto';

/** Conecta a la base de datos. Si falla, termina el programa con un mensaje claro. */
async function conectarBD() {
  try {
    await mongoose.connect(process.env.MONGO_URI || URI_POR_DEFECTO);
    console.log('Conectado a MongoDB');
  } catch (error) {
    console.error('No fue posible conectar a MongoDB:', error.message);
    process.exit(1);
  }
}

module.exports = conectarBD;
