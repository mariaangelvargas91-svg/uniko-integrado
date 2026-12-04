// Pantalla de acceso: inicio de sesión y registro de usuarios (módulo de autenticación).
// Se comunica con la API mediante el servicio api.js.
import { useState } from 'react';
import CampoTexto from './CampoTexto.jsx';
import { iniciarSesion, registrarUsuario } from '../services/api.js';

export default function Login({ alEntrar }) {
  const [modo, setModo] = useState('login'); // 'login' | 'registro'
  const [datos, setDatos] = useState({ usuario: '', password: '' });
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [cargando, setCargando] = useState(false);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setDatos((anterior) => ({ ...anterior, [name]: value }));
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setCargando(true);
    try {
      if (modo === 'registro') {
        await registrarUsuario(datos.usuario, datos.password);
        setInfo('Usuario registrado. Ahora inicie sesión.');
        setModo('login');
      } else {
        await iniciarSesion(datos.usuario, datos.password);
        alEntrar(datos.usuario.trim().toLowerCase());
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <form className="tarjeta login" onSubmit={manejarEnvio} noValidate>
      <h2>{modo === 'login' ? 'Iniciar sesión' : 'Crear usuario'}</h2>
      {info && <p className="mensaje">{info}</p>}
      {error && <p className="aviso">{error}</p>}
      <CampoTexto etiqueta="Usuario" nombre="usuario" valor={datos.usuario} alCambiar={manejarCambio} />
      <CampoTexto etiqueta="Contraseña" nombre="password" tipo="password" valor={datos.password} alCambiar={manejarCambio} />
      <div className="acciones">
        <button type="submit" className="primario" disabled={cargando}>
          {cargando ? 'Enviando...' : modo === 'login' ? 'Entrar' : 'Registrar'}
        </button>
        <button type="button" onClick={() => { setModo(modo === 'login' ? 'registro' : 'login'); setError(''); }}>
          {modo === 'login' ? 'Crear usuario' : 'Ya tengo usuario'}
        </button>
      </div>
    </form>
  );
}
