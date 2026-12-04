// Campo de formulario reutilizable (componente CONTROLADO):
// su valor viene de props y cada cambio se notifica al padre con onChange.
export default function CampoTexto({ etiqueta, nombre, valor, alCambiar, error, tipo = 'text', ...resto }) {
  return (
    <div className="campo">
      <label htmlFor={nombre}>{etiqueta}</label>
      <input id={nombre} name={nombre} type={tipo} value={valor} onChange={alCambiar} {...resto} />
      {error && <span className="error">{error}</span>}
    </div>
  );
}
