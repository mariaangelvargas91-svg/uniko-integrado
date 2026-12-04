// Middleware que comprueba que el :id de la URL tenga formato valido de MongoDB.
// Si no lo tiene, responde 400 sin llegar al controlador.
const mongoose = require('mongoose');

function validarId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ ok: false, mensaje: 'El id no es válido.' });
  }
  next();
}

module.exports = validarId;
