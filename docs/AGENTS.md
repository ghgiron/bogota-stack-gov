# Guía Operativa Opcional para Asistentes de Inteligencia Artificial (`docs/AGENTS.md`)

> **Recurso Opcional y Agnóstico a Herramientas:** Este repositorio puede desarrollarse, auditarse y desplegarse al 100 % con herramientas estándar (**Git**, **Node.js**, **npm**, **Biome** y cualquier editor de código) siguiendo [`CONTRIBUTING.md`](../CONTRIBUTING.md) y [`docs/HANDOFF.md`](./HANDOFF.md). Este documento es un **recurso autocontenido y opcional** para integrantes del equipo que decidan apoyar su trabajo con cualquier asistente de IA, sin depender de carpetas ocultas ni configuraciones propietarias de IDE (excluidas en [`.gitignore`](../.gitignore)).

---

## 1. Propósito de esta Guía Opcional

Cuando un integrante del equipo utiliza un asistente de programación con IA sobre el repositorio **`bogota-stack-gov`** (`https://github.com/ghgiron/bogota-stack-gov.git`), este documento define las reglas y verificaciones que impiden regresiones visuales, fallos de accesibilidad WCAG 2.2 AA para la ciudadanía o desincronización entre el código fuente y la documentación.

---

## 2. Flujo Operativo en 3 Fases (Pre-Edición → Durante-Edición → Post-Edición)

### Fase 1: Pasos Obligatorios PRE-EDICIÓN
1. **Planificación antes de cambios estructurales:**
   - Si el cambio afecta 3 o más archivos, crea nuevas rutas, modifica Server Actions (`src/lib/actions/cms.ts`), esquemas de Firestore, reglas de seguridad o tokens de diseño, presenta primero un plan conciso de archivos afectados y criterios de verificación antes de editar `src/`.
2. **Lectura Dual Obligatoria (Macro + Micro):**
   - **Capa Macro:** Consulta el documento correspondiente en `/docs/*` (ver Tabla Anti-Drift en la Sección 3).
   - **Capa Micro:** Lee el archivo `README.md` del directorio exacto dentro de `src/` que vas a editar (`src/app/README.md`, `src/app/admin/README.md`, `src/app/api/README.md`, `src/components/README.md`, `src/components/layout/README.md`, `src/components/guias/README.md`, `src/components/ui-kit/README.md`, `src/lib/README.md`, `src/lib/db/README.md`, `src/lib/firebase/README.md`, `src/lib/ai/README.md` o `src/types/README.md`).
