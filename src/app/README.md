# Paquete App Router (`src/app`)

## Visión General
Define las rutas estáticas (`○`) y dinámicas (`ƒ`) de **Bogotá Stack** en Next.js 14 App Router bajo diseño editorial limpio (90/10) y lenguaje claro orientado a entidades distritales y a la ciudadanía (`/`, `/empezar`, `/guias-de-vinculacion/*`, `/soluciones-compartidas/*`, `/kit-ui/*`, `/ia-distrital/*`), además del backoffice (`/admin/*`) y las rutas de API (`/api/*`).

## Interfaz
- `[layout.tsx:RootLayout, metadata, viewport]`: Estructura HTML global con fuentes `Montserrat` y `Work_Sans`, `SkipToContent`, `HeaderBogota`, `<main id="main-content">` y `FooterBogota`.
- `[page.tsx:HomePage]`: Portada editorial limpia con Hero (`Montserrat Bold`, subtítulo de 2 líneas y 2 CTAs: `Empezar integración` y `Explorar Kit UI`), franja horizontal sobria de métricas (`40+ Entidades`, `1.326 Trámites`, `34 Acuerdos`) y grilla 2×2 de módulos (`Guías y Normativa`, `Soluciones Compartidas`, `Kit UI Bogotá`, `IA Distrital`).
- `[empezar/page.tsx:EmpezarPage]`: Ruta de vinculación en 4 pasos sobre lectura continua y soporte unificado `bogotastack@alcaldiabogota.co`.
- `[guias-de-vinculacion/page.tsx]` y subrutas (`[slug]`, `diseno-y-usabilidad`, `lenguaje-claro`, `autenticacion`): Layout de documentación de 3 columnas en escritorio (árbol jerárquico izquierdo, lectura editorial continua con tablas limpias en el centro e índice `En esta página` pegajoso a la derecha).
- `[soluciones-compartidas/page.tsx]` y subrutas (`bb-payment`, `autenticacion`, `bb-messaging`, `bb-pki`, `bb-consent`, `sdk-interop`, `apis`): Especificaciones técnicas sobrias con tablas de endpoints REST, códigos de error HTTP y ejemplos `cURL` / `TypeScript` copiables.
- `[kit-ui/layout.tsx]` y subrutas (`colores`, `tipografia`, `espaciados`, `bordes`, `iconos`, `componentes/*`): Documentación viva de tokens y componentes del Kit UI Bogotá.
- `[ia-distrital/page.tsx]` e `[ia-distrital/recomendador/page.tsx]`: Página ejecutiva en 4 bloques concisos (Hero con único CTA, grilla 2×2 de fuentes oficiales RAG Distrital, tabla de Gobernanza y Protección de Datos Ley 1581, y Ruta de Adopción en 4 pasos) conectada al recomendador de arquitectura.

## Invariantes
- `[layout.tsx:RootLayout]`: Nunca incluir una etiqueta `<head>` manual en `RootLayout` (delega el hoisting de hojas de estilo a React 18 `precedence="default"`) y preservar `<main id="main-content" tabIndex={-1}>`.
- `[globals.css]`: Las primeras tres líneas deben ser estrictamente `@tailwind base;`, `@tailwind components;` y `@tailwind utilities;`.
- `[guias-de-vinculacion/[slug]/page.tsx]`: Toda guía consultada por ruta pública se normaliza mediante `normalizeGuia()` antes de renderizar sus bloques.

## Efectos Secundarios
- Lectura SSR desde Cloud Firestore Admin SDK con respaldo determinista en memoria mediante `getGuias()`, `getGuiaBySlug()` y `getNormativas()`.

## Verificación
- Compilación de producción y verificación de tipos: `npx tsc --noEmit && npm run build`
