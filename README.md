# Uniko – Blusas a medida (proyecto integrado)

Aplicación web para gestionar un taller de blusas a medida: usuarios, clientes (con sus medidas) y pedidos.
Arquitectura de tres capas: **front-end React → API REST Node.js/Express → MongoDB**.

| Carpeta | Contenido |
|---|---|
| `backend/` | API REST (Node.js, Express, Mongoose, bcryptjs) con pruebas unitarias, `ENDPOINTS.md` y colección de Postman |
| `frontend/` | Interfaz en React + Vite conectada a la API |
| `docs/` | Manual técnico y diagramas (componentes, paquetes, clases, despliegue) |

## Despliegue

| Módulo | URL |
|---|---|
| Front-end (Netlify) | https://uniko-integrado.netlify.app |
| API (Render) | https://uniko-integrado.onrender.com |
| Base de datos | MongoDB Atlas (clúster gratuito) |

## Ejecutar en local

Requisitos: Node.js 18 o superior y MongoDB Community en `localhost:27017`.

```
cd backend
copy .env.example .env
npm install
npm start
```

En otra consola:

```
cd frontend
copy .env.example .env
npm install
npm run dev
```

Abrir http://localhost:5173. Primero se crea un usuario (botón "Crear usuario") y luego se inicia sesión.

## Pruebas

```
cd backend  && npm test    # 25 pruebas unitarias (validaciones y controladores)
cd frontend && npm test    # 6 pruebas unitarias (adaptadores y validaciones)
```

Las pruebas de los servicios con Postman están en `backend/postman/` y los servicios documentados en `backend/ENDPOINTS.md`.

## Documentación

- [Manual técnico](docs/MANUAL_TECNICO.md)
- [Endpoints](backend/ENDPOINTS.md)
