// Modelo Cliente: coleccion "clientes". Guarda los datos de contacto y las
// medidas (en cm) necesarias para confeccionar una blusa a medida.
const mongoose = require('mongoose');

const clienteSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    apellido: { type: String, required: true, trim: true },
    telefono: { type: String, required: true, trim: true },
    correo: { type: String, trim: true, lowercase: true, default: '' },
    // Medidas del cliente en centimetros (opcionales)
    medidas: {
      busto: Number,
      cintura: Number,
      cadera: Number,
      espalda: Number,
      hombro: Number,
      largo: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cliente', clienteSchema);
