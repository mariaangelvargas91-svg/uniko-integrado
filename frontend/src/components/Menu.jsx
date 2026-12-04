// Menú de navegación. Recibe por props la vista activa y una función
// (evento) que avisa al padre cuando la usuaria hace clic en una opción.
const OPCIONES = [
  { id: 'resumen', texto: 'Resumen' },
  { id: 'clientes', texto: 'Clientes' },
  { id: 'pedidos', texto: 'Pedidos' },
];

export default function Menu({ activa, alCambiar }) {
  return (
    <nav className="menu">
      {/* Lista con "key": cada elemento necesita un identificador único */}
      {OPCIONES.map((op) => (
        <button
          key={op.id}
          className={op.id === activa ? 'activo' : ''}
          onClick={() => alCambiar(op.id)}
        >
          {op.texto}
        </button>
      ))}
    </nav>
  );
}
