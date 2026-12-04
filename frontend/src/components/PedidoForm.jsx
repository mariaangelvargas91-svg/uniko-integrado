// Formulario controlado para registrar o editar un pedido (HU-07, HU-09, HU-11).
import { useState, useEffect } from 'react';
import CampoTexto from './CampoTexto.jsx';
import { validarPedido } from '../utils/validaciones.js';

const ESTADOS = ['PENDIENTE', 'EN_PROCESO', 'ENTREGADO'];

const nuevoPedido = () => ({
  idCliente: '', descripcion: '',
  fechaPedido: new Date().toISOString().slice(0, 10),
  fechaEntrega: '', estado: 'PENDIENTE', precio: '',
});

export default function PedidoForm({ clientes, pedidoEditar, alGuardar, alCancelar }) {
  const [datos, setDatos] = useState(nuevoPedido);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    setDatos(pedidoEditar ?? nuevoPedido());
    setErrores({});
  }, [pedidoEditar]);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setDatos((anterior) => ({ ...anterior, [name]: value }));
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    const nuevosErrores = validarPedido(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length === 0) {
      const guardado = await alGuardar({ ...datos, precio: Number(datos.precio) });
      if (guardado && !pedidoEditar) setDatos(nuevoPedido());
    }
  };

  return (
    <form className="tarjeta" onSubmit={manejarEnvio} noValidate>
      <h2>{pedidoEditar ? 'Editar pedido' : 'Nuevo pedido'}</h2>

      {clientes.length === 0 && (
        <p className="aviso">Primero debe registrar al menos un cliente.</p>
      )}

      <div className="campo">
        <label htmlFor="idCliente">Cliente *</label>
        {/* <select> controlado */}
        <select id="idCliente" name="idCliente" value={datos.idCliente} onChange={manejarCambio}>
          <option value="">-- Seleccione --</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre} {c.apellido}</option>
          ))}
        </select>
        {errores.idCliente && <span className="error">{errores.idCliente}</span>}
      </div>

      <div className="campo">
        <label htmlFor="descripcion">Descripción *</label>
        <textarea id="descripcion" name="descripcion" rows="3" value={datos.descripcion} onChange={manejarCambio} />
        {errores.descripcion && <span className="error">{errores.descripcion}</span>}
      </div>

      <div className="rejilla">
        <CampoTexto etiqueta="Fecha del pedido *" nombre="fechaPedido" tipo="date" valor={datos.fechaPedido} alCambiar={manejarCambio} error={errores.fechaPedido} />
        <CampoTexto etiqueta="Fecha de entrega" nombre="fechaEntrega" tipo="date" valor={datos.fechaEntrega} alCambiar={manejarCambio} error={errores.fechaEntrega} />
        <div className="campo">
          <label htmlFor="estado">Estado</label>
          <select id="estado" name="estado" value={datos.estado} onChange={manejarCambio}>
            {ESTADOS.map((e) => <option key={e} value={e}>{e}</option>)}
          </select>
        </div>
        <CampoTexto etiqueta="Precio (COP) *" nombre="precio" tipo="number" valor={datos.precio} alCambiar={manejarCambio} error={errores.precio} />
      </div>

      <div className="acciones">
        <button type="submit" className="primario">Guardar</button>
        {pedidoEditar && <button type="button" onClick={alCancelar}>Cancelar</button>}
      </div>
    </form>
  );
}
