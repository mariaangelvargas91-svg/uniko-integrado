// Middlewares para rutas inexistentes (404) y errores inesperados (400/500).

/** Responde 404 cuando la ruta solicitada no existe. */
function noEncontrada(req, res) {
  res.status(404).json({ ok: false, mensaje: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
}

/** Responde con el codigo adecuado cuando ocurre un error inesperado. */
// eslint-disable-next-line no-unused-vars
function manejarErrores(err, req, res, next) {
  // JSON mal formado enviado por el cliente
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, mensaje: 'El JSON enviado no es válido.' });
  }
  console.error(err);
  res.status(500).json({ ok: false, mensaje: 'Error interno del servidor.' });
}

module.exports = { noEncontrada, manejarErrores };
