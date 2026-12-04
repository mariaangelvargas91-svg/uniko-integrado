// Controlador de autenticacion: registro e inicio de sesion.
const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');
const { validarCredenciales } = require('../utils/validaciones');

/** POST /api/auth/registro -> crea un usuario. Body: { usuario, password } */
async function registrar(req, res, next) {
  try {
    const { usuario, password } = req.body || {};

    const error = validarCredenciales(usuario, password);
    if (error) {
      return res.status(400).json({ ok: false, mensaje: error });
    }

    // El usuario se guarda siempre sin espacios y en minusculas
    const nombre = usuario.trim().toLowerCase();
    if (await Usuario.findOne({ usuario: nombre })) {
      return res.status(409).json({ ok: false, mensaje: 'El usuario ya existe.' });
    }

    // Cifra la contrasena antes de guardarla (10 = nivel de complejidad)
    const passwordHash = await bcrypt.hash(password, 10);
    const nuevo = await Usuario.create({ usuario: nombre, passwordHash });

    return res.status(201).json({
      ok: true,
      mensaje: 'Usuario registrado correctamente.',
      usuario: { id: nuevo._id, usuario: nuevo.usuario },
    });
  } catch (err) {
    next(err);
  }
}

/** POST /api/auth/login -> valida credenciales. Body: { usuario, password } */
async function iniciarSesion(req, res, next) {
  try {
    const { usuario, password } = req.body || {};

    if (typeof usuario !== 'string' || typeof password !== 'string' || !usuario || !password) {
      return res.status(400).json({ ok: false, mensaje: 'Debe enviar usuario y password.' });
    }

    const encontrado = await Usuario.findOne({ usuario: usuario.trim().toLowerCase() });
    const correcta = encontrado
      ? await bcrypt.compare(password, encontrado.passwordHash)
      : false;

    // Mismo mensaje si falla el usuario o la contrasena (no revela cual fue)
    if (!correcta) {
      return res.status(401).json({ ok: false, mensaje: 'Error en la autenticación.' });
    }
    return res.status(200).json({ ok: true, mensaje: 'Autenticación satisfactoria.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { registrar, iniciarSesion };
