// Controlador de pedidos: CRUD completo y filtros por estado y por cliente.
const mongoose = require('mongoose');
const Pedido = require('../models/Pedido');
const Cliente = require('../models/Cliente');
const { validarPedido, ESTADOS, hoy } = require('../utils/validaciones');

/** Arma el objeto a guardar a partir del body. */
function armarPedido(body) {
  return {
    cliente: body.cliente,
    descripcion: body.descripcion.trim(),
    fechaPedido: new Date(body.fechaPedido === undefined ? hoy() : body.fechaPedido),
    fechaEntrega: body.fechaEntrega ? new Date(body.fechaEntrega) : null,
    estado: body.estado === undefined ? 'PENDIENTE' : body.estado,
    precio: Number(body.precio),
  };
}

/** Valida el body y comprueba que el cliente exista. Retorna { codigo, mensaje } o null. */
async function revisar(body) {
  const error = validarPedido(body);
  if (error) {
    return { codigo: 400, mensaje: error };
  }
  if (!mongoose.isValidObjectId(body.cliente) || !(await Cliente.findById(body.cliente))) {
    return { codigo: 400, mensaje: 'Debe seleccionar un cliente válido.' };
  }
  return null;
}

/** POST /api/pedidos -> registra un pedido. */
async function crear(req, res, next) {
  try {
    const problema = await revisar(req.body);
    if (problema) {
      return res.status(problema.codigo).json({ ok: false, mensaje: problema.mensaje });
    }
    const pedido = await Pedido.create(armarPedido(req.body));
    res.status(201).json({ ok: true, mensaje: 'Pedido registrado correctamente.', pedido });
  } catch (err) {
    next(err);
  }
}

/** GET /api/pedidos?estado=...&cliente=... -> lista pedidos con filtros opcionales. */
async function listar(req, res, next) {
  try {
    const filtro = {};
    if (req.query.estado !== undefined) {
      if (!ESTADOS.includes(req.query.estado)) {
        return res.status(400).json({ ok: false, mensaje: 'El estado debe ser PENDIENTE, EN_PROCESO o ENTREGADO.' });
      }
      filtro.estado = req.query.estado;
    }
    if (req.query.cliente !== undefined) {
      if (!mongoose.isValidObjectId(req.query.cliente)) {
        return res.status(400).json({ ok: false, mensaje: 'El id del cliente no es válido.' });
      }
      filtro.cliente = req.query.cliente;
    }
    const pedidos = await Pedido.find(filtro)
      .populate('cliente', 'nombre apellido telefono')
      .sort({ fechaPedido: -1 });
    res.status(200).json({ ok: true, total: pedidos.length, pedidos });
  } catch (err) {
    next(err);
  }
}

/** GET /api/pedidos/:id -> busca un pedido por identificador. */
async function obtener(req, res, next) {
  try {
    const pedido = await Pedido.findById(req.params.id).populate('cliente', 'nombre apellido telefono');
    if (!pedido) {
      return res.status(404).json({ ok: false, mensaje: 'Pedido no encontrado.' });
    }
    res.status(200).json({ ok: true, pedido });
  } catch (err) {
    next(err);
  }
}

/** PUT /api/pedidos/:id -> actualiza un pedido. */
async function actualizar(req, res, next) {
  try {
    const problema = await revisar(req.body);
    if (problema) {
      return res.status(problema.codigo).json({ ok: false, mensaje: problema.mensaje });
    }
    const pedido = await Pedido.findByIdAndUpdate(req.params.id, armarPedido(req.body), {
      new: true,
      runValidators: true,
    });
    if (!pedido) {
      return res.status(404).json({ ok: false, mensaje: 'Pedido no encontrado.' });
    }
    res.status(200).json({ ok: true, mensaje: 'Pedido actualizado correctamente.', pedido });
  } catch (err) {
    next(err);
  }
}

/** DELETE /api/pedidos/:id -> elimina un pedido. */
async function eliminar(req, res, next) {
  try {
    const eliminado = await Pedido.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ ok: false, mensaje: 'Pedido no encontrado.' });
    }
    res.status(200).json({ ok: true, mensaje: 'Pedido eliminado correctamente.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { crear, listar, obtener, actualizar, eliminar };
