# Iconos (`icons/`)

Esta carpeta contiene todos los iconos y sprites en SVG del sistema de diseño.

## Archivos

### `Logo.tsx`
Logo animado de GoCachy. Renderiza un círculo exterior con rotación infinita, un anillo punteado, un halo radial y una marca central de estilo go. Acepta `size` (por defecto 72 px).

### `OkIcon.svg` / `OkIcon.tsx`
Icono de confirmación (check verde) usado por `StatusIcon` cuando un campo es válido.

### `FieldErrorIcon.tsx`
Mapa de iconos de error por campo: `name`, `username`, `email`, `pass`, `pass2`, `terms`. Cada icono está dibujado en línea SVG dentro de un registro `Record<FieldName, ReactNode>`. Se renderiza dentro de `ErrorBubble` y `StatusIcon`.

### `PixelKitsune.tsx`
Sprite pixel-art del kitsune (zorro dimensional). Admite poses `idle`, `type` y `happy` mediante el `prop` `pose`. Se usa en `LoadingModal`, `ErrorBubble`, `KitsuneSleepZone` y el `PortalEffect`.

### `PixelApple`, `PixelComputer`, `PixelPizza`
Iconos pixel-art decorativos (manzana, ordenador, pizza). La pizza se usa como elemento visual dentro del `PortalEffect` de la experiencia kitsune.

## Flujo de datos

Los iconos no tienen lógica de negocio. Reciben únicamente `size` o `field` y devuelven un `<svg>`. Su objetivo es mantener la identidad visual coherente entre login, registro y los efectos dimensionales.
