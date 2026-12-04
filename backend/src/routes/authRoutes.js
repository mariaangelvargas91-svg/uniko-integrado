// Rutas de autenticacion: /api/auth/...
const express = require('express');
const { registrar, iniciarSesion } = require('../controllers/authController');

const router = express.Router();

router.post('/registro', registrar); // crear usuario
router.post('/login', iniciarSesion); // iniciar sesion

module.exports = router;
