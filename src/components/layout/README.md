# Paquete de Estructura Institucional (`src/components/layout`)

## Visión General
Provee el marco estructural persistente y sobrio (regla 90/10) de todas las páginas públicas de **Bogotá Stack**: el enlace de salto accesible por teclado (`SkipToContent`), el encabezado oficial simplificado (`Header` / `HeaderBogota`), el buscador global modal (`GlobalSearchModal`) y el pie de página distrital (`FooterBogota`).

## Interfaz
- `[SkipToContent.tsx:SkipToContent]`: Enlace `<a href="#main-content" className="skip-link">` oculto visualmente hasta recibir foco con `Tab`, permitiendo a la ciudadanía y equipos técnicos saltar directamente al contenido principal.
- `[HeaderBogota.tsx:HeaderBogota]` y `[Header.tsx:Header]`:
  - Barra superior institucional minimalista con el texto oficial `ALCALDÍA DE BOGOTÁ` y un único conmutador de `Alto Contraste` (`aria-pressed`).
  - Barra de navegación principal con identidad Bogotá Stack, enlaces directos a los módulos (`Empezar`, `Guías de Vinculación`, `Soluciones Compartidas`, `Kit UI`, `IA Distrital`), disparador compacto `Buscar... ⌘K` y menú móvil responsivo.
- `[GlobalSearchModal.tsx:GlobalSearchModal]`: Diálogo nativo `<dialog>` abierto mediante `showModal()`, atajo global `⌘K` / `Ctrl+K`, navegación por flechas (`↑`/`↓`), `Enter` y cierre ligero accesible (`closedby="any"`).
- `[FooterBogota.tsx:FooterBogota]`: Pie de página neutro (`#F8F9FA`) con enlaces internos del ecosistema y correo oficial unificado `bogotastack@alcaldiabogota.co`.

## Invariantes
- `[SkipToContent.tsx:SkipToContent]`: Debe renderizarse siempre como el primer hijo dentro de `<body>` en `src/app/layout.tsx`.
- `[GlobalSearchModal.tsx:GlobalSearchModal]`: Opera exclusivamente con `<dialog>` nativo sin `role="dialog"` ni `aria-modal` redundantes, garantizando foco atrapado y `overscroll-behavior: contain`.
- `[HeaderBogota.tsx:HeaderBogota]`: El modo de alto contraste alterna la clase `high-contrast` sobre `document.documentElement` sin alterar tamaños de fuente raíz que puedan desbordar el layout.

## Efectos Secundarios
- `[HeaderBogota.tsx]`: Alternancia de `document.documentElement.classList.toggle("high-contrast")` y escucha del atajo global de teclado `⌘K` / `Ctrl+K`.
- `[GlobalSearchModal.tsx]`: Invocación imperativa de `HTMLDialogElement.prototype.showModal()` y `close()`, más navegación programática con `useRouter()`.

## Verificación
- Verificación de tipos y compilación: `npx tsc --noEmit && npm run build`
