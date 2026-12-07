# Efectos dimensionales del Kitsune (`kitsune/`)

Esta carpeta contiene la experiencia visual "Kitsune": una mascota pixel-art que duerme, despierta, abre un portal dimensional y transporta al usuario tras el login.

## Archivos

### `KitsuneSleepZone.tsx`
Contenedor principal del efecto. Muestra el kitsune con sus estados `sleeping`, `waking`, `opening` y `portal`. Cambia la sombra, el texto de estado y muestra u oculta la máscara "zzZ". Recibe el `prop` `phase` (`KitsunePhase`).

### `SleepMask.tsx`
Máscara de sueño con el texto "zzZ". Acepta `disappearing` para ocultarse con una animación de salida cuando el kitsune despierta.

### `PortalEffect.tsx`
Efecto de portal dimensional con anillos giratorios, núcleo radiante y una pizza flotante en el centro. Se activa con el `prop` `open`.

### `ZzzBubbles.tsx`
Burbujas flotantes "z Z Z" que aparecen sobre el kitsune mientras duerme. Cada letra tiene su propia animación de flotación y retraso.

## Flujo de datos

`KitsuneSleepZone` orquesta a los otros tres. `LoginCard` pasa el `phase` obtenido del hook `useKitsunePhase` (ubicado en `src/hooks`). Cuando la fase llega a `portal`, el kitsune cambia a la pose `happy` y el portal se abre.

## Estados (`KitsunePhase`)

- `sleeping`: kitsune dormido, sombra amplia, "zzZ durmiendo..."
- `waking`: animación de despertar, "¡El kitsune abre los ojos!"
- `opening`: portal se abre, "Abriendo portal dimensional..."
- `portal`: portal abierto, kitsune feliz, "Portal abierto — ¡Viajando!"
