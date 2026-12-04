// Modelo Usuario: coleccion "usuarios".
const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema(
  {
    // Nombre de usuario unico, sin espacios y en minusculas
    usuario: { type: String, required: true, unique: true, trim: true, lowercase: true },
    // La contrasena NUNCA se guarda en texto plano: se guarda su hash (cifrado)
    passwordHash: { type: String, required: true },
  },
  { timestamps: true } // agrega createdAt y updatedAt automaticamente
);

module.exports = mongoose.model('Usuario', usuarioSchema);
