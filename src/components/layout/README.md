# Paquete de Estructura Institucional (`src/components/layout`)

## Visión General
Provee el marco estructural persistente, responsivo y accesible de todas las páginas públicas de **Bogotá Stack**: el enlace de salto accesible por teclado (`SkipToContent`), el encabezado oficial simplificado (`Header` / `HeaderBogota`), el panel desplegable de accesibilidad WCAG 2.2 AA (`AccessibilityPanel`), el buscador global modal (`GlobalSearchModal`) y el pie de página distrital (`FooterBogota`).

## Interfaz
- `[SkipToContent.tsx:SkipToContent]`: Enlace `<a href="#main-content">` con `sr-only focus:not-sr-only`, visible en posición fija al recibir foco con `Tab` para saltar directamente al contenido principal.
- `[HeaderBogota.tsx:HeaderBogota]` y `[Header.tsx:Header]`:
  - Barra única de navegación principal (sin barra superior redundante) con el logotipo oficial ampliado de **BOGOTÁ** y los 5 enlaces de navegación (`Empezar`, `Guías de Vinculación`, `Soluciones Compartidas`, `Kit UI`, `IA Distrital`) alineados inmediatamente a la izquierda desde el breakpoint `xl:` (`1280px`).
  - Por debajo de `xl:`, oculta la navegación horizontal y expone un botón de menú hamburguesa (`44×44px`, `aria-expanded`, `aria-controls`) que despliega instantáneamente la navegación móvil (`max-h-[calc(100dvh-4.5rem)]`) con cierre por `Escape`, cambio de ruta o ampliación a escritorio.
  - A la derecha agrupa el buscador adaptable (`⌘K` / `Ctrl+K`) y el disparador del `AccessibilityPanel`.
- `[AccessibilityPanel.tsx:AccessibilityPanel]`: Panel desplegable activable por clic o atajo global `Alt + A` (cierre con `Escape` devolviendo el foco al disparador) conectado a `ThemeAccessibilityProvider` con 6 controles persistentes en `localStorage`:
  1. Selector de tema (`Claro` | `Oscuro` | `Alto Contraste` monocromático `#000000` / `#FFFFFF` / `#FFD600`).
  2. Escala de tamaño de fuente raíz (`90%`, `100%`, `115%`, `130%`).
  3. Resaltado de foco (`3px solid`) y subrayado de enlaces (`html.a11y-focus-links`).
  4. Espaciado de lectura (`line-height: 1.8`, `letter-spacing: 0.04em`, `html.a11y-reading-spacing`).
  5. Reducir movimiento (`html.a11y-reduce-motion`).
  6. Restablecer valores por defecto.
- `[GlobalSearchModal.tsx:GlobalSearchModal]`: Diálogo nativo `<dialog>` abierto mediante `showModal()`, atajo global `⌘K` / `Ctrl+K`, navegación por flechas (`↑`/`↓`), `Enter` y cierre ligero accesible (`closedby="any"`).
- `[FooterBogota.tsx:FooterBogota]`: Pie de página neutro adaptable a modo claro y oscuro con entrada sutil (`ScrollReveal`), enlaces internos del ecosistema y correo oficial unificado `bogotastack@alcaldiabogota.gov.co`.

## Invariantes
- `[SkipToContent.tsx:SkipToContent]`: Debe renderizarse siempre como el primer hijo dentro de `<body>` en `src/app/layout.tsx`.
- `[GlobalSearchModal.tsx:GlobalSearchModal]`: Opera exclusivamente con `<dialog>` nativo sin `role="dialog"` ni `aria-modal` redundantes, garantizando foco atrapado y `overscroll-behavior: contain`.
- `[AccessibilityPanel.tsx:AccessibilityPanel]`: Sincroniza preferencias entre pestañas (`storage`) y centraliza anuncios de cambio en una única región `aria-live="polite"` dentro de `ThemeAccessibilityProvider`; el script síncrono en `<head>` evita FOUC antes de la hidratación.

## Efectos Secundarios
- `[ThemeAccessibilityProvider.tsx]`: Actualiza clases en `document.documentElement` (`dark`, `high-contrast`, `a11y-*`), `document.documentElement.style.fontSize`, `<meta name="color-scheme">` y `localStorage` (`bogota-stack-a11y-v1`).
- `[HeaderBogota.tsx]`: Escucha atajos globales `⌘K` / `Ctrl+K`, `Escape` y `matchMedia("(min-width: 1280px)")`.
- `[GlobalSearchModal.tsx]`: Invocación imperativa de `HTMLDialogElement.prototype.showModal()` y `close()`, más navegación programática con `useRouter()`.

## Verificación
- Verificación de tipos y compilación: `npx tsc --noEmit && npm run build`
