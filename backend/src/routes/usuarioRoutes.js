// Rutas del modulo usuario: /api/usuarios/...
const express = require('express');
const controlador = require('../controllers/usuarioController');
const validarId = require('../middlewares/validarId');

const router = express.Router();

router.get('/', controlador.listar); // consultar todos
router.get('/:id', validarId, controlador.obtener); // buscar por id
router.put('/:id', validarId, controlador.actualizar); // actualizar contrasena
router.delete('/:id', validarId, controlador.eliminar); // eliminar

module.exports = router;
