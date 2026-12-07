# Componentes de React (`src/components/`)

Esta carpeta contiene todos los componentes de la interfaz de GoCachy. Están agrupados en carpetas por funcionalidad; cada subcarpeta tiene su propio `Readme<Nombre>.md` que profundiza en sus archivos y su lógica.

| Subcarpeta | Contenido | Documento |
| --- | --- | --- |
| `ui/` | Bloques visuales compartidos: tarjetas, botones, logo, campos, indicadores y burbujas de error. | [`ui/Readmeui.md`](ui/Readmeui.md) |
| `forms/` | Campos de formulario reutilizables: `FormField`, `PasswordField`, `FormRow` y `FormError`. | [`forms/Readmeforms.md`](forms/Readmeforms.md) |
| `icons/` | Iconos SVG: logo, checks, errores por campo y sprites del kitsune. | [`icons/Readmeicons.md`](icons/Readmeicons.md) |
| `kitsune/` | Efectos visuales del kitsune: sueño, portal dimensional y burbujas z. | [`kitsune/Readmekitsune.md`](kitsune/Readmekitsune.md) |
| `register/` | Componentes de la pantalla de registro: términos, progreso, fuerza de contraseña y modal de carga. | [`register/Readmeregister.md`](register/Readmeregister.md) |

Además hay dos archivos en la raíz de la carpeta: `LoginCard.tsx` y `LoginModal.tsx` (documentados en [`LoginCard.md`](LoginCard.md)).

## Flujo general de los componentes

- Los flujos de login y registro comparten los componentes de `ui/`, `forms/`, `icons/` y `kitsune/`, y añaden lo específico de cada pantalla en la raíz (`LoginCard`) o en `register/`.
- `LoginCard` compone tarjetas de glassmorphism (`GlassCard`), un botón degradado (`GradientButton`), campos controlados (`FormField`, `PasswordField`), la tarjeta de opciones (`FormRow`), el mensaje de error (`FormError`) y la zona del kitsune (`KitsuneSleepZone`).
- `LoginModal` muestra una experiencia dimensional del login mediante `createPortal`, con estrellas, partículas, anillos, un portal y el kitsune viajando por 5 dimensiones.
- La carpeta `kitsune/` anima a la mascota según la fase del hook `useKitsunePhase` (sleeping, waking, opening, portal).

Cada subcarpeta documenta con más detalle sus archivos, props, estados y dependencias externas.
