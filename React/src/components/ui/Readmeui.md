# Componentes de Interfaz (`ui/`)

Esta carpeta contiene los bloques de construcción visual compartidos entre login y registro.

## Archivos

### `GlassCard.tsx`
Tarjeta con efecto glassmorphism (borde translúcido, desenfoque, sombra profunda y animación de entrada). Contenedor principal de `LoginCard` y de otros paneles de autenticación.

### `GradientBar.tsx`
Barra de degradado superior con animación de desplazamiento de izquierda a derecha. Se usa como elemento decorativo en la parte superior de la tarjeta de login.

### `GradientButton.tsx`
Botón con degradado azul-verde, brillo al pasar el ratón y estado `disabled`. Acepta los atributos nativos de un botón HTML y se usa como botón principal de envío en `LoginCard`.

### `AuthLogo.tsx`
Logo animado de GoCachy con halo, anillo y marca central. Recibe un `size` opcional (por defecto 72 px). Se usa en el encabezado del login.

### `FormField.tsx`
Campo de formulario del registro con soporte para contraseña visible/oculta, icono de estado y burbuja de error. Recibe props de validación (`hasError`, `isValid`) y control de errores abiertos (`openError`, `onOpenError`).

### `ErrorBubble.tsx`
Burbuja de error flotante con el `PixelKitsune`, un `FieldErrorIcon` y un mensaje. Se cierra con un botón "×" y llama al `onClose` del padre.

### `KitsuneErrorIcon.tsx`
Icono de kitsune enojado/fruncido usado dentro de `FormError` y `ErrorBubble`.

### `StatusIcon.tsx`
Icono de estado al lado de cada campo: muestra `FieldErrorIcon` si hay error, `OkIcon` si es válido, o nada si aún no se ha interactuado.

## Flujo de datos

`StatusIcon` y `ErrorBubble` dependen del tipo `FieldName` de `../../types/form` para saber qué campo están validando. `FormField` es el puente entre el input nativo y estos indicadores visuales.
