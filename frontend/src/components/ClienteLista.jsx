// Lista de clientes con búsqueda (HU-02, HU-03).
// "busqueda" es un estado local; la lista se filtra en cada render.
import { useState } from 'react';
import ClienteItem from './ClienteItem.jsx';

export default function ClienteLista({ clientes, alEditar, alEliminar }) {
  const [busqueda, setBusqueda] = useState('');

  const filtrados = clientes.filter((c) =>
    `${c.nombre} ${c.apellido}`.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="tarjeta">
      <h2>Clientes ({filtrados.length})</h2>
      <input
        type="search"
        placeholder="Buscar por nombre o apellido..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <table>
        <thead>
          <tr><th>N.º</th><th>Nombre</th><th>Teléfono</th><th>Correo</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {filtrados.length === 0 ? (
            <tr><td colSpan="5">No hay clientes para mostrar.</td></tr>
          ) : (
            filtrados.map((c) => (
              // key: identificador único para que React actualice la lista eficientemente
              <ClienteItem key={c.id} cliente={c} alEditar={alEditar} alEliminar={alEliminar} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
