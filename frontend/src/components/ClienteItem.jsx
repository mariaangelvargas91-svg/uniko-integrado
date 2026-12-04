// Fila de la tabla de clientes. Recibe el cliente y funciones por props.
export default function ClienteItem({ cliente, alEditar, alEliminar }) {
  return (
    <tr>
      <td>{cliente.id}</td>
      <td>{cliente.nombre} {cliente.apellido}</td>
      <td>{cliente.telefono}</td>
      <td>{cliente.correo || '—'}</td>
      <td>
        <button onClick={() => alEditar(cliente)}>Editar</button>
        <button className="peligro" onClick={() => alEliminar(cliente)}>Eliminar</button>
      </td>
    </tr>
  );
}
