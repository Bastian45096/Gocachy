# Formularios (`forms/`)

Esta carpeta contiene los componentes de formulario que usa la pantalla de registro y el tarjeta de login.

## Archivos

### `FormField.tsx`
Campo de entrada reutilizable. Renderiza una etiqueta (`label`), un `<input>` con estilo de vidrio (glassmorphism) y acepta un `addon` opcional dentro del wrap (por ejemplo, el botón "ver/ocultar" del campo de contraseña). Usa `useId()` para generar IDs únicos y evitar colisiones de accesibilidad entre campos del registro y del login.

### `PasswordField.tsx`
Campo de contraseña con botón de alternancia para mostrar u ocultar el texto (`ver` / `ocultar`). Delega el renderizado del input en `FormField` y mantiene su propio estado de visibilidad con `useState`.

### `FormRow.tsx`
Fila secundaria del login. Muestra un checkbox "Recordarme" y un enlace "¿Olvidaste tu clave?". Solo se usa dentro de `LoginCard`.

### `FormError.tsx`
Bandeja de error flotante con animación de sacudida. Renderiza el `KitsuneErrorIcon` junto con el mensaje de error. Se usa en `LoginCard` cuando el correo o la contraseña son incorrectos.

## Flujo de datos

`LoginCard` y la pantalla de registro envían `value` y `onChange` a estos componentes. `FormField` notifica al padre cada cambio y también informa eventos de `onFocus`, `onBlur` y `onChange` por campo si se pasa `onFieldChange`, `onFieldBlur` y `onFieldFocus` (heredados del tipo `FieldName` del módulo `types/form`).
