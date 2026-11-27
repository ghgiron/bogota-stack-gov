# Paquete de Infraestructura y Servicios (`src/lib`)

## Visión General
Centraliza las Server Actions del CMS, la persistencia en Cloud Firestore, los servicios de inteligencia artificial y las utilidades transversales de **Bogotá Stack** (Alcaldía de Bogotá).

## Interfaz
- `[actions/cms.ts:listarGuias, obtenerGuiaPorId, guardarGuia, cambiarEstadoGuia, eliminarGuia, listarComponentes, obtenerComponentePorId, guardarComponente, cambiarEstadoComponente, eliminarComponente, listarApis, obtenerApiPorId, guardarApi, cambiarEstadoApi, eliminarApi, obtenerDatosDashboardCms]`: Server Actions CRUD sobre las colecciones `guias`, `componentes_ui` y `apis_distritales` con `revalidatePath()` y respaldo controlado en memoria local.
- `[utils.ts:cn]`: Utilidad que combina `clsx` y `tailwind-merge`.
- `[data/buildingBlocksData.ts:BUILDING_BLOCKS_CATALOG]`: Catálogo base de soluciones compartidas distritales.
- `[services/aiPredictorService.ts:calculateIaiScore, generatePredictiveBlueprint]`: Motor de cálculo del Índice de Adopción e Integración (`IAI`) y generación de planos de arquitectura.
- `[db/*]`: Abstracción de repositorios y stores en memoria (ver [`src/lib/db/README.md`](./db/README.md)).
- `[firebase/*]`: Inicialización de Firebase Admin/Client y motores de consulta (ver [`src/lib/firebase/README.md`](./firebase/README.md)).
- `[ai/*]`: Integración con Google Gemini (ver [`src/lib/ai/README.md`](./ai/README.md)).

## Invariantes
- Ningún módulo que importe `firebase-admin` (`src/lib/firebase/admin.ts`) puede ser importado directamente en componentes `"use client"` sin mediación de Server Actions (`"use server"`).
- Toda mutación en `src/lib/actions/cms.ts` revalida `/admin/dashboard`, `/admin/guias`, `/guias-de-vinculacion`, `/kit-ui` y `/soluciones-compartidas`.

## Efectos Secundarios
- Operaciones de lectura/escritura en Cloud Firestore e invalidación de caché ISR/SSR de Next.js.

## Verificación
- Verificación de tipos y compilación: `npx tsc --noEmit && npm run build`
