// Controlador de clientes: CRUD completo y busqueda por nombre o apellido.
const Cliente = require('../models/Cliente');
const Pedido = require('../models/Pedido');
const { validarCliente, MEDIDAS, escaparRegex } = require('../utils/validaciones');

/** Arma el objeto a guardar a partir del body (limpia espacios y convierte medidas). */
function armarCliente(body) {
  const datos = {
    nombre: body.nombre.trim(),
    apellido: body.apellido.trim(),
    telefono: body.telefono.trim(),
    correo: typeof body.correo === 'string' ? body.correo.trim() : '',
    medidas: {},
  };
  const medidas = body.medidas || {};
  for (const m of MEDIDAS) {
    if (medidas[m] !== undefined && medidas[m] !== null && medidas[m] !== '') {
      datos.medidas[m] = Number(medidas[m]);
    }
  }
  return datos;
}

/** POST /api/clientes -> registra un cliente. */
async function crear(req, res, next) {
  try {
    const error = validarCliente(req.body);
    if (error) {
      return res.status(400).json({ ok: false, mensaje: error });
    }
    const cliente = await Cliente.create(armarCliente(req.body));
    res.status(201).json({ ok: true, mensaje: 'Cliente registrado correctamente.', cliente });
  } catch (err) {
    next(err);
  }
}

/** GET /api/clientes?buscar=texto -> lista clientes; opcionalmente filtra por nombre o apellido. */
async function listar(req, res, next) {
  try {
    const filtro = {};
    if (typeof req.query.buscar === 'string' && req.query.buscar.trim()) {
      const texto = new RegExp(escaparRegex(req.query.buscar.trim()), 'i');
      filtro.$or = [{ nombre: texto }, { apellido: texto }];
    }
    const clientes = await Cliente.find(filtro).sort({ apellido: 1, nombre: 1 });
    res.status(200).json({ ok: true, total: clientes.length, clientes });
  } catch (err) {
    next(err);
  }
}

/** GET /api/clientes/:id -> busca un cliente por identificador. */
async function obtener(req, res, next) {
  try {
    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) {
      return res.status(404).json({ ok: false, mensaje: 'Cliente no encontrado.' });
    }
    res.status(200).json({ ok: true, cliente });
  } catch (err) {
    next(err);
  }
}

/** PUT /api/clientes/:id -> actualiza todos los datos del cliente. */
async function actualizar(req, res, next) {
  try {
    const error = validarCliente(req.body);
    if (error) {
      return res.status(400).json({ ok: false, mensaje: error });
    }
    const cliente = await Cliente.findByIdAndUpdate(req.params.id, armarCliente(req.body), {
      new: true,
      runValidators: true,
    });
    if (!cliente) {
      return res.status(404).json({ ok: false, mensaje: 'Cliente no encontrado.' });
    }
    res.status(200).json({ ok: true, mensaje: 'Cliente actualizado correctamente.', cliente });
  } catch (err) {
    next(err);
  }
}

/** DELETE /api/clientes/:id -> elimina un cliente (no si tiene pedidos). */
async function eliminar(req, res, next) {
  try {
    // Integridad: un cliente con pedidos no se puede eliminar
    if (await Pedido.exists({ cliente: req.params.id })) {
      return res.status(409).json({
        ok: false,
        mensaje: 'No se puede eliminar: el cliente tiene pedidos registrados.',
      });
    }
    const eliminado = await Cliente.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ ok: false, mensaje: 'Cliente no encontrado.' });
    }
    res.status(200).json({ ok: true, mensaje: 'Cliente eliminado correctamente.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { crear, listar, obtener, actualizar, eliminar };
