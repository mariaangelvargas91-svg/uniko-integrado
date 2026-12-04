// COMPONENTE DE CLASE: muestra el resumen del taller y un reloj.
// Se usa una clase para demostrar el CICLO DE VIDA de un componente:
//   constructor -> render -> componentDidMount -> (componentDidUpdate) -> componentWillUnmount
import React from 'react';

export default class PanelResumen extends React.Component {
  constructor(props) {
    super(props);
    // En componentes de clase el estado es un objeto this.state
    this.state = { ahora: new Date() };
    this.temporizador = null;
  }

  // Montaje: el componente ya está en pantalla -> se inicia el reloj.
  componentDidMount() {
    this.temporizador = setInterval(() => this.setState({ ahora: new Date() }), 1000);
    console.log('PanelResumen: montado');
  }

  // Actualización: se ejecuta cuando cambian las props o el estado.
  componentDidUpdate(propsAnteriores) {
    if (propsAnteriores.pedidos.length !== this.props.pedidos.length) {
      console.log('PanelResumen: cambió la cantidad de pedidos');
    }
  }

  // Desmontaje: se limpia el temporizador para evitar fugas de memoria.
  componentWillUnmount() {
    clearInterval(this.temporizador);
    console.log('PanelResumen: desmontado');
  }

  render() {
    const { clientes, pedidos } = this.props;
    const contar = (estado) => pedidos.filter((p) => p.estado === estado).length;
    const ingresos = pedidos.reduce((suma, p) => suma + p.precio, 0);

    return (
      <div className="tarjeta">
        <h2>Resumen del taller</h2>
        <p className="reloj">{this.state.ahora.toLocaleString('es-CO')}</p>
        <div className="rejilla resumen">
          <div className="dato"><strong>{clientes.length}</strong><span>Clientes</span></div>
          <div className="dato"><strong>{contar('PENDIENTE')}</strong><span>Pendientes</span></div>
          <div className="dato"><strong>{contar('EN_PROCESO')}</strong><span>En proceso</span></div>
          <div className="dato"><strong>{contar('ENTREGADO')}</strong><span>Entregados</span></div>
          <div className="dato"><strong>${ingresos.toLocaleString('es-CO')}</strong><span>Valor total</span></div>
        </div>
      </div>
    );
  }
}
