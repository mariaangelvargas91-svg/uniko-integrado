// Componente funcional simple que recibe PROPS (titulo y subtitulo).
// Las props son de solo lectura: el componente padre las controla.
export default function Encabezado({ titulo, subtitulo }) {
  return (
    <header className="encabezado">
      <h1>{titulo}</h1>
      <p>{subtitulo}</p>
    </header>
  );
}
