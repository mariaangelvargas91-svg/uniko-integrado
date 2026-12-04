// Pruebas unitarias de los adaptadores y las validaciones del front-end.
import test from 'node:test';
import assert from 'node:assert';
import {
  clienteDesdeApi, clienteParaApi, pedidoDesdeApi, pedidoParaApi,
} from '../src/services/adaptadores.js';
import { validarCliente, validarPedido } from '../src/utils/validaciones.js';

test('clienteDesdeApi aplana las medidas y usa id', () => {
  const c = clienteDesdeApi({
    _id: 'a1', nombre: 'Ana', apellido: 'Ríos', telefono: '3105551234', medidas: { busto: 90 },
  });
  assert.strictEqual(c.id, 'a1');
  assert.strictEqual(c.busto, 90);
  assert.strictEqual(c.cintura, '');
  assert.strictEqual(c.correo, '');
});

test('clienteParaApi agrupa las medidas y omite las vacías', () => {
  const d = clienteParaApi({
    nombre: ' Ana ', apellido: 'Ríos', telefono: '3105551234', correo: '',
    busto: '90', cintura: '', cadera: '', espalda: '', hombro: '', largo: '',
  });
  assert.strictEqual(d.nombre, 'Ana');
  assert.deepStrictEqual(d.medidas, { busto: 90 });
});

test('pedidoDesdeApi lee el cliente poblado y recorta las fechas', () => {
  const p = pedidoDesdeApi({
    _id: 'p1', cliente: { _id: 'c1', nombre: 'Ana' }, descripcion: 'Blusa',
    fechaPedido: '2026-12-01T00:00:00.000Z', fechaEntrega: null, estado: 'PENDIENTE', precio: 80000,
  });
  assert.strictEqual(p.idCliente, 'c1');
  assert.strictEqual(p.fechaPedido, '2026-12-01');
  assert.strictEqual(p.fechaEntrega, '');
});

test('pedidoParaApi convierte el precio a número', () => {
  const d = pedidoParaApi({
    idCliente: 'c1', descripcion: ' Blusa ', fechaPedido: '2026-12-01', fechaEntrega: '', estado: 'PENDIENTE', precio: '80000',
  });
  assert.strictEqual(d.cliente, 'c1');
  assert.strictEqual(d.precio, 80000);
  assert.strictEqual(d.fechaEntrega, null);
});

test('validarCliente: campos obligatorios y teléfono', () => {
  const base = {
    nombre: 'Ana', apellido: 'Ríos', telefono: '3105551234', correo: '',
    busto: '', cintura: '', cadera: '', espalda: '', hombro: '', largo: '',
  };
  assert.deepStrictEqual(validarCliente(base), {});
  assert.ok(validarCliente({ ...base, nombre: '' }).nombre);
  assert.ok(validarCliente({ ...base, telefono: '12' }).telefono);
  assert.ok(validarCliente({ ...base, busto: '300' }).busto);
});

test('validarPedido: precio y fecha futura', () => {
  const base = { idCliente: 'c1', descripcion: 'Blusa', fechaPedido: '2026-01-01', fechaEntrega: '', precio: '85000' };
  assert.deepStrictEqual(validarPedido(base), {});
  assert.ok(validarPedido({ ...base, precio: '0' }).precio);
  assert.ok(validarPedido({ ...base, fechaPedido: '2999-01-01' }).fechaPedido);
  assert.ok(validarPedido({ ...base, idCliente: '' }).idCliente);
});
