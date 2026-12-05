# Capa HTTP de GoCachy

Este paquete expone la API de GoCachy con [Gin](https://gin-gonic.com/). Recibe peticiones HTTP, interpreta sus cookies y cuerpos JSON, delega los casos de uso a la capa de aplicación y traduce el resultado a respuestas HTTP. No accede directamente a Cosmos DB.

## Archivos

| Archivo | Responsabilidad |
| --- | --- |
| [`auth_controller.go`](auth_controller.go) | Define `AuthController` y los handlers de registro, login, logout y perfil. Lee el JSON de entrada, administra las cookies de autenticación y devuelve respuestas JSON. El helper `fail` unifica el formato de error. |
| [`middleware.go`](middleware.go) | Define `RequireAuth`. Lee la cookie `access_token`, verifica el JWT mediante el puerto `TokenIssuer` y deja el `userID` en el contexto de Gin. Si el token falta o no es válido, detiene la petición con `401`. |
| [`router.go`](router.go) | Construye el router con `NewRouter`, configura CORS, responde a las solicitudes `OPTIONS` y registra las rutas públicas y protegidas. |

## Cómo se conectan las piezas

1. [`cmd/api/main.go`](../../../cmd/api/main.go) construye los servicios de registro, login y perfil, se los pasa a `AuthController` y entrega al router tanto el controlador como el verificador de tokens.
2. El router selecciona el handler. Para las rutas de perfil, `RequireAuth` valida primero la cookie y proporciona el ID del usuario autenticado.
3. El controlador llama al servicio correspondiente. La aplicación orquesta las reglas de negocio y usa los puertos del dominio para la persistencia y la seguridad. El controlador convierte el resultado en una respuesta HTTP.

Por ejemplo, al editar el perfil, el middleware obtiene la identidad del JWT, el controlador lee los campos del JSON y `ProfileService` valida los cambios y solicita su persistencia. El cliente no necesita enviar un ID de usuario en el cuerpo.

Para conocer las rutas disponibles, los campos JSON, los códigos de estado y los límites actuales de la autenticación, consulta [`API.md`](API.md).
