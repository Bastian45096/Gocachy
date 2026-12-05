# Capa de Infraestructura

Esta es la capa de infraestructura del proyecto, donde viven las implementaciones concretas de los puertos definidos en el dominio. Aunque el proyecto no usa C# con ASP.NET, hemos tomado la decisión de usar **Go** con el SDK de Azure Cosmos DB, porque encaja bien con la filosofía de Clean Architecture: el dominio queda sin dependencias externas y la infraestructura solo conoce los tipos del dominio.

## Estructura de la capa

```
backend-go/internal/
├── domain/           # Puertos (interfaces) y tipos de negocio (sin BD, sin red)
├── infrastructure/
│   ├── config/       # Configuración de la app
│   ├── cosmos/       # Implementación de persistencia en Azure Cosmos DB
│   └── ...          # Otras implementaciones de infraestructura
└── application/      # Orquestación de casos de uso (login, registro, etc.)
```

La carpeta `infrastructure/cosmos` contiene los archivos que implementan el acceso a Cosmos DB:

- `store.go` — creación del cliente, base de datos y contenedores; expone el método `Container(name)` para obtener un contenedor.
- `user_repo.go` — repositorio de usuarios.
- `auditoria_repo.go` — repositorio de auditoría.
- `sesion_repo.go` — repositorio de sesiones.

## Archivos detallados

Cada archivo tiene su propio README en su carpeta (`backend-go/internal/infrastructure/cosmos/README.md`), que describe por separado las responsabilidades de `user_repo.go`, `auditoria_repo.go`, `sesion_repo.go` y `store.go`.

### Funciona la capa de infraestructura en el flujo de auditoría, login y creación de usuario

La capa de infraestructura (cosmos) es el puente entre la capa de aplicación (casos de uso) y Azure Cosmos DB. Funciona así:

1. **Creación de usuario** (`auth.RegisterService`):
   - La aplicación crea un dominio `User`, lo valida (`NewUser`, `Validate`).
   - Llama al puerto `UserRepository` (implementado por `UserRepo` en cosmos).
   - `UserRepo.Create` serializa el usuario a JSON, lo inserta en el contenedor `usuario_gocachy` con partition key `/id`.

2. **Login** (`auth.LoginService`):
   - La aplicación busca el usuario por email/username (`UserRepo.FindByEmail` / `FindByUsername`). Como el login no conoce la partition key del usuario, estas búsquedas se hacen cross-partition (query sobre todas las particiones).
   - Si el refresh token se usa (login con refresh), se busca la sesión por `refreshTokenHash` (`SesionRepo.FindByRefreshHash`), también cross-partition, y se valida que esté activa (`IsActive`).

3. **Auditoría** (`AuditoriaRepo`):
   - Cada acción registrable (register, login OK, login fallido, logout, edición de perfil, rotación de token) se crea como un dominio `Auditoria` y se guarda con `AuditoriaRepo.Create`. Si no hay userID, se agrupa bajo la partition key `"anon"`.

En todos los casos, la capa de infraestructura:
- Define la conexión a Cosmos DB (credenciales, endpoint, base de datos).
- Crea los contenedores con sus partition keys (id para usuarios y comunidad, userId para sesiones y auditoría, etc.).
- Implementa la serialización/deserialización con JSON (los modelos del dominio usan `json` tags).
- Maneja tiempos de espera (`context.WithTimeout`) y errores de forma consistente (wrapping con `fmt.Errorf`).