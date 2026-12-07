# Funcionalidades del backend GoCachy

La carpeta `backend-go/internal/Documentacion/` documenta las funcionalidades ya implementadas y el recorrido de cada petición por el backend: desde la ruta HTTP hasta el servicio de aplicación, las reglas de dominio, la persistencia y la respuesta al cliente.

| Funcionalidad | Ruta HTTP | Documento |
| --- | --- | --- |
| Registro de usuario | `POST /api/auth/register` | [`backend-go/internal/Documentacion/Registro.md`](Registro.md) |
| Inicio de sesión | `POST /api/auth/login` | [`backend-go/internal/Documentacion/Login.md`](Login.md) |

## Archivos que participan en ambos flujos

Las rutas de código de esta sección son relativas a `backend-go/`.

| Archivo | Importancia en el flujo |
| --- | --- |
| [`cmd/api/main.go`](../../cmd/api/main.go) | Arranca la API e inyecta los repositorios y los adaptadores de seguridad en los servicios. |
| [`internal/infrastructure/config/config.go`](../infrastructure/config/config.go) y [`internal/infrastructure/cosmos/store.go`](../infrastructure/cosmos/store.go) | Cargan la configuración y preparan el acceso a los contenedores de Cosmos DB durante el arranque. |
| [`internal/api/http/router.go`](../api/http/router.go) y [`internal/api/http/auth_controller.go`](../api/http/auth_controller.go) | Registran las rutas públicas, reciben el JSON y convierten el resultado del servicio en una respuesta HTTP. |
| [`internal/domain/gocachy/auth.go`](../domain/gocachy/auth.go), [`user.go`](../domain/gocachy/user.go), [`auditoria.go`](../domain/gocachy/auditoria.go), [`errors.go`](../domain/gocachy/errors.go) e [`ids.go`](../domain/gocachy/ids.go) | Definen las entradas, los puertos, las entidades de usuario y auditoría, los errores compartidos y la generación de identificadores. |
| [`internal/infrastructure/cosmos/user_repo.go`](../infrastructure/cosmos/user_repo.go) y [`internal/infrastructure/cosmos/auditoria_repo.go`](../infrastructure/cosmos/auditoria_repo.go) | Buscan o crean usuarios según el caso de uso y guardan eventos de auditoría. |
| [`internal/infrastructure/security/bcrypt_hasher.go`](../infrastructure/security/bcrypt_hasher.go) | Genera el hash de la contraseña en el registro y lo verifica en el login. |

## Archivos específicos de cada función

- **Registro:** [`internal/application/auth/register_service.go`](../application/auth/register_service.go) coordina la validación, la búsqueda de duplicados, el hash y la creación de la cuenta.
- **Login:** [`internal/application/auth/login_service.go`](../application/auth/login_service.go) coordina la autenticación y la creación de la sesión. [`internal/infrastructure/security/jwt_issuer.go`](../infrastructure/security/jwt_issuer.go) emite el JWT; [`internal/domain/gocachy/sesion.go`](../domain/gocachy/sesion.go) define la sesión y [`internal/infrastructure/cosmos/sesion_repo.go`](../infrastructure/cosmos/sesion_repo.go) la persiste.

Para una referencia por capas, consulta la [API HTTP](../api/http/API.md), los [servicios de aplicación](../application/auth/ApplicationServices.md), el [dominio](../domain/gocachy/Domain.md) y los [repositorios de Cosmos DB](../infrastructure/cosmos/README.md).
