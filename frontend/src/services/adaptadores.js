// Adaptadores: convierten los datos entre el formato de la API (MongoDB) y el
// formato que usan los formularios y tablas de React. Son funciones puras,
// por eso se pueden probar sin navegador ni servidor.

const MEDIDAS = ['busto', 'cintura', 'cadera', 'espalda', 'hombro', 'largo'];

/** API -> pantalla: aplana las medidas y usa "id" en lugar de "_id". */
export function clienteDesdeApi(c) {
  const cliente = {
    id: c._id,
    nombre: c.nombre,
    apellido: c.apellido,
    telefono: c.telefono,
    correo: c.correo || '',
  };
  MEDIDAS.forEach((m) => {
    cliente[m] = c.medidas && c.medidas[m] !== undefined ? c.medidas[m] : '';
  });
  return cliente;
}

/** Pantalla -> API: agrupa las medidas en un objeto y omite las vacías. */
export function clienteParaApi(d) {
  const medidas = {};
  MEDIDAS.forEach((m) => {
    if (d[m] !== '' && d[m] !== undefined && d[m] !== null) medidas[m] = Number(d[m]);
  });
  return {
    nombre: d.nombre.trim(),
    apellido: d.apellido.trim(),
    telefono: d.telefono.trim(),
    correo: (d.correo || '').trim(),
    medidas,
  };
}

/** API -> pantalla: el cliente llega "poblado" (objeto) o como simple id. */
export function pedidoDesdeApi(p) {
  const idCliente = p.cliente && typeof p.cliente === 'object' ? p.cliente._id : p.cliente;
  return {
    id: p._id,
    idCliente,
    descripcion: p.descripcion,
    fechaPedido: p.fechaPedido ? p.fechaPedido.slice(0, 10) : '',
    fechaEntrega: p.fechaEntrega ? p.fechaEntrega.slice(0, 10) : '',
    estado: p.estado,
    precio: p.precio,
  };
}

/** Pantalla -> API. */
export function pedidoParaApi(d) {
  return {
    cliente: d.idCliente,
    descripcion: d.descripcion.trim(),
    fechaPedido: d.fechaPedido,
    fechaEntrega: d.fechaEntrega || null,
    estado: d.estado,
    precio: Number(d.precio),
  };
}
