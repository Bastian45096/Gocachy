# Componentes sueltos (`components/` raíz)

Los archivos `LoginCard.tsx` y `LoginModal.tsx` viven directamente en la raíz de `components/` y no están dentro de una subcarpeta.

## `LoginCard.tsx`
Tarjeta de inicio de sesión. Gestiona el estado de `email`, `pass` y `error`. Valida que ambos campos no estén vacíos al enviar y llama a `startSequence()` de `useKitsunePhase` para iniciar la animación dimensional. Renderiza `GlassCard`, `GradientBar`, `AuthLogo`, `FormField`, `PasswordField`, `FormRow`, `FormError`, `KitsuneSleepZone`, `GradientButton` y `LoadingModal`.

## `LoginModal.tsx`
Nota: `LoginCard.tsx` importa `LoadingModal` desde `./LoginModal`, aunque el archivo real del modal de carga está en `./register/LoadingModal.tsx`. El archivo `LoginModal.tsx` define el portal de carga con dimensiones, estrellas, anillos y el kitsune viajando.
