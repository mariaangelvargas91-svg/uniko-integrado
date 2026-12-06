// Componente raíz. Aquí vive el ESTADO compartido (sesión, clientes y pedidos) y se
// pasa a los hijos mediante PROPS. Los datos ya no se guardan en localStorage:
// se leen y escriben en la API REST (MongoDB) a través del servicio api.js.
import { useState, useEffect, useCallback } from 'react';
import Encabezado from './components/Encabezado.jsx';
import Menu from './components/Menu.jsx';
import Login from './components/Login.jsx';
import PanelResumen from './components/PanelResumen.jsx';
import ClienteForm from './components/ClienteForm.jsx';
import ClienteLista from './components/ClienteLista.jsx';
import PedidoForm from './components/PedidoForm.jsx';
import PedidoLista from './components/PedidoLista.jsx';
import * as api from './services/api.js';

// La sesión se recuerda solo mientras la pestaña esté abierta.
const leerSesion = () => {
  try { return sessionStorage.getItem('uniko_usuario') || ''; } catch { return ''; }
};
const guardarSesion = (usuario) => {
  try {
    if (usuario) sessionStorage.setItem('uniko_usuario', usuario);
    else sessionStorage.removeItem('uniko_usuario');
  } catch { /* sin almacenamiento disponible: no pasa nada */ }
};

export default function App() {
  const [usuario, setUsuario] = useState(leerSesion);
  const [vista, setVista] = useState('resumen');
  const [clientes, setClientes] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [clienteEditar, setClienteEditar] = useState(null);
  const [pedidoEditar, setPedidoEditar] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const avisar = (texto) => {
    setError('');
    setMensaje(texto);
    setTimeout(() => setMensaje(''), 6000);
  };

  // Carga clientes y pedidos desde la API.
  const cargarDatos = useCallback(async () => {
    setCargando(true);
    try {
      const [listaClientes, listaPedidos] = await Promise.all([api.listarClientes(), api.listarPedidos()]);
      setClientes(listaClientes);
      setPedidos(listaPedidos);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }, []);

  // useEffect: al iniciar sesión se cargan los datos del servidor.
  useEffect(() => {
    if (usuario) cargarDatos();
  }, [usuario, cargarDatos]);

  // Ejecuta una operación contra la API, muestra el resultado y recarga las listas.
  const ejecutar = async (operacion, textoExito) => {
    try {
      await operacion();
      await cargarDatos();
      avisar(textoExito);
      return true;
    } catch (err) {
      setMensaje('');
      setError(err.message);
      return false;
    }
  };

  const entrar = (nombre) => { guardarSesion(nombre); setUsuario(nombre); };
  const salir = () => {
    guardarSesion('');
    setUsuario('');
    setClientes([]);
    setPedidos([]);
    setVista('resumen');
  };

  // ---------- CLIENTES (CRUD) ----------
  const guardarCliente = async (datos) => {
    const editando = clienteEditar;
    const ok = editando
      ? await ejecutar(() => api.actualizarCliente(editando.id, datos), 'Cliente actualizado correctamente.')
      : await ejecutar(() => api.crearCliente(datos), 'Cliente registrado correctamente.');
    if (ok) setClienteEditar(null);
    return ok;
  };

  // HU-12: la API responde 409 si el cliente tiene pedidos; el mensaje se muestra tal cual.
  const eliminarCliente = (cliente) => {
    if (window.confirm(`¿Eliminar a ${cliente.nombre} ${cliente.apellido}?`)) {
      ejecutar(() => api.eliminarCliente(cliente.id), 'Cliente eliminado correctamente.');
    }
  };

  // ---------- PEDIDOS (CRUD) ----------
  const guardarPedido = async (datos) => {
    const editando = pedidoEditar;
    const ok = editando
      ? await ejecutar(() => api.actualizarPedido(editando.id, datos), 'Pedido actualizado correctamente.')
      : await ejecutar(() => api.crearPedido(datos), 'Pedido registrado correctamente.');
    if (ok) setPedidoEditar(null);
    return ok;
  };

  const eliminarPedido = (pedido) => {
    if (window.confirm('¿Eliminar este pedido?')) {
      ejecutar(() => api.eliminarPedido(pedido.id), 'Pedido eliminado correctamente.');
    }
  };

  return (
    <div className="contenedor">
      <Encabezado titulo="Uniko" subtitulo="Blusas a medida · Gestión del taller" />

      {!usuario ? (
        <Login alEntrar={entrar} />
      ) : (
        <>
          <div className="sesion">
            <span>Usuario: <strong>{usuario}</strong></span>
            <button onClick={salir}>Cerrar sesión</button>
          </div>
          <Menu activa={vista} alCambiar={setVista} />

          {cargando && <p className="aviso">Cargando datos...</p>}
          {error && <p className="aviso error-api">{error}</p>}
          {mensaje && <p className="mensaje">{mensaje}</p>}

          {/* Renderizado condicional según la vista activa */}
          {vista === 'resumen' && <PanelResumen clientes={clientes} pedidos={pedidos} />}

          {vista === 'clientes' && (
            <>
              <ClienteForm clienteEditar={clienteEditar} alGuardar={guardarCliente} alCancelar={() => setClienteEditar(null)} />
              <ClienteLista clientes={clientes} alEditar={setClienteEditar} alEliminar={eliminarCliente} />
            </>
          )}

          {vista === 'pedidos' && (
            <>
              <PedidoForm clientes={clientes} pedidoEditar={pedidoEditar} alGuardar={guardarPedido} alCancelar={() => setPedidoEditar(null)} />
              <PedidoLista pedidos={pedidos} clientes={clientes} alEditar={setPedidoEditar} alEliminar={eliminarPedido} />
            </>
          )}
        </>
      )}
    </div>
  );
}
