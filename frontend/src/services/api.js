// Servicio de acceso a la API REST de Uniko (capa de comunicación del front-end).
// Todos los componentes usan estas funciones; ninguno llama a fetch directamente.
import {
  clienteDesdeApi, clienteParaApi, pedidoDesdeApi, pedidoParaApi,
} from './adaptadores.js';

// Dirección del back-end. Se define en la variable de entorno VITE_API_URL.
const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

/** Error con el mensaje que devuelve la API y su código HTTP. */
export class ErrorApi extends Error {
  constructor(mensaje, estado) {
    super(mensaje);
    this.estado = estado;
  }
}

/** Envía una petición JSON y devuelve el cuerpo de la respuesta. */
async function pedir(ruta, metodo = 'GET', cuerpo) {
  let respuesta;
  try {
    respuesta = await fetch(BASE + ruta, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
    });
  } catch {
    throw new ErrorApi('No se pudo conectar con el servidor. Intente de nuevo en unos segundos.', 0);
  }
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new ErrorApi(datos.mensaje || 'Ocurrió un error inesperado.', respuesta.status);
  }
  return datos;
}

// ---------- Autenticación ----------
export const iniciarSesion = (usuario, password) => pedir('/api/auth/login', 'POST', { usuario, password });
export const registrarUsuario = (usuario, password) => pedir('/api/auth/registro', 'POST', { usuario, password });

// ---------- Clientes ----------
export const listarClientes = async () => (await pedir('/api/clientes')).clientes.map(clienteDesdeApi);
export const crearCliente = (d) => pedir('/api/clientes', 'POST', clienteParaApi(d));
export const actualizarCliente = (id, d) => pedir(`/api/clientes/${id}`, 'PUT', clienteParaApi(d));
export const eliminarCliente = (id) => pedir(`/api/clientes/${id}`, 'DELETE');

// ---------- Pedidos ----------
export const listarPedidos = async () => (await pedir('/api/pedidos')).pedidos.map(pedidoDesdeApi);
export const crearPedido = (d) => pedir('/api/pedidos', 'POST', pedidoParaApi(d));
export const actualizarPedido = (id, d) => pedir(`/api/pedidos/${id}`, 'PUT', pedidoParaApi(d));
export const eliminarPedido = (id) => pedir(`/api/pedidos/${id}`, 'DELETE');
