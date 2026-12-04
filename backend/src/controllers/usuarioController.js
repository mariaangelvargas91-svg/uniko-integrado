// Controlador de usuarios: listar, buscar por id, cambiar contrasena y eliminar.
const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');
const { validarCredenciales } = require('../utils/validaciones');

/** GET /api/usuarios -> lista de usuarios (sin mostrar contrasenas). */
async function listar(req, res, next) {
  try {
    const usuarios = await Usuario.find().select('usuario createdAt');
    res.status(200).json({ ok: true, total: usuarios.length, usuarios });
  } catch (err) {
    next(err);
  }
}

/** GET /api/usuarios/:id -> busca un usuario por su identificador. */
async function obtener(req, res, next) {
  try {
    const usuario = await Usuario.findById(req.params.id).select('usuario createdAt');
    if (!usuario) {
      return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado.' });
    }
    res.status(200).json({ ok: true, usuario });
  } catch (err) {
    next(err);
  }
}

/** PUT /api/usuarios/:id -> cambia la contrasena. Body: { password } */
async function actualizar(req, res, next) {
  try {
    const { password } = req.body || {};
    // Se reutiliza la validacion con un nombre de usuario valido de relleno
    const error = validarCredenciales('usuario_ok', password);
    if (error) {
      return res.status(400).json({ ok: false, mensaje: error });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const actualizado = await Usuario.findByIdAndUpdate(req.params.id, { passwordHash }, { new: true });
    if (!actualizado) {
      return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado.' });
    }
    res.status(200).json({ ok: true, mensaje: 'Contraseña actualizada correctamente.' });
  } catch (err) {
    next(err);
  }
}

/** DELETE /api/usuarios/:id -> elimina un usuario. */
async function eliminar(req, res, next) {
  try {
    const eliminado = await Usuario.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado.' });
    }
    res.status(200).json({ ok: true, mensaje: 'Usuario eliminado correctamente.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listar, obtener, actualizar, eliminar };
