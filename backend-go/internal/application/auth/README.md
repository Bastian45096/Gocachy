# Casos de uso de autenticación

Este paquete contiene los servicios de aplicación de autenticación y perfil. Cada servicio coordina un caso de uso: recibe datos de entrada, aplica las reglas de negocio y usa interfaces del dominio para acceder a usuarios, sesiones, auditoría y seguridad. No conoce Gin, HTTP ni Azure Cosmos DB.

## Archivos

| Archivo | Servicio | Caso de uso principal |
| --- | --- | --- |
| [`login_service.go`](login_service.go) | `LoginService` | Autenticar un usuario, emitir un JWT y crear una sesión con refresh token. |
| [`register_service.go`](register_service.go) | `RegisterService` | Crear una cuenta validando los datos y comprobando que el correo y el nombre de usuario no existan. |
| [`profile_service.go`](profile_service.go) | `ProfileService` | Consultar y actualizar el perfil del usuario identificado. |

## Servicios y dependencias

### LoginService

Recibe los repositorios de usuarios y sesiones, el repositorio de auditoría, un `PasswordHasher` y un `TokenIssuer`. Su método `Execute` busca al usuario por correo, compara la contraseña, comprueba que la cuenta esté activa, emite el access token, genera un refresh token y guarda una sesión. Registra tanto los intentos fallidos como los accesos correctos.

### RegisterService

Recibe el repositorio de usuarios, el repositorio de auditoría y un `PasswordHasher`. Normaliza el correo y el nombre de usuario, valida la contraseña, comprueba duplicados, genera el hash, construye el usuario mediante `gocachy.NewUser`, lo persiste y registra la acción `REGISTER`.

### ProfileService

Recibe los repositorios de usuarios y auditoría. `Get` busca el perfil por ID. `Update` recupera el usuario, aplica `UpdateProfile` del dominio, persiste los cambios y registra la acción `PERFIL_EDITADO`. El ID del usuario lo proporciona la capa de entrada; el servicio no interpreta tokens.

## Flujo entre capas

La capa HTTP invoca estos servicios. Ellos utilizan los puertos definidos en `internal/domain/gocachy`; las implementaciones de Cosmos DB y de seguridad se inyectan desde `cmd/api/main.go`. Así, la aplicación expresa las reglas del caso de uso sin depender de la infraestructura.

Para consultar los detalles de implementación del login, los resultados posibles y las limitaciones actuales, continúa en [`ApplicationServices.md`](ApplicationServices.md).