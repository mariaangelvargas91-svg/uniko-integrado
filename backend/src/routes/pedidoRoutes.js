// Rutas del modulo pedido: /api/pedidos/...
const express = require('express');
const controlador = require('../controllers/pedidoController');
const validarId = require('../middlewares/validarId');

const router = express.Router();

router.post('/', controlador.crear); // registrar
router.get('/', controlador.listar); // consultar (con filtros opcionales)
router.get('/:id', validarId, controlador.obtener); // buscar por id
router.put('/:id', validarId, controlador.actualizar); // actualizar
router.delete('/:id', validarId, controlador.eliminar); // eliminar

module.exports = router;