3. **Referencia Obligatoria de Sistema de Diseño y Seguridad:**
   - **Para diseño, componentes, alertas, tablas y tokens (OBLIGATORIO antes de cualquier edición UI):** Revisa [`DESIGN_SYSTEM.md`](../DESIGN_SYSTEM.md), [`docs/DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) y [`/tokens.json`](../tokens.json). Nunca introduzcas cajas coloreadas decorativas ni tarjetas anidadas fuera del sistema de diseño.
   - **Para reglas de Cloud Firestore (`firestore.rules`):** Sigue estrictamente los 6 controles Red Team documentados en [`docs/SECURITY.md`](./SECURITY.md) y valida siempre en emulador local.

### Fase 2: Estándares Innegociables DURANTE LA EDICIÓN
1. **Fidelidad Terminológica y Lenguaje Claro:**
   - Distingue entre menciones generales/colectivas (*"al servicio de la ciudadanía"*) y referencias técnicas o al usuario final (*"el ciudadano"*, *"los ciudadanos"*, *"Wallet del ciudadano"*, *"Individual · Ciudadano"*, *"trámite para el ciudadano"*). En contextos técnicos, flujos, APIs, tablas y diagramas referidos al usuario final, usa siempre **"ciudadano"** / **"ciudadanos"** fiel a los anexos, sin sustituirlo artificialmente por *"ciudadanía"*. Usa la denominación **Alcaldía de Bogotá**.
2. **Disciplina Visual (Kit UI Bogotá — Máx. 3 colores + acento):**
   - Usa superficies neutras limpias (`#FFFFFF`, `#F8F9FA`, `#E5E7EB`, `#1E1E1E`), reserva **Rojo Bogotá (`#CC0E35`)** como acento institucional y limita los apoyos a un máximo de 3 colores sobrios (alineado con `/soluciones-compartidas/sdk-interop`). Evita tarjetas anidadas, badges multicolores y títulos inventados en cajas/callouts que no estén en el documento fuente.
   - Asegura separación vertical clara entre `<h2>`/`<h3>` y párrafos/listas (`prose` en `globals.css`), viñetas visibles, bloques `<code>`/`<pre>` estilizados, y diagramas completos sin prefijos `"Ilustración X"` ni `overflow-hidden` que los recorte.
3. **Protección del Bootstrap de Next.js 14 App Router:**
   - En [`src/app/layout.tsx`](../src/app/layout.tsx), **jamás** agregues una etiqueta `<head>` manual; utiliza la API `metadata`/`viewport` de Next.js.
   - En [`src/app/globals.css`](../src/app/globals.css), mantén siempre `@tailwind base;`, `@tailwind components;` y `@tailwind utilities;` en las líneas 1 a 3 sin `@import` externos previos.
   - Envuelve en `<Suspense>` todo componente cliente que invoque `useSearchParams()` para no romper el prerenderizado estático.
4. **Accesibilidad WCAG 2.2 Nivel AA y Biome A11y:**
   - Usa elementos nativos `<button type="button">` con texto visible o `aria-label` y área mínima de `44×44px` (`min-h-touch min-w-touch`).
   - Nunca coloques `tabIndex={0}` en elementos no interactivos (`<li>`, `<div>`, `<span>`).
   - No dejes etiquetas JSX vacías (`<strong></strong>`, `<span></span>`).
5. **Persistencia Híbrida e Invalidación de Caché:**
   - Toda mutación en [`src/lib/actions/cms.ts`](../src/lib/actions/cms.ts), [`src/lib/firebase/db.ts`](../src/lib/firebase/db.ts) o [`src/lib/firebase/normativa.ts`](../src/lib/firebase/normativa.ts) debe sanitizar objetos eliminando `undefined`, mantener sincronizado el fallback en memoria (`globalThis`), y disparar `revalidatePath()` en las rutas públicas y administrativas afectadas.

### Fase 3: Verificación y Sincronización POST-EDICIÓN
1. **Ejecución de Verificaciones Terminables (*Single-Shot*):**
   ```bash
   npx tsc --noEmit
   npm run lint
   ```
   *(Si modificaste rutas, Server Actions o layouts, ejecuta también `npm run build`).*
2. **Actualización Anti-Drift (Mismo Cambio):**
   - Si tu cambio alteró firmas exportadas, añadió un componente, cerró una deuda `DT-*` o creó una ruta, actualiza el `src/**/README.md` de esa carpeta y el documento correspondiente en `/docs/*`.
3. **Higiene Git y Secretos:**
   - Revisa `git status --short` antes de confirmar cambios. Nunca confirmes `.env.local`, llaves privadas ni configuraciones locales de IDEs/IA.

---

## 3. Matriz de Sincronización Anti-Drift (Qué Documentos Actualizar según el Cambio)

| Si modificas archivos en... | Debes actualizar en Capa Micro | Debes actualizar en Capa Macro (`/docs/*`) |
|---|---|---|
| `src/app/**` (Nuevas páginas, rutas o layouts) | [`src/app/README.md`](../src/app/README.md) (y [`src/app/admin/README.md`](../src/app/admin/README.md) si es CMS) | [`/docs/PRD.md`](./PRD.md), [`/docs/UX_FLOWS.md`](./UX_FLOWS.md) y [`/docs/HANDOFF.md`](./HANDOFF.md) |
| `src/app/api/**` (Route Handlers REST / Streaming) | [`src/app/api/README.md`](../src/app/api/README.md) | [`/docs/ARCHITECTURE.md`](./ARCHITECTURE.md) y [`/docs/SECURITY.md`](./SECURITY.md) |
| `src/components/**` (Componentes UI, CMS, simuladores) | [`src/components/README.md`](../src/components/README.md) + el `README.md` del subpaquete (`layout`, `guias`, `ui-kit`) | [`/docs/COMPONENTS.md`](./COMPONENTS.md) y [`/docs/UX_FLOWS.md`](./UX_FLOWS.md) |
| `tailwind.config.ts` o `src/app/globals.css` (Colores, fuentes, radios) | [`src/README.md`](../src/README.md) | **[`/tokens.json`](../tokens.json)** y [`/docs/DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) |
| `src/lib/actions/**`, `src/lib/firebase/**` o `src/lib/db/**` | [`src/lib/README.md`](../src/lib/README.md), [`src/lib/firebase/README.md`](../src/lib/firebase/README.md) y [`src/lib/db/README.md`](../src/lib/db/README.md) | [`/docs/ARCHITECTURE.md`](./ARCHITECTURE.md) y [`/docs/SECURITY.md`](./SECURITY.md) |
| `src/lib/ai/**` o `src/lib/services/**` (Prompts y Gemini) | [`src/lib/ai/README.md`](../src/lib/ai/README.md) y [`src/lib/README.md`](../src/lib/README.md) | [`/docs/ARCHITECTURE.md`](./ARCHITECTURE.md) y [`/docs/PRD.md`](./PRD.md) |
| `src/types/**` (`cms.ts`, `guide.ts`, `tramites.ts`) | [`src/types/README.md`](../src/types/README.md) | [`/docs/ARCHITECTURE.md`](./ARCHITECTURE.md) |
| `firestore.rules`, `middleware.ts`, `.env.example` o `vercel.json` | [`README.md`](../README.md) (Raíz) | [`/docs/SECURITY.md`](./SECURITY.md) y cierre de `DT-01`/`DT-02` en [`/docs/PRD.md`](./PRD.md) |
| `vitest.config.ts`, `playwright.config.ts` o `src/**/*.test.ts` | `README.md` del módulo probado (sección `## Verificación`) | [`/docs/TESTING.md`](./TESTING.md) y cierre de `DT-09`/`DT-10` en [`/docs/PRD.md`](./PRD.md) |
