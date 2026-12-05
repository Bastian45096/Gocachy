# Servicios de aplicación: detalle

Esta es la versión completa de los servicios de aplicación de autenticación. El [README](README.md) resume la organización; aquí se detallan los métodos, las reglas aplicadas y las limitaciones conocidas.

## LoginService

```go
func (s *LoginService) Execute(in gocachy.LoginInput, ip, device string) (*LoginResult, error)
```

Recibe `users`, `sesiones`, `audit` (repositorios), `hasher` y `tokens`. El flujo:

1. Busca el usuario por email con `users.FindByEmail`.
2. Compara la contraseña con `hasher.Compare`.
3. Comprueba que la cuenta esté activa con `user.IsActive`.
4. Emite el access token con `tokens.Issue(user.ID, user.Username)`.
5. Genera un refresh token de 64 bytes codificado en hex y lo guarda solo como hash en una sesión nueva.
6. Registra la auditoría de acceso correcto.

Posibles resultados:

- `gocachy.ErrUnauthorized`: el email no existe o la contraseña no coincide. Para el correo inexistente se registra una auditoría con `UserID` vacío (acción `LOGIN_FALLIDO`).
- `gocachy.ErrForbidden`: el usuario existe pero su estado no es activo.
- Otros errores (por ejemplo, fallo al emitir tokens o crear la sesión) se devuelven tal cual.

Resultado de éxito: `LoginResult` con el token de acceso, el refresh token en crudo, y el ID de la sesión.

Limitaciones actuales:

- `hashToken` devuelve el token sin hashear. En producción debe calcularse un hash (por ejemplo SHA-256) antes de persistirlo en la sesión.

## RegisterService

```go
func (s *RegisterService) Execute(in gocachy.RegisterInput) (*gocachy.User, error)
```

El flujo:

1. Normaliza el correo y el nombre de usuario.
2. Valida que la contraseña tenga al menos 8 caracteres.
3. Comprueba que no exista el correo (`users.FindByEmail`) ni el nombre de usuario (`users.FindByUsername`).
4. Hashea la contraseña con `hasher.Hash`.
5. Crea el usuario con `gocachy.NewUser`, que normaliza de nuevo los campos y aplica las validaciones de correo, nombre de usuario, nombre de pantalla y hash.
6. Persiste con `users.Create`.
7. Registra la auditoría con la acción `REGISTER` (no bloquea si falla).

Posibles resultados: `gocachy.ErrInvalidInput`, `gocachy.ErrAlreadyExists` o un error interno.

## ProfileService

```go
func (s *ProfileService) Get(userID string) (*gocachy.User, error)
func (s *ProfileService) Update(userID string, in UpdateProfileInput) (*gocachy.User, error)
```

- `Get` busca el usuario por ID con `users.FindByID`.
- `Update` recupera el usuario, aplica los cambios con `user.UpdateProfile`, persiste con `users.Update` y registra la auditoría `PERFIL_EDITADO`.

`UpdateProfileInput` acepta `DisplayName`, `Bio` y `AvatarURL`. Un `DisplayName` vacío mantiene el valor anterior.

## Puertos utilizados

Estos servicios dependen de interfaces del dominio, sin conocer su implementación concreta:

- `gocachy.UserRepository`: `Create`, `FindByID`, `FindByEmail`, `FindByUsername`, `Update`.
- `gocachy.SesionRepository`: `Create`, `FindByRefreshHash`, `Revoke`.
- `gocachy.AuditoriaRepository`: `Create`.
- `gocachy.PasswordHasher`: `Hash`, `Compare`.
- `gocachy.TokenIssuer`: `Issue`, `Verify`.

Para saber qué capa HTTP invoca a estos servicios, consulta el README de `backend-go/internal/api/http`.