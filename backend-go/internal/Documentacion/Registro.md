# Registro de usuario

**Ruta HTTP:** `POST /api/auth/register` · **Acceso:** público.

El registro crea una cuenta en Cosmos DB. No emite tokens ni inicia una sesión: después de registrarse, el cliente debe llamar a [Login](Login.md).

## Flujo técnico

1. **Enrutamiento y lectura del JSON.** [`internal/api/http/router.go`](../api/http/router.go) vincula la ruta con `AuthController.Register` en [`internal/api/http/auth_controller.go`](../api/http/auth_controller.go). Gin lee `email`, `username`, `displayName` y `password` en el tipo `RegisterInput`, definido en [`internal/domain/gocachy/auth.go`](../domain/gocachy/auth.go). Si falla la lectura del JSON, el controlador devuelve `400` sin llamar al servicio.
2. **Normalización y validación inicial.** `RegisterService.Execute`, en [`internal/application/auth/register_service.go`](../application/auth/register_service.go), elimina espacios al inicio y al final del correo y del nombre de usuario, convierte ambos a minúsculas y rechaza contraseñas de menos de ocho bytes (`len` en Go).
3. **Comprobación de duplicados.** El servicio llama a `UserRepository.FindByEmail` y `FindByUsername`. El adaptador de [`internal/infrastructure/cosmos/user_repo.go`](../infrastructure/cosmos/user_repo.go) ejecuta consultas parametrizadas entre particiones porque todavía no se conoce el ID del usuario. Si alguna búsqueda devuelve una coincidencia, el servicio responde con `ErrAlreadyExists`.
4. **Hash y creación de la entidad.** El servicio llama al puerto `PasswordHasher`, implementado en [`internal/infrastructure/security/bcrypt_hasher.go`](../infrastructure/security/bcrypt_hasher.go) con bcrypt y costo 12. `NewUser`, en [`internal/domain/gocachy/user.go`](../domain/gocachy/user.go), valida el formato del correo y del nombre de usuario, valida el nombre visible, asigna un UUID y crea la cuenta como activa con marcas de tiempo UTC. La entidad guarda el hash, no la contraseña original.
5. **Persistencia y auditoría.** `UserRepo.Create` serializa la entidad a JSON y la inserta en `usuario_gocachy` con `/id` como clave de partición. Después, el servicio crea el evento `REGISTER` con el ID del usuario mediante [`internal/domain/gocachy/auditoria.go`](../domain/gocachy/auditoria.go) y solicita su escritura en `auditoria_gocachy` mediante [`internal/infrastructure/cosmos/auditoria_repo.go`](../infrastructure/cosmos/auditoria_repo.go). Si falla la auditoría, el error se ignora y no se revierte el registro.
6. **Respuesta HTTP.** `AuthController.Register` devuelve `201 Created` con `id`, `username` y `email`. El JSON no incluye el hash ni la contraseña y no se establecen cookies.

## Resultados HTTP

| Código | Condición |
| --- | --- |
| `201` | Cuenta creada. |
| `400` | JSON inválido o datos rechazados por el servicio o por el dominio. |
| `409` | El servicio encontró el correo o el nombre de usuario en una búsqueda de duplicados. |
| `500` | Otro error del servicio, por ejemplo, un fallo al calcular el hash o insertar el usuario. |

Los errores de dominio que el controlador traduce a HTTP están definidos en [`internal/domain/gocachy/errors.go`](../domain/gocachy/errors.go).

**Límite actual:** las búsquedas de duplicados y la inserción son operaciones separadas. Esa comprobación por sí sola no garantiza unicidad ante registros simultáneos. Además, el servicio solo toma un resultado sin error como coincidencia y no distingue una ausencia del usuario de otros errores de búsqueda.
