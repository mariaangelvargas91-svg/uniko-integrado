# Manual técnico – Uniko

## 1. Arquitectura

- **Presentación:** React 18 + Vite (`frontend/`). Se comunica solo con la API, mediante `src/services/api.js`.
- **Lógica de negocio:** Node.js + Express (`backend/`). Rutas → controladores → modelos.
- **Datos:** MongoDB (local o Atlas) con Mongoose. Base `uniko_proyecto`, colecciones `usuarios`, `clientes`, `pedidos`.

Diagramas: `docs/diagramas/` (componentes, paquetes, clases, despliegue).

## 2. Módulos, entradas y salidas

| Módulo | Entrada | Salida |
|---|---|---|
| Autenticación (`/api/auth`) | `{usuario, password}` | 201 usuario creado · 200 autenticación satisfactoria · 400 / 401 / 409 con `mensaje` |
| Usuarios (`/api/usuarios`) | id en la URL; `{password}` para actualizar | lista o usuario sin contraseña; 200, 400, 404 |
| Clientes (`/api/clientes`) | datos del cliente y `medidas`; `?buscar=` | cliente(s) en JSON; 201, 200, 400, 404, 409 si tiene pedidos |
| Pedidos (`/api/pedidos`) | `{cliente, descripcion, fechaPedido, fechaEntrega, estado, precio}`; `?estado=&cliente=` | pedido(s) en JSON; 201, 200, 400, 404 |

Detalle de cada endpoint con ejemplos: `backend/ENDPOINTS.md`.

## 3. Configuración

### Servidor (backend/.env)

| Variable | Descripción |
|---|---|
| `PORT` | Puerto (Render lo asigna solo) |
| `MONGO_URI` | Cadena de conexión a MongoDB |
| `CORS_ORIGIN` | URL(s) del front autorizadas, separadas por coma |

### Front-end (frontend/.env)

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL base de la API |

### Base de datos

Local: `mongodb://127.0.0.1:27017/uniko_proyecto`. Nube: clúster gratuito de MongoDB Atlas, usuario de base de datos propio y acceso de red permitido para Render.

## 4. Ambientes

| Ambiente | Front | API | Base de datos |
|---|---|---|---|
| Desarrollo | localhost:5173 | localhost:3000 | MongoDB local |
| Pruebas | Postman + `npm test` | localhost:3000 | `uniko_proyecto` local (se limpia al final) |
| Producción | Netlify | Render | MongoDB Atlas |

## 5. Seguridad

- Contraseñas cifradas con bcrypt (campo `passwordHash`); la API nunca las devuelve.
- Mismo mensaje de error si falla el usuario o la contraseña (no revela cuál).
- Validación de datos en el front y en la API; validación del formato de `id`.
- Secretos en variables de entorno; `.env` fuera del repositorio.
- CORS limitado a la URL del front en producción.
- Limitación conocida: la sesión es solo de interfaz (sin token JWT); se plantea como mejora.

## 6. Pruebas

| Tipo | Herramienta | Resultado |
|---|---|---|
| Unitarias back-end | `node --test` (25 pruebas) | 25 aprobadas |
| Unitarias front-end | `node --test` (6 pruebas) | 6 aprobadas |
| Servicios | Postman, 37 peticiones | 44 verificaciones aprobadas, 0 fallidas |
| Integración | Front desplegado contra la API desplegada | ver documento de la evidencia |
