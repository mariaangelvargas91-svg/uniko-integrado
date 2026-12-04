// Modelo Pedido: coleccion "pedidos". Cada pedido pertenece a un cliente
// (referencia por id, equivalente a la llave foranea en una base SQL).
const mongoose = require('mongoose');

const ESTADOS = ['PENDIENTE', 'EN_PROCESO', 'ENTREGADO'];

const pedidoSchema = new mongoose.Schema(
  {
    cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Cliente', required: true },
    descripcion: { type: String, required: true, trim: true, maxlength: 255 },
    fechaPedido: { type: Date, required: true, default: Date.now },
    fechaEntrega: { type: Date, default: null },
    estado: { type: String, enum: ESTADOS, default: 'PENDIENTE' },
    precio: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Pedido', pedidoSchema);
module.exports.ESTADOS = ESTADOS;
