// Formulario CONTROLADO para registrar o editar un cliente (HU-01, HU-04, HU-06).
// Cada input toma su valor del estado de React (useState) y lo actualiza con onChange.
import { useState, useEffect } from 'react';
import CampoTexto from './CampoTexto.jsx';
import { validarCliente } from '../utils/validaciones.js';

const VACIO = {
  nombre: '', apellido: '', telefono: '', correo: '',
  busto: '', cintura: '', cadera: '', espalda: '', hombro: '', largo: '',
};

export default function ClienteForm({ clienteEditar, alGuardar, alCancelar }) {
  const [datos, setDatos] = useState(VACIO);      // valores del formulario
  const [errores, setErrores] = useState({});     // mensajes de validación

  // useEffect: si llega un cliente para editar, se cargan sus datos en el formulario.
  useEffect(() => {
    setDatos(clienteEditar ?? VACIO);
    setErrores({});
  }, [clienteEditar]);

  // Evento onChange: actualiza solo el campo modificado (name del input).
  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setDatos((anterior) => ({ ...anterior, [name]: value }));
  };

  // Evento onSubmit: evita recargar la página, valida y guarda.
  const manejarEnvio = async (e) => {
    e.preventDefault();
    const nuevosErrores = validarCliente(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length === 0) {
      // Solo se limpia el formulario si la API aceptó los datos.
      const guardado = await alGuardar(datos);
      if (guardado && !clienteEditar) setDatos(VACIO);
    }
  };

  return (
    <form className="tarjeta" onSubmit={manejarEnvio} noValidate>
      <h2>{clienteEditar ? 'Editar cliente' : 'Nuevo cliente'}</h2>

      <div className="rejilla">
        <CampoTexto etiqueta="Nombre *" nombre="nombre" valor={datos.nombre} alCambiar={manejarCambio} error={errores.nombre} />
        <CampoTexto etiqueta="Apellido *" nombre="apellido" valor={datos.apellido} alCambiar={manejarCambio} error={errores.apellido} />
        <CampoTexto etiqueta="Teléfono *" nombre="telefono" valor={datos.telefono} alCambiar={manejarCambio} error={errores.telefono} />
        <CampoTexto etiqueta="Correo" nombre="correo" valor={datos.correo} alCambiar={manejarCambio} error={errores.correo} />
      </div>

      <h3>Medidas (cm)</h3>
      <div className="rejilla">
        {['busto', 'cintura', 'cadera', 'espalda', 'hombro', 'largo'].map((m) => (
          <CampoTexto
            key={m}
            etiqueta={m.charAt(0).toUpperCase() + m.slice(1)}
            nombre={m}
            tipo="number"
            valor={datos[m]}
            alCambiar={manejarCambio}
            error={errores[m]}
          />
        ))}
      </div>

      <div className="acciones">
        <button type="submit" className="primario">Guardar</button>
        {clienteEditar && (
          <button type="button" onClick={alCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  );
}
