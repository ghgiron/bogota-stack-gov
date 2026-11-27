# Paquete Raíz de Código Fuente (`src/`)

## Visión General
Contiene la totalidad del código fuente de **Bogotá Stack** bajo la convención de directorio `src/` de Next.js 14 App Router. Se organiza en cuatro capas estrictamente desacopladas: enrutamiento y controladores de vista (`src/app`), componentes visuales y de dominio (`src/components`), servicios de infraestructura, persistencia e inteligencia artificial (`src/lib`), y contratos de tipos TypeScript (`src/types`).

## Interfaz
- `[app/layout.tsx:RootLayout]`: Layout raíz en español (`lang="es"`) que inyecta variables tipográficas (`--font-work-sans`, `--font-montserrat`), hoja de iconos *Material Symbols Outlined*, `SkipToContent`, `HeaderBogota` y `FooterBogota`.
- `[components/*]`: 15 subpaquetes de componentes React Server y Client (`"use client"`) consumidos por las páginas de `src/app/`.
- `[lib/firebase/db.ts:getGuias, getGuiaBySlug, createGuia, updateGuia, deleteGuia]`: Motor híbrido CRUD de Guías de Vinculación (Firestore Admin + fallback en memoria).
- `[lib/firebase/normativa.ts:getNormativas]`: Consulta pública e hidratación híbrida del Repositorio Normativo.
- `[lib/ai/gemini.ts:generateDistritalChatStream]`: Motor de streaming conversacional con Google Gemini (`gemini-1.5-flash`) y contingencia simulada.
- `[lib/services/aiPredictorService.ts:calculateIaiScore, generatePredictiveBlueprint]`: Calculador oficial del Índice de Adopción e Integración (`IAI = 0.30N + 0.25T + 0.20S + 0.15D + 0.10O`) y generador de planos arquitectónicos.
- `[types/guide.ts:GuiaVinculacion, ContentBlock, normalizeGuia]`: Modelo canónico del CMS de guías y normalizador bidireccional español/inglés.

## Invariantes
- `[tsconfig.json:paths]`: Todo import transversal dentro de `src/` debe usar el alias `@/*` mapeado a `./src/*`.
- `[app/globals.css]`: Las tres primeras líneas deben ser exclusivamente `@tailwind base;`, `@tailwind components;` y `@tailwind utilities;` sin directivas `@import` previas que corrompan el chunking de PostCSS en Next.js.
- `[app/layout.tsx:RootLayout]`: Jamás insertar una etiqueta `<head>` manual dentro de `RootLayout` en App Router para no romper la inyección del script de bootstrap de React Server Components (`main-app.js`).

## Efectos Secundarios
- `[lib/firebase/*]`: Lectura y escritura sobre las colecciones `guias` y `normativas` en Cloud Firestore cuando `isFirebaseAdminConfigured` es `true`, o mutación de stores en memoria (`globalThis`) cuando opera en modo contingencia.
- `[lib/ai/gemini.ts]`: Peticiones HTTPS salientes hacia la API de Google Generative AI cuando `GEMINI_API_KEY` está configurada en el servidor.

## Verificación
- Verificación de tipos: `npx tsc --noEmit`
- Verificación de linter y reglas A11y: `npm run lint`
- Compilación integral: `npm run build`
