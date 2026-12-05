# Repositorios de CosmoDB (Azure Cosmos DB)

Esta carpeta contiene las implementaciones de los repositorios que persisten datos en **Azure Cosmos DB** usando el SDK oficial de Go (`azcosmos`). Todos los archivos pertenecen al paquete `cosmos`.

## Archivos

| Archivo | Repositorio | Contenedor | Partition Key | Responsabilidad |
|---------|-------------|------------|---------------|-----------------|
| `user_repo.go` | `UserRepo` | `usuario_gocachy` | `/id` | CRUD de usuarios (crear, buscar por ID/email/usuario, actualizar) |
| `auditoria_repo.go` | `AuditoriaRepo` | `auditoria_gocachy` | `/userId` | Guardar eventos de auditoría (registro, login, logout, etc.) |
| `sesion_repo.go` | `SesionRepo` | `sesion_gocachy` | `/userId` | Gestionar sesiones de usuario (refresh token, revocar sesión) |
| `store.go` | `Store` | — | — | Conexión, creación de la base de datos y contenedores de Cosmos |

## Repositorios

### UserRepo (`user_repo.go`)
Implementa el puerto `UserRepository` del dominio (`internal/domain/gocachy/user.go`). Permite:
- `Create` — crear un nuevo usuario.
- `FindByID` — buscar por ID (usa partition key, consulta directa).
- `FindByEmail` / `FindByUsername` — consultas cross-partition (no se conoce la partition key, por eso se consulta en todas las particiones). Usado principalmente en el flujo de **login**.
- `Update` — actualizar datos del usuario.

### AuditoriaRepo (`auditoria_repo.go`)
Implementa el puerto `AuditoriaRepository`. Permite:
- `Create` — registrar un evento de auditoría. Si no hay `userID`, se usa `"anon"` como partition key para agrupar eventos anónimos.

### SesionRepo (`sesion_repo.go`)
Implementa el puerto `SesionRepository`. Permite:
- `Create` — crear una sesión (almacena el refresh token hasheado).
- `FindByRefreshHash` — consulta cross-partition para validar un refresh token durante el login/refresh.
- `Revoke` — revocar (desactivar) una sesión por ID.

### Store (`store.go`)
Encapsula la conexión a Azure Cosmos DB:
- Crea el cliente con la clave de API (`azcosmos.NewClientWithKey`).
- Crea la base de datos con throughput compartido (1000 RU/s, free tier).
- Crea los contenedores listados arriba sin throughput dedicado (comparten los RU de la base de datos).
- Expone `Container(name)` para obtener un `*azcosmos.ContainerClient`.

## Flujo de uso típico

1. En `cmd/api/main.go` se inicializa el `Store` y se crean los tres repositorios (`NewUserRepo`, `NewAuditoriaRepo`, `NewSesionRepo`).
2. Los repos se inyectan en los servicios de la capa de aplicación (`auth.RegisterService`, `auth.LoginService`, etc.).
3. La aplicación llama a los puertos del dominio; la infraestructura (cosmos) es la implementación concreta.

> **Nota:** Como no se usa C# con ASP.NET, el proyecto está escrito en **Go**, pero aplica los mismos principios de Clean Architecture: el dominio define los puertos (interfaces) y la infraestructura (`cosmos`) provee los adaptadores concretos hacia Azure Cosmos DB.