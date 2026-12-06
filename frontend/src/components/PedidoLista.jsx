import { useState } from 'react';

// Tabla de pedidos (HU-08) con filtro por estado.
export default function PedidoLista({ pedidos, clientes, alEditar, alEliminar }) {
  const [filtro, setFiltro] = useState('TODOS');

  const nombreCliente = (id) => {
    const c = clientes.find((x) => x.id === id);
    return c ? `${c.nombre} ${c.apellido}` : 'Cliente eliminado';
  };

  const visibles = filtro === 'TODOS' ? pedidos : pedidos.filter((p) => p.estado === filtro);

  return (
    <div className="tarjeta">
      <h2>Pedidos ({visibles.length})</h2>
      <label htmlFor="filtroEstado">Filtrar por estado</label>
      <select id="filtroEstado" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
        <option value="TODOS">Todos</option>
        <option value="PENDIENTE">PENDIENTE</option>
        <option value="EN_PROCESO">EN_PROCESO</option>
        <option value="ENTREGADO">ENTREGADO</option>
      </select>
      <table>
        <thead>
          <tr><th>N.º</th><th>Cliente</th><th>Descripción</th><th>Pedido</th><th>Entrega</th><th>Estado</th><th>Precio</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {visibles.length === 0 ? (
            <tr><td colSpan="8">No hay pedidos registrados.</td></tr>
          ) : (
            visibles.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{nombreCliente(p.idCliente)}</td>
                <td>{p.descripcion}</td>
                <td>{p.fechaPedido}</td>
                <td>{p.fechaEntrega || '—'}</td>
                <td><span className={`estado ${p.estado}`}>{p.estado}</span></td>
                <td>${p.precio.toLocaleString('es-CO')}</td>
                <td>
                  <button onClick={() => alEditar(p)}>Editar</button>
                  <button className="peligro" onClick={() => alEliminar(p)}>Eliminar</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}