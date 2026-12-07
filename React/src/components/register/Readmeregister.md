# Pantalla de Registro (`register/`)

Esta carpeta contiene los componentes exclusivos del formulario de creación de cuenta.

## Archivos

### `TermsCheckbox.tsx`
Checkbox de aceptación de términos y privacidad. Renderiza dos enlaces (`/terms`) y un `ErrorBubble` si hay error en este campo. Recibe `checked`, `hasError`, `errorMessage`, `openError`, `onOpenError`, `onChange`, `onBlur` y `onFocus`.

### `ProgressSteps.tsx`
Indicador de progreso de dos pasos: "Perfil" y "Seguridad". El paso activo se resalta con color azul y el completado con una marca de verificación. Recibe el `prop` `step` (`Step` del módulo `types/form`).

### `PasswordStrength.tsx`
Indicador de fuerza de contraseña con tres barras y una etiqueta de texto ("Seguridad: ..."). Llama a `strengthOf` desde `../../utils/passwordStrength` y muestra la etiqueta correspondiente de `STRENGTH_LABELS`.

### `LoadingModal.tsx`
Modal de carga con efectos dimensionales (usado también por el login). Muestra un portal, estrellas, partículas, barras de progreso y el kitsune viajando por 5 dimensiones. Se renderiza mediante `createPortal` en `document.body`.

## Flujo de datos

Estos componentes reciben sus datos desde el componente padre de registro (no incluido en `components/`). `PasswordStrength` depende de `../../utils/passwordStrength` para calcular la fuerza de la contraseña. `LoadingModal` es compartido con el flujo de login y se cierra automáticamente tras 4.8 segundos de animación.
