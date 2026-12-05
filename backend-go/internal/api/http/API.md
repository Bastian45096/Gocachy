# Referencia de la API HTTP

Esta referencia describe el comportamiento actual del router. Para ver cómo se reparte la lógica entre el router, el controlador y el middleware, consulta el [README](README.md).

## Rutas disponibles

| Método y ruta | ¿Requiere `access_token`? | Respuesta exitosa |
| --- | --- | --- |
| `GET /health` | No | `200`: `{"status":"ok","service":"gocachy-api"}`. No comprueba la conectividad con Cosmos DB. |
| `POST /api/auth/register` | No | `201`: objeto con `id`, `username` y `email`. No inicia sesión. |
| `POST /api/auth/login` | No | `200`: objeto con `userId` y `username`. Los tokens se envían mediante cookies, no en el cuerpo. |
| `POST /api/auth/logout` | No | `200`: `{"message":"sesión cerrada"}`. Envía cookies de expiración. |
| `GET /api/profile` | Sí | `200`: perfil del usuario autenticado. |
| `PUT /api/profile` | Sí | `200`: perfil del usuario autenticado después de actualizarlo. |

## Cuerpos de petición

Envía `Content-Type: application/json` en las peticiones con cuerpo. Estos son ejemplos con datos ficticios:

| Ruta | Ejemplo de cuerpo | Notas |
| --- | --- | --- |
| `POST /api/auth/register` | `{"email":"ana@example.com","username":"ana_01","displayName":"Ana","password":"clave-ficticia-123"}` | La aplicación normaliza el correo y el nombre de usuario, exige una contraseña de al menos ocho caracteres y comprueba si ya existe alguno de los dos identificadores. |
| `POST /api/auth/login` | `{"email":"ana@example.com","password":"clave-ficticia-123"}` | El login busca por correo, no por nombre de usuario. |
| `PUT /api/profile` | `{"displayName":"Ana García","bio":"Hola","avatarUrl":"https://example.com/ana.png"}` | El ID se obtiene del token, no del JSON. Omitir `bio` o `avatarUrl` deja el campo vacío; un `displayName` vacío conserva el nombre anterior. No funciona como un `PATCH`. |

## Cookies y autenticación

| Cookie | Contenido | Ruta de la cookie | Vigencia configurada al hacer login |
| --- | --- | --- | --- |
| `access_token` | JWT de acceso | `/` | 15 minutos |
| `refresh_token` | Token de renovación | `/api/auth` | 30 días |

Ambas cookies se configuran con `HttpOnly` y `Secure`; usa HTTPS para integraciones en entornos desplegados. El middleware de perfil toma el JWT exclusivamente de `access_token`: no autentica con el encabezado `Authorization`. El login crea una sesión, pero el router no publica una ruta de renovación. El logout elimina las cookies del cliente; no revoca la sesión persistida ni invalida el JWT en el servidor.

El router responde `204` a las solicitudes `OPTIONS` y anuncia `Access-Control-Allow-Origin: *` junto con `Access-Control-Allow-Credentials: true`. Los navegadores no admiten el comodín para solicitudes CORS con credenciales. Si el frontend se despliega en otro origen y necesita enviar cookies, hay que configurar orígenes explícitos permitidos y usar credenciales en las peticiones del cliente.

## Errores

Los errores del controlador y del middleware tienen el formato `{"error":"mensaje"}`.

| Estado | Cuándo se devuelve |
| --- | --- |
| `400` | El cuerpo no se puede leer como el JSON esperado en registro, login o edición de perfil, o fallan las validaciones de registro o edición. |
| `401` | El servicio de login devuelve un error, o se intenta acceder al perfil sin un token válido. |
| `404` | `GET /api/profile` devuelve este código ante cualquier error de consulta del perfil. |
| `409` | El registro detecta un correo o nombre de usuario existente. |
| `500` | Fallo no contemplado por los demás casos en registro o actualización del perfil. |

## Pendientes antes de producción

- **Perfil:** las rutas de lectura y edición serializan directamente `gocachy.User`, que incluye `passwordHash`. Sustituir esa respuesta por un DTO público que excluya el hash y añadir pruebas que lo verifiquen.
- **Sesión:** `hashToken` aún devuelve el valor original en lugar de un hash. Antes de habilitar la renovación, guardar solo un hash real del token y definir cómo se revocan las sesiones en el servidor.
