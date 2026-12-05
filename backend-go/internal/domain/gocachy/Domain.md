# Dominio (gocachy) - Detalle

Este paquete contiene la lógica de negocio y los contratos para acceder a datos. Cada archivo define un modelo o un contrato que la capa de infraestructura implementa.

## ids.go

- **Función**: `newID() string`
- **Responsabilidad**: Genera un identificador único usando UUID v4 (`github.com/google/uuid`).
- **Uso**: Se usa en todos los modelos para generar `ID` (ej. `User.ID`, `Community.ID`, etc.).

## errors.go

- **Errores definidos**:
  - `ErrNotFound`: Cuando un elemento no existe (ej. usuario no encontrado).
  - `ErrAlreadyExists`: Cuando se intenta crear algo que ya existe (ej. email o username).
  - `ErrForbidden`: Cuando el usuario no tiene permisos (ej. intentar editar un perfil ajeno).
  - `ErrInvalidInput`: Cuando los datos de entrada no pasan validaciones básicas.
  - `ErrUnauthorized`: Cuando las credenciales son inválidas.

## auth.go

### DTOs
- `RegisterInput`: Email, username, displayName, password.
- `LoginInput`: Email, password.
- `Token`: Estructura con `AccessToken`, `UserID`, `Username`, `ExpiresAt`.

### Puertos de seguridad
- `PasswordHasher`: `Hash(password)` y `Compare(hash, password)`.
- `TokenIssuer`: `Issue(userID, username)` y `Verify(token)` (devuelve userID).

## user.go

### User
- **Campos**: ID, email, passwordHash, username, displayName, bio, avatarURL, status, createdAt, updatedAt.
- **Validación**:
  - Email: regex `^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$`
  - Username: regex `^[a-z0-9_]{3,20}$`
  - DisplayName: no vacío, max 50 caracteres
  - PasswordHash: no vacío
- **Métodos**:
  - `NewUser(email, username, displayName, passwordHash)`: crea y valida usuario.
  - `IsActive()`: verifica que el estado sea `StatusActive`.
  - `UpdateProfile(displayName, bio, avatarURL)`: valida cambios en perfil.
- **UserRepository**:
  - `Create(user *User)`
  - `FindByID(id string)`
  - `FindByEmail(email string)`
  - `FindByUsername(username string)`
  - `Update(user *User)`

## sesion.go

### Sesion
- **Campos**: ID, userId (partition key), refreshTokenHash, device, ip, createdAt, expiresAt, revokedAt.
- **Métodos**:
  - `IsActive()`: verifica que no esté revocada y que no haya expirado.
  - `Revoke()`: marca la sesión como revocada con timestamp actual.
- **SesionRepository**:
  - `Create(s *Sesion)`
  - `FindByRefreshHash(hash string)`
  - `Revoke(id string)`

## auditoria.go

### Auditoria
- **Campos**: ID, userId, accion, ip, userAgent, detalle, createdAt.
- **Acciones**:
  - `REGISTER`
  - `LOGIN_OK`
  - `LOGIN_FALLIDO`
  - `LOGOUT`
  - `PERFIL_EDITADO`
  - `TOKEN_ROTADO`
- **AuditoriaRepository**:
  - `Create(a *Auditoria)`

## membership.go

### Membership
- **Roles**:
  - `RoleOwner` (owner)
  - `RoleArtisan` (artisan)
  - `RoleLearner` (learner)
- **Membresía**:
  - `NewMembership(communityID, userID, role)`
  - `CanPost()`: true si role es Owner o Artisan.
  - `CanModerate()`: true si role es Owner.
- **MembershipRepository**:
  - `Create(m *Membership)`
  - `FindByCommunityAndUser(communityID, userID)`
  - `FindByUser(userID)`
  - `UpdateRole(m *Membership)`
  - `Delete(id, communityID)`

## community.go

### Community
- **Campos**: id, name, description, coverURL, ownerId, memberCount, createdAt.
- **Validación**:
  - name: no vacío, max 50 caracteres.
