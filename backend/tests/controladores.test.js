// Pruebas unitarias de los controladores con la base de datos simulada: se
// reemplazan los metodos de los modelos de Mongoose por funciones falsas y se
// invoca cada controlador con una peticion y una respuesta falsas.
const test = require('node:test');
const assert = require('node:assert');
const bcrypt = require('bcryptjs');
const Cliente = require('../src/models/Cliente');
const Pedido = require('../src/models/Pedido');
const Usuario = require('../src/models/Usuario');
const auth = require('../src/controllers/authController');
const clientes = require('../src/controllers/clienteController');
const pedidos = require('../src/controllers/pedidoController');
const validarId = require('../src/middlewares/validarId');

const ID = '64b7f0c2a1b2c3d4e5f60718';
const OTRO = '64b7f0c2a1b2c3d4e5f60000';
let tienePedidos = false;
const usuarios = [];

test.before(() => {
  Cliente.create = async (d) => ({ _id: ID, ...d });
  Cliente.find = () => ({ sort: async () => [{ _id: ID, nombre: 'Ana' }] });
  Cliente.findById = async (id) => (id === ID ? { _id: ID, nombre: 'Ana' } : null);
  Cliente.findByIdAndDelete = async (id) => (id === ID ? { _id: ID } : null);
  Pedido.exists = async () => tienePedidos;
  Pedido.create = async (d) => ({ _id: ID, ...d });
  Usuario.findOne = async ({ usuario }) => usuarios.find((u) => u.usuario === usuario) || null;
  Usuario.create = async (d) => { const u = { _id: ID, ...d }; usuarios.push(u); return u; };
});

/** Ejecuta un controlador y devuelve { codigo, datos } con lo que respondio. */
async function ejecutar(controlador, { body = {}, params = {}, query = {} } = {}) {
  const salida = {};
  const res = {
    status(c) { salida.codigo = c; return this; },
    json(j) { salida.datos = j; return this; },
  };
  await controlador({ body, params, query }, res, (e) => { throw e; });
  return salida;
}

test('auth: registro 201, repetido 409', async () => {
  const dato = { usuario: 'Maria', password: 'secreto1' };
  assert.strictEqual((await ejecutar(auth.registrar, { body: dato })).codigo, 201);
  assert.strictEqual((await ejecutar(auth.registrar, { body: dato })).codigo, 409);
});

test('auth: la contraseña se guarda cifrada, no en texto normal', async () => {
  assert.notStrictEqual(usuarios[0].passwordHash, 'secreto1');
  assert.ok(await bcrypt.compare('secreto1', usuarios[0].passwordHash));
});

test('auth: login correcto 200, contraseña incorrecta 401, sin datos 400', async () => {
  const dato = { usuario: 'Maria', password: 'secreto1' };
  assert.strictEqual((await ejecutar(auth.iniciarSesion, { body: dato })).codigo, 200);
  assert.strictEqual((await ejecutar(auth.iniciarSesion, { body: { ...dato, password: 'otra123' } })).codigo, 401);
  assert.strictEqual((await ejecutar(auth.iniciarSesion, { body: {} })).codigo, 400);
});

test('clientes: registrar 201 y sin nombre 400', async () => {
  const ok = { nombre: 'Ana', apellido: 'Ríos', telefono: '3105551234' };
  assert.strictEqual((await ejecutar(clientes.crear, { body: ok })).codigo, 201);
  assert.strictEqual((await ejecutar(clientes.crear, { body: { ...ok, nombre: '' } })).codigo, 400);
});

test('clientes: listar, buscar por id y no encontrado', async () => {
  const lista = await ejecutar(clientes.listar);
  assert.strictEqual(lista.datos.total, 1);
  assert.strictEqual((await ejecutar(clientes.obtener, { params: { id: ID } })).codigo, 200);
  assert.strictEqual((await ejecutar(clientes.obtener, { params: { id: OTRO } })).codigo, 404);
});

test('middleware validarId: rechaza ids con formato incorrecto', () => {
  let codigo = null; let siguio = false;
  const res = { status(c) { codigo = c; return { json() {} }; } };
  validarId({ params: { id: 'abc' } }, res, () => { siguio = true; });
  assert.strictEqual(codigo, 400);
  assert.strictEqual(siguio, false);
  validarId({ params: { id: ID } }, res, () => { siguio = true; });
  assert.strictEqual(siguio, true);
});

test('pedidos: registrar 201 y cliente inexistente 400', async () => {
  const ok = { cliente: ID, descripcion: 'Blusa', precio: 80000 };
  assert.strictEqual((await ejecutar(pedidos.crear, { body: ok })).codigo, 201);
  assert.strictEqual((await ejecutar(pedidos.crear, { body: { ...ok, cliente: OTRO } })).codigo, 400);
});

test('pedidos: precio inválido 400', async () => {
  const r = await ejecutar(pedidos.crear, { body: { cliente: ID, descripcion: 'Blusa', precio: -5 } });
  assert.strictEqual(r.codigo, 400);
});

test('integridad: no se elimina un cliente con pedidos (409)', async () => {
  tienePedidos = true;
  assert.strictEqual((await ejecutar(clientes.eliminar, { params: { id: ID } })).codigo, 409);
  tienePedidos = false;
  assert.strictEqual((await ejecutar(clientes.eliminar, { params: { id: ID } })).codigo, 200);
});
