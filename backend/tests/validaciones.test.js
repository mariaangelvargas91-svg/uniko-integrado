// Pruebas unitarias del modulo de validaciones (no necesitan base de datos).
const test = require('node:test');
const assert = require('node:assert');
const {
  validarCredenciales, validarCliente, validarPedido, esFecha, hoy, escaparRegex,
} = require('../src/utils/validaciones');

const clienteOk = { nombre: 'Ana', apellido: 'Ríos', telefono: '3105551234', correo: 'ana@correo.com' };
const pedidoOk = { cliente: 'abc', descripcion: 'Blusa de lino', precio: 85000 };

test('credenciales: aceptan usuario y contraseña validos', () => {
  assert.strictEqual(validarCredenciales('maria_01', 'secreto1'), null);
});
test('credenciales: rechazan usuario corto o con simbolos', () => {
  assert.ok(validarCredenciales('ab', 'secreto1'));
  assert.ok(validarCredenciales('ma ria', 'secreto1'));
});
test('credenciales: rechazan contraseña de menos de 6 caracteres', () => {
  assert.ok(validarCredenciales('maria', '123'));
});
test('credenciales: rechazan tipos que no son texto', () => {
  assert.ok(validarCredenciales(undefined, 123456));
});

test('cliente: acepta datos correctos', () => {
  assert.strictEqual(validarCliente(clienteOk), null);
});
test('cliente: nombre obligatorio', () => {
  assert.match(validarCliente({ ...clienteOk, nombre: '  ' }), /nombre/i);
});
test('cliente: telefono de 7 a 15 digitos', () => {
  assert.ok(validarCliente({ ...clienteOk, telefono: '123' }));
  assert.ok(validarCliente({ ...clienteOk, telefono: '31055a1234' }));
});
test('cliente: correo debe contener @', () => {
  assert.match(validarCliente({ ...clienteOk, correo: 'sinarroba' }), /@/);
});
test('cliente: medidas entre 1 y 200', () => {
  assert.ok(validarCliente({ ...clienteOk, medidas: { busto: 250 } }));
  assert.strictEqual(validarCliente({ ...clienteOk, medidas: { busto: 90 } }), null);
});
test('cliente: sin cuerpo retorna error', () => {
  assert.ok(validarCliente(undefined));
});

test('pedido: acepta datos correctos', () => {
  assert.strictEqual(validarPedido(pedidoOk), null);
});
test('pedido: precio debe ser mayor que 0', () => {
  assert.ok(validarPedido({ ...pedidoOk, precio: 0 }));
  assert.ok(validarPedido({ ...pedidoOk, precio: 'abc' }));
});
test('pedido: no acepta fecha futura', () => {
  assert.match(validarPedido({ ...pedidoOk, fechaPedido: '2999-01-01' }), /futura/);
});
test('pedido: entrega no puede ser anterior al pedido', () => {
  assert.ok(validarPedido({ ...pedidoOk, fechaPedido: '2026-01-10', fechaEntrega: '2026-01-05' }));
});
test('pedido: estado debe ser valido', () => {
  assert.ok(validarPedido({ ...pedidoOk, estado: 'ROTO' }));
  assert.strictEqual(validarPedido({ ...pedidoOk, estado: 'ENTREGADO' }), null);
});

test('esFecha / hoy / escaparRegex', () => {
  assert.strictEqual(esFecha('2026-02-30'), false);
  assert.strictEqual(esFecha('2026-02-28'), true);
  assert.match(hoy(), /^\d{4}-\d{2}-\d{2}$/);
  assert.strictEqual(escaparRegex('a.b*'), 'a\\.b\\*');
});
