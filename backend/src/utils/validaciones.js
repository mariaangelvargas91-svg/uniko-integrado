// Reglas de validacion de la API. Cada funcion retorna un mensaje de error
// (texto) o null cuando los datos son correctos. Son las mismas reglas que
// usa el sistema web de Uniko (evidencia AA3-EV02).

const ESTADOS = ['PENDIENTE', 'EN_PROCESO', 'ENTREGADO'];
const MEDIDAS = ['busto', 'cintura', 'cadera', 'espalda', 'hombro', 'largo'];
const PRECIO_MAXIMO = 100000000;

/** Fecha de hoy en formato AAAA-MM-DD (hora local). */
function hoy() {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}

/** Indica si el texto es una fecha real con formato AAAA-MM-DD. */
function esFecha(texto) {
  if (typeof texto !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return false;
  }
  const fecha = new Date(texto);
  return !Number.isNaN(fecha.getTime()) && fecha.toISOString().slice(0, 10) === texto;
}

/** Escapa caracteres especiales para usar un texto dentro de una expresion regular. */
function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Valida usuario y contrasena (registro e inicio de sesion). */
function validarCredenciales(usuario, password) {
  if (typeof usuario !== 'string' || typeof password !== 'string') {
    return 'Debe enviar usuario y password.';
  }
  if (!/^[a-zA-Z0-9_]{3,30}$/.test(usuario.trim())) {
    return 'El usuario debe tener entre 3 y 30 caracteres (letras, numeros o guion bajo).';
  }
  if (password.length < 6 || password.length > 72) {
    return 'La contraseña debe tener entre 6 y 72 caracteres.';
  }
  return null;
}

/** Valida los datos de un cliente. */
function validarCliente(c) {
  if (!c || typeof c !== 'object') return 'Debe enviar los datos del cliente.';
  const texto = (v) => (typeof v === 'string' ? v.trim() : '');

  if (!texto(c.nombre)) return 'El nombre es obligatorio.';
  if (!texto(c.apellido)) return 'El apellido es obligatorio.';
  if (!/^\d{7,15}$/.test(texto(c.telefono))) {
    return 'El teléfono debe tener entre 7 y 15 dígitos.';
  }
  if (texto(c.correo) && !texto(c.correo).includes('@')) {
    return 'El correo debe contener @.';
  }
  const medidas = c.medidas || {};
  for (const m of MEDIDAS) {
    if (medidas[m] !== undefined && medidas[m] !== null && medidas[m] !== '') {
      const n = Number(medidas[m]);
      if (Number.isNaN(n) || n < 1 || n > 200) {
        return `La medida ${m} debe estar entre 1 y 200 cm.`;
      }
    }
  }
  return null;
}

/** Valida los datos de un pedido (la existencia del cliente se verifica en el controlador). */
function validarPedido(p) {
  if (!p || typeof p !== 'object') return 'Debe enviar los datos del pedido.';

  if (typeof p.cliente !== 'string' || !p.cliente) return 'Debe indicar el cliente.';
  if (typeof p.descripcion !== 'string' || !p.descripcion.trim()) {
    return 'La descripción es obligatoria.';
  }
  if (p.descripcion.trim().length > 255) return 'La descripción no puede superar 255 caracteres.';

  const fechaPedido = p.fechaPedido === undefined ? hoy() : p.fechaPedido;
  if (!esFecha(fechaPedido)) return 'La fecha del pedido debe tener formato AAAA-MM-DD.';
  if (fechaPedido > hoy()) return 'La fecha del pedido no puede ser futura.';

  if (p.fechaEntrega !== undefined && p.fechaEntrega !== null && p.fechaEntrega !== '') {
    if (!esFecha(p.fechaEntrega)) return 'La fecha de entrega debe tener formato AAAA-MM-DD.';
    if (p.fechaEntrega < fechaPedido) {
      return 'La fecha de entrega no puede ser anterior a la fecha del pedido.';
    }
  }

  if (p.estado !== undefined && !ESTADOS.includes(p.estado)) {
    return 'El estado debe ser PENDIENTE, EN_PROCESO o ENTREGADO.';
  }

  const precio = Number(p.precio);
  if (p.precio === undefined || p.precio === '' || Number.isNaN(precio)
      || precio <= 0 || precio > PRECIO_MAXIMO) {
    return 'El precio debe ser un número mayor que 0 y no superar 100.000.000.';
  }
  return null;
}

module.exports = {
  ESTADOS, MEDIDAS, hoy, esFecha, escaparRegex,
  validarCredenciales, validarCliente, validarPedido,
};
