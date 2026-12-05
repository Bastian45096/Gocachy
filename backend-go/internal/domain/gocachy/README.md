# Dominio (gocachy)

Este paquete contiene las entidades, DTOs, interfaces de repositorios, errores y helpers que definen los contratos del negocio. La capa de dominio no conoce HTTP, Gin ni Azure Cosmos DB; las implementaciones de persistencia y seguridad se inyectan desde la capa de infraestructura.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `ids.go` | Genera IDs únicos con UUID (`newID`). |
| `errors.go` | Errores estándar del dominio (`ErrNotFound`, `ErrAlreadyExists`, `ErrForbidden`, `ErrInvalidInput`, `ErrUnauthorized`). |
| `auth.go` | DTOs de entrada/salida de auth (`RegisterInput`, `LoginInput`, `Token`) y puertos de seguridad (`PasswordHasher`, `TokenIssuer`). |
| `user.go` | Entidad `User`, estados, `NewUser`, `Validate`, `IsActive`, `UpdateProfile` y la interfaz `UserRepository`. |
| `sesion.go` | Entidad `Sesion`, `NewSesion`, `IsActive`, `Revoke` y la interfaz `SesionRepository`. |
| `auditoria.go` | Entidad `Auditoria`, constantes de acciones y la interfaz `AuditoriaRepository`. |
| `membership.go` | Entidad `Membership`, roles y reglas de participación, y la interfaz `MembershipRepository`. |
| `community.go` | Entidad `Community`, `NewCommunity` y la interfaz `CommunityRepository`. |
| `follow.go` | Entidad `Follow`, reglas de validación y la interfaz `FollowRepository`. |
| `reaction.go` | Entidad `Reaction`, tipos válidos y la interfaz `ReactionRepository`. |
| `idea.go` | Entidad `Idea` (con `NewComment`), estados, reglas de edición y la interfaz `IdeaRepository`. |

## Puertos definidos

Cada entidad define una interfaz de repositorio que la capa de infraestructura implementa (por ejemplo, `UserRepository` en `infrastructure/cosmos`).

Para ver el detalle completo de cada archivo, sus métodos, reglas de validación y las limitaciones actuales, continúa en [`Domain.md`](Domain.md).
