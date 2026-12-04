// Validaciones del lado del cliente. Replican las reglas del servidor (Java)
// para que el usuario reciba el mensaje antes de enviar el formulario.

/** Valida los datos de un cliente. Retorna un objeto { campo: mensaje }. */
export function validarCliente(c) {
  const errores = {};
  if (!c.nombre.trim()) errores.nombre = 'El nombre es obligatorio.';
  if (!c.apellido.trim()) errores.apellido = 'El apellido es obligatorio.';
  if (!/^\d{7,15}$/.test(c.telefono.trim())) {
    errores.telefono = 'El teléfono debe tener entre 7 y 15 dígitos.';
  }
  if (c.correo.trim() && !c.correo.includes('@')) {
    errores.correo = 'El correo debe contener @.';
  }
  ['busto', 'cintura', 'cadera', 'espalda', 'hombro', 'largo'].forEach((m) => {
    if (c[m] !== '') {
      const n = Number(c[m]);
      if (Number.isNaN(n) || n < 1 || n > 200) {
        errores[m] = 'Debe estar entre 1 y 200 cm.';
      }
    }
  });
  return errores;
}

/** Valida los datos de un pedido. Retorna un objeto { campo: mensaje }. */
export function validarPedido(p) {
  const errores = {};
  const hoy = new Date().toISOString().slice(0, 10);

  if (!p.idCliente) errores.idCliente = 'Debe seleccionar un cliente.';
  if (!p.descripcion.trim()) errores.descripcion = 'La descripción es obligatoria.';
  else if (p.descripcion.length > 255) errores.descripcion = 'Máximo 255 caracteres.';

  if (!p.fechaPedido) errores.fechaPedido = 'La fecha del pedido es obligatoria.';
  else if (p.fechaPedido > hoy) errores.fechaPedido = 'La fecha no puede ser futura.';

  if (p.fechaEntrega && p.fechaPedido && p.fechaEntrega < p.fechaPedido) {
    errores.fechaEntrega = 'La entrega no puede ser anterior al pedido.';
  }

  const precio = Number(p.precio);
  if (p.precio === '' || Number.isNaN(precio) || precio <= 0 || precio > 100000000) {
    errores.precio = 'El precio debe ser mayor que 0 y no superar 100.000.000.';
  }
  return errores;
}
