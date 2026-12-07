# Inicio de sesión (Login)

**Ruta HTTP:** `POST /api/auth/login` · **Acceso:** público.

El login verifica las credenciales de una cuenta existente, crea una sesión persistida y entrega los tokens al cliente mediante cookies.

## Flujo técnico

1. **Enrutamiento y lectura del JSON.** [`internal/api/http/router.go`](../api/http/router.go) vincula la ruta con `AuthController.Login` en [`internal/api/http/auth_controller.go`](../api/http/auth_controller.go). El controlador lee `email` y `password` en `LoginInput`, definido en [`internal/domain/gocachy/auth.go`](../domain/gocachy/auth.go), y pasa al servicio la IP y el `User-Agent` de la petición. Si no puede leer el cuerpo como el JSON esperado, devuelve `400`.
2. **Búsqueda del usuario.** `LoginService.Execute`, en [`internal/application/auth/login_service.go`](../application/auth/login_service.go), llama a `UserRepository.FindByEmail`. A diferencia del registro, no normaliza el correo en el servicio. [`internal/infrastructure/cosmos/user_repo.go`](../infrastructure/cosmos/user_repo.go) lo busca mediante una consulta parametrizada entre particiones en `usuario_gocachy`. Si falla la búsqueda, el servicio intenta registrar `LOGIN_FALLIDO` sin ID de usuario y devuelve `ErrUnauthorized`.
3. **Verificación de contraseña y estado.** El puerto `PasswordHasher` utiliza `Compare` en [`internal/infrastructure/security/bcrypt_hasher.go`](../infrastructure/security/bcrypt_hasher.go) para comparar la contraseña recibida con el hash guardado. Si la comparación falla, el servicio intenta registrar `LOGIN_FALLIDO` con el ID del usuario. Si coincide, `User.IsActive` en [`internal/domain/gocachy/user.go`](../domain/gocachy/user.go) comprueba el estado de la cuenta; una cuenta inactiva produce `ErrForbidden` en el servicio.
4. **Emisión del JWT.** El servicio invoca el puerto `TokenIssuer`. [`internal/infrastructure/security/jwt_issuer.go`](../infrastructure/security/jwt_issuer.go) firma un JWT con HS256, incluye el ID y el nombre de usuario, y le asigna una vigencia de 15 minutos.
5. **Creación de la sesión.** `LoginService` genera un token de renovación aleatorio. `NewSesion` en [`internal/domain/gocachy/sesion.go`](../domain/gocachy/sesion.go) construye la sesión asociada al usuario con una vigencia de 30 días. [`internal/infrastructure/cosmos/sesion_repo.go`](../infrastructure/cosmos/sesion_repo.go) la persiste en `sesion_gocachy`, particionado por `/userId`. Si no se guarda la sesión, el controlador no entrega las cookies.
6. **Auditoría del resultado.** Tras guardar la sesión, el servicio solicita registrar `LOGIN_OK`. Tanto este evento como `LOGIN_FALLIDO` se construyen en [`internal/domain/gocachy/auditoria.go`](../domain/gocachy/auditoria.go) y se intentan persistir en [`internal/infrastructure/cosmos/auditoria_repo.go`](../infrastructure/cosmos/auditoria_repo.go). Los errores de auditoría no cambian el resultado del login.
7. **Respuesta HTTP.** El controlador devuelve `200 OK` con `userId` y `username`. Los tokens no forman parte del JSON. La cookie `access_token` dura 15 minutos y tiene ruta `/`; `refresh_token` dura 30 días y tiene ruta `/api/auth`. Ambas se configuran con `HttpOnly` y `Secure`.

## Errores y límites actuales

- **`400 Bad Request`:** Gin no pudo leer el cuerpo como el JSON esperado. **`401 Unauthorized`:** el controlador devuelve «credenciales inválidas» para cualquier error del servicio, incluido un fallo interno al emitir el token o guardar la sesión.
- **Renovación:** aunque se crea la sesión y se envía la cookie, el router no registra un endpoint para renovar el JWT. `hashToken` aún devuelve el valor original: por ahora, `RefreshTokenHash` no contiene un hash real.
- **Peticiones posteriores:** [`internal/api/http/middleware.go`](../api/http/middleware.go) no interviene en el login. En las rutas protegidas, `RequireAuth` verifica el JWT de la cookie `access_token` y pasa el ID de usuario al handler.
