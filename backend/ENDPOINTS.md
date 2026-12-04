# Endpoints – API Uniko

URL base: `http://localhost:3000`

| Método | Endpoint | Descripción | Códigos |
|---|---|---|---|
| GET | `/` | Comprueba que la API está activa. | 200 |
| POST | `/api/auth/registro` | Registra un usuario nuevo. La contraseña se guarda cifrada. | 201, 400, 409 |
| POST | `/api/auth/login` | Inicia sesión con usuario y contraseña. | 200, 400, 401 |
| GET | `/api/usuarios` | Lista todos los usuarios (sin contraseñas). | 200 |
| GET | `/api/usuarios/:id` | Busca un usuario por su identificador. | 200, 400, 404 |
| PUT | `/api/usuarios/:id` | Cambia la contraseña de un usuario. | 200, 400, 404 |
| DELETE | `/api/usuarios/:id` | Elimina un usuario. | 200, 400, 404 |
| POST | `/api/clientes` | Registra un cliente con sus datos de contacto y sus medidas (cm, opcionales). | 201, 400 |
| GET | `/api/clientes` | Lista los clientes. Con el parámetro buscar filtra por nombre o apellido. | 200 |
| GET | `/api/clientes/:id` | Busca un cliente por su identificador. | 200, 400, 404 |
| PUT | `/api/clientes/:id` | Actualiza todos los datos de un cliente. | 200, 400, 404 |
| DELETE | `/api/clientes/:id` | Elimina un cliente. No se puede eliminar si tiene pedidos. | 200, 404, 409 |
| POST | `/api/pedidos` | Registra un pedido de un cliente. Si no se envía fechaPedido se usa la de hoy; el estado inicial es PENDIENTE. | 201, 400 |
| GET | `/api/pedidos` | Lista los pedidos, más recientes primero. Permite filtrar por estado y por cliente. | 200, 400 |
| GET | `/api/pedidos/:id` | Busca un pedido por su identificador. | 200, 400, 404 |
| PUT | `/api/pedidos/:id` | Actualiza todos los datos de un pedido (por ejemplo, su estado). | 200, 400, 404 |
| DELETE | `/api/pedidos/:id` | Elimina un pedido. | 200, 404 |

Documentación detallada de cada servicio: [docs/API.md](docs/API.md)
Colección de pruebas de Postman: [postman/Uniko_API_Proyecto.postman_collection.json](postman/Uniko_API_Proyecto.postman_collection.json)