- **CommunityRepository**:
  - `Create(c *Community)`
  - `FindByID(id string)`
  - `FindAll(limit int)`
  - `Update(c *Community)`
  - `Delete(id string)`

## follow.go

### Follow
- **Campos**: id, followerId (partition key), followedId, createdAt.
- **Validación**:
  - followerId y followedId no vacíos.
  - followerId ≠ followedId (no seguirse a sí mismo).
- **FollowRepository**:
  - `Create(f *Follow)`
  - `Exists(followerID, followedID)`
  - `Delete(followerID, followedID)`
  - `FindFollowingIDs(userID)`
  - `CountFollowers(userID)`
  - `CountFollowing(userID)`

## reaction.go

### ReactionType
- `ReactionFire` (🔥)
- `ReactionBrain` (🧠)
- `ReactionStar` (⭐)

### Reaction
- **Campos**: id, ideaId (partition key), userId, type, createdAt.
- **Validación**: `ValidReaction(t)` verifica que t sea una de las tres.
- **ReactionRepository**:
  - `Create(r *Reaction)`
  - `FindByIdeaAndUser(ideaID, userID)`
  - `Delete(id, ideaID)`
  - `CountByIdea(ideaID)`

## idea.go

### IdeaStatus
- `StatusIdea`
- `StatusInProgress`
- `StatusPublished`
- `StatusAbandoned`

### Idea
- **Campos**: id (userId), parentId, body, coverURL, status, stack, projectLink, isEdited, reactionsCount, commentsCount, authorName, authorAvatar, createdAt, updatedAt.
- **Validación**:
  - body: no vacío, max 5000 caracteres.
- **Métodos**:
  - `IsComment()`: true si `parentId` no está vacío.
  - `CanEdit(userID)`: true si userId coincide con autor.
  - `Edit(userID, newBody)`: valida que el usuario pueda editar.
  - `IncrementReactions(delta)`: actualiza contador de reacciones.
- **IdeaRepository**:
  - `Create(idea *Idea)`
  - `FindByID(userID, id)`
  - `Update(idea *Idea)`
  - `Delete(userID, id)`
  - `FindFeed(userID, limit, offset)`
  - `FindReplies(parentID, limit)`
  - `FindByUser(userID, limit)`
  - `IncrementCounter(userID, ideaID, field, delta)`

## Partición de datos (Cosmos DB)

- **partition key**:
  - `User`: `/id` (usuario)
  - `Sesion`: `/userId`
  - `Auditoria`: `/userId`
  - `Membership`: `/communityId`
  - `Community`: `/id`
  - `Follow`: `/followerId`
  - `Reaction`: `/ideaId`
  - `Idea`: `/userId`

## Reglas de negocio clave

1. **Validación de entrada**: siempre se valida antes de crear entidades (email, username, contraseña, etc.).
2. **Identidad de usuario**: siempre se usa `userId` como partition key en `user`, `sesion`, `auditoria`, `membership`, `follow`, `reaction` y `idea` (excepto `Community` que usa `/id`).
3. **Roles y permisos**: `CanPost` y `CanModerate` están en `Membership` y se usan en casos de uso como creación de ideas o publicación de reacciones.
4. **Auditoría**: cada acción importante registra un evento en `Auditoria` (registro, login, logout, edición de perfil, rotación de token, etc.).
5. **Actualización de perfil**: `UpdateProfile` valida cambios en `displayName`, `bio`, `avatarUrl` y audita la acción.

## Limitaciones actuales

- `hashToken` en `login_service.go` devuelve el refresh token sin hashear (en producción debe usar SHA-256 o similar).
- La respuesta de `GET /api/profile` incluye el `passwordHash` del `User`; debería devolverse un DTO sin campos sensibles.
- Algunas operaciones (como `Revoke` de sesión) no invalidan inmediatamente el JWT en el servidor, aunque la sesión se marca como revocada.

Para ver cómo se usan estos dominios en los servicios de aplicación, consulta `ApplicationServices.md` en `backend-go/internal/application/auth/`.