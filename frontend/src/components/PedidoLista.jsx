// Tabla de pedidos (HU-08). Muestra el nombre del cliente buscándolo por su id.
export default function PedidoLista({ pedidos, clientes, alEditar, alEliminar }) {
  const nombreCliente = (id) => {
    const c = clientes.find((x) => x.id === id);
    return c ? `${c.nombre} ${c.apellido}` : 'Cliente eliminado';
  };

  return (
    <div className="tarjeta">
      <h2>Pedidos ({pedidos.length})</h2>
      <table>
        <thead>
          <tr><th>N.º</th><th>Cliente</th><th>Descripción</th><th>Pedido</th><th>Entrega</th><th>Estado</th><th>Precio</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {pedidos.length === 0 ? (
            <tr><td colSpan="8">No hay pedidos registrados.</td></tr>
          ) : (
            pedidos.map((p) => (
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
