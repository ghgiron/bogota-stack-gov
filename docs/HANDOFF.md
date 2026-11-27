# Guía de Entrega (Handoff) y Plan de Continuidad para el Equipo (`docs/HANDOFF.md`)

> **Proyecto:** Bogotá Stack — Plataforma B2G de Estandarización Digital y Servicios a la Ciudadanía  
> **Entidades y Equipos:** Alcaldía de Bogotá · Unión Temporal (UT) del Portal Transaccional de Bogotá  
> **Entorno de Despliegue:** [https://bogota-stack-gov.vercel.app](https://bogota-stack-gov.vercel.app)  
> **Neutralidad de Herramientas:** Todo el flujo descrito en esta guía se ejecuta con herramientas estándar (**Git**, **Node.js**, **npm**, **Firebase CLI** y cualquier editor/IDE). Las carpetas locales de IDEs y asistentes de IA están excluidas en [`.gitignore`](../.gitignore). [`docs/AGENTS.md`](./AGENTS.md) es un recurso estrictamente **opcional**.  
> **Fecha de Corte Documental:** 27 de noviembre de 2026

---

## 1. Referencia Exacta del Repositorio Oficial de Código Fuente

Para que el equipo de ingeniería, diseño UX/UI y arquitectura continúe el desarrollo sin fricciones, toda la base de código y documentación se encuentra centralizada en el siguiente repositorio Git:

| Atributo | Valor Oficial Verificado |
|---|---|
| **URL del Repositorio (HTTPS)** | **`https://github.com/ghgiron/bogota-stack-gov.git`** |
| **URL Web GitHub** | **[https://github.com/ghgiron/bogota-stack-gov](https://github.com/ghgiron/bogota-stack-gov)** |
| **URL SSH (para desarrolladores con llave SSH)** | `git@github.com:ghgiron/bogota-stack-gov.git` |
| **Rama Principal de Integración** | `main` |
| **Versión Entregada** | Refactorización editorial 90/10 Kit UI Bogotá + CMS Integral en Cloud Firestore (`/admin`) + Documentación de Transferencia |
| **Rutas y Componentes Verificados** | **50 rutas App Router** (46 páginas + 4 API routes; 49 entradas de compilación en `next build`) · **104 componentes React** · `0` errores TypeScript |
| **Plataforma de Despliegue Configurada** | Vercel (`vercel.json` con cabeceras HSTS/Seguridad) / Firebase App Hosting compatible |

---

## 2. Guía Paso a Paso de Onboarding para Nuevos Desarrolladores

### Paso 1: Clonación e Instalación
```bash
# 1. Clonar el repositorio oficial desde GitHub
git clone https://github.com/ghgiron/bogota-stack-gov.git
cd bogota-stack-gov

# 2. Verificar versión de Node.js (Requerido: Node.js >= 20.x)
node -v

# 3. Instalar dependencias exactas desde package-lock.json
npm ci
```

### Paso 2: Configuración de Variables de Entorno (`.env.local`)
```bash
cp .env.example .env.local
```
Edita `.env.local` según el modo en que vayas a trabajar:
- **Modo A — Desarrollo Local Rápido (Sin credenciales externas):** No necesitas rellenar llaves reales para levantar la interfaz y probar todos los flujos. Gracias al **Patrón Repositorio Híbrido** ([`src/lib/actions/cms.ts`](../src/lib/actions/cms.ts), [`src/lib/firebase/db.ts`](../src/lib/firebase/db.ts), [`src/lib/firebase/normativa.ts`](../src/lib/firebase/normativa.ts)) y al **Motor de Streaming Simulado** ([`src/lib/ai/gemini.ts`](../src/lib/ai/gemini.ts)), el sistema detecta automáticamente la ausencia de credenciales y opera con las semillas oficiales en memoria (`globalThis`).
- **Modo B — Conectado a Cloud Firestore y Google Gemini Real:**
  1. Solicita al líder técnico de la **Alcaldía de Bogotá** las credenciales del proyecto Firebase (`NEXT_PUBLIC_FIREBASE_*`, `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` y `FIREBASE_PRIVATE_KEY`) y verifica que la API de Cloud Firestore esté habilitada en Google Cloud Console.
  2. Asigna una llave de Google AI Studio en `GEMINI_API_KEY` para activar la inferencia real con `gemini-1.5-flash` en `POST /api/chat`.

### Paso 3: Arranque y Verificación Local
```bash
# Iniciar servidor de desarrollo en http://localhost:3000
npm run dev

# En otra terminal, verificar tipos y compilación (comandos single-shot)
npx tsc --noEmit
npm run lint
npm run build
```

---

## 3. Mapa de Rutas Activas vs. Rutas Legacy (Guía de Navegación del Código)

La siguiente tabla indica al equipo cuáles son las **rutas canónicas activas** (enlazadas desde [`src/components/layout/HeaderBogota.tsx`](../src/components/layout/HeaderBogota.tsx)) y cuáles son **rutas o componentes legacy** programados para redirección/limpieza (`DT-05` y `DT-06`):

| Dominio Funcional | ✅ Ruta / Componente Canónico Activo (Mantener y Evolucionar) | ⚠️ Ruta / Componente Legacy o Duplicado (Redirigir / Depurar en Sprint P1) |
|---|---|---|
| **Encabezado Global** | [`src/components/layout/HeaderBogota.tsx`](../src/components/layout/HeaderBogota.tsx) + [`GlobalSearchModal.tsx`](../src/components/layout/GlobalSearchModal.tsx) | `src/components/HeaderBogota.tsx` y `src/components/MegamenuDropdown.tsx` (en raíz de `src/components/`) |
| **Portal Principal** | `/` ([`src/app/page.tsx`](../src/app/page.tsx)) | — |
| **Ruta de Inducción** | `/empezar` ([`src/app/empezar/page.tsx`](../src/app/empezar/page.tsx)) | — |
| **Guías de Vinculación y Normativa** | `/guias-de-vinculacion`, `/guias-de-vinculacion/[slug]`, `/integracion-distrital`, `/diseno-y-usabilidad`, `/lenguaje-claro` | — |
| **Guía 2.3 Identidad Digital y B-Wallet** | `/guias-de-vinculacion/autenticacion` ([`src/app/guias-de-vinculacion/autenticacion/page.tsx`](../src/app/guias-de-vinculacion/autenticacion/page.tsx)) | `/guias-de-vinculacion/vinculacion-autenticacion` (ruta puente de compatibilidad) |
| **Soluciones Compartidas (*Building Blocks*)** | `/soluciones-compartidas`, `/[slug]` (`bb-payment`), `/apis` (conectada en vivo al CMS), `/autenticacion`, `/bb-consent`, `/bb-messaging`, `/bb-pki`, `/sdk-interop` y `/developer/building-blocks/[slug]` | `/developer-kit/*` (`src/app/developer-kit/*`) |
| **Kit UI Bogotá (Sistema de Diseño)** | `/kit-ui/*` (`colores`, `tipografia`, `espaciados`, `bordes`, `iconos`, `componentes/botones`, `colapsables`, `dropdowns`, `inputs`, `radio`) | `/libreria-ui/*` (`src/app/libreria-ui/*`) |
| **IA Distrital y Recomendador** | `/ia-distrital` y `/ia-distrital/recomendador` | — |
| **CMS Integral Alcaldía de Bogotá** | `/admin/dashboard` (`?tab=resumen\|componentes\|apis`), `/admin/guias`, `/admin/guias/nueva`, `/admin/guias/[id]` (`src/components/admin/cms/*` + `src/components/admin/guias/*` + `src/lib/actions/cms.ts`) | `src/components/admin/GuideEditor.tsx` y `src/components/admin/GuidesDataGrid.tsx` |

---

## 4. Plan de Continuidad Ejecutable por Sprints (Hoja de Ruta para el Equipo)

Antes de iniciar el **Sprint P0**, el líder técnico debe crear una rama de respaldo inmutable:
```bash
git branch backup/pre-sprint-p0
```

### 🔴 Sprint P0 — Seguridad Crítica, Reglas Firestore y Limpieza de Linter (1 a 2 días)
1. **Cerrar `DT-02` (`firestore.rules`):**
   - Crear `firestore.rules` en la raíz a partir de la especificación endurecida de [`/docs/SECURITY.md`](./SECURITY.md) (Sección 2), cubriendo las 4 colecciones (`guias`, `componentes_ui`, `apis_distritales`, `normativas`).
   - Validar con `npx firebase-tools deploy --only firestore:rules --dry-run` (y pruebas en emulador con `@firebase/rules-unit-testing`) y habilitar Cloud Firestore API + permisos IAM de la cuenta de servicio en Google Cloud.
2. **Cerrar `DT-01` (Autenticación en `/admin/*` y Server Actions):**
   - Implementar `src/middleware.ts` para proteger `/admin/:path*` y las escrituras en `/api/guides/:path*`.
   - Añadir verificación de sesión autenticada con rol `admin_distrital` al inicio de las Server Actions en [`src/lib/actions/cms.ts`](../src/lib/actions/cms.ts) y [`src/app/admin/guias/actions.ts`](../src/app/admin/guias/actions.ts).
3. **Cerrar `DT-03` (Linter Biome y A11y al 100 % en verde):**
   - En [`src/components/guias/identity/Kyc4StepsWizard.tsx`](../src/components/guias/identity/Kyc4StepsWizard.tsx), reemplazar los `<li tabIndex={0}>` por `<button type="button">` semánticos dentro de cada `<li>`.
   - Corregir las etiquetas JSX vacías en [`src/app/kit-ui/iconos/page.tsx`](../src/app/kit-ui/iconos/page.tsx) y [`SplitScreenSandbox.tsx`](../src/components/building-blocks/SplitScreenSandbox.tsx).
   - Ejecutar `npm run check` (`biome check --write src`) y confirmar que `npm run lint` termina con **`0` errores**.

### 🟡 Sprint P1 — Unificación de Tokens, Modo Alto Contraste y Depuración de Duplicados (2 a 3 días)
1. **Cerrar `DT-04` y `DT-07` (Sincronización con [`/tokens.json`](../tokens.json)):**
   - Alinear completamente las variables de [`src/app/globals.css`](../src/app/globals.css) con [`tailwind.config.ts`](../tailwind.config.ts) y `/tokens.json`.
   - Sustituir cualquier `backdrop-blur` residual en vistas legacy por superficies sólidas semánticas.
2. **Cerrar `DT-08` (Modo Alto Contraste para la Ciudadanía):**
   - Conectar el control de contraste de [`src/components/layout/HeaderBogota.tsx`](../src/components/layout/HeaderBogota.tsx) a una clase global `.high-contrast` en `<html>` con tokens de contraste reforzado AAA (`>= 7:1`).
3. **Cerrar `DT-05`, `DT-06` y `DT-12` (Depuración de Rutas y Activos Duplicados):**
   - Configurar redirecciones permanentes (`308`) en `next.config.mjs` desde `/libreria-ui/:path*` hacia `/kit-ui/:path*` y desde `/developer-kit/:path*` hacia `/soluciones-compartidas`.
   - Eliminar componentes huérfanos (`src/components/HeaderBogota.tsx`, `src/components/MegamenuDropdown.tsx`) y copias redundantes de `logo_bogota_color.png`.

### 🟢 Sprint P2 — Blindaje Automatizado (Vitest + Playwright + Axe + GitHub Actions CI) (2 a 3 días)
1. **Cerrar `DT-09` (Suite Unitaria Vitest):**
   - Instalar `vitest` y crear `vitest.config.ts` según [`/docs/TESTING.md`](./TESTING.md) (Sección 3.1).
   - Implementar las pruebas de los invariantes `INV-01` (`calculateIaiScore`), `INV-02` (`normalizeGuia` / `normalizeGuiaDistrital`), `INV-03` (`cleanUndefined`), `INV-04` (fallback Firestore → Memoria en CMS y normativa), `INV-05` (fallback streaming Gemini), `INV-06` (aislamiento de secretos) e `INV-07` (validación B-Pay).
2. **Cerrar `DT-10` y `DT-11` (Playwright E2E + `@axe-core/playwright` + CI):**
   - Instalar `@playwright/test` y `@axe-core/playwright`, configurar `playwright.config.ts` en los 3 viewports (`375px`, `768px`, `1280px`) y validar los invariantes `INV-08` (`0` overflow horizontal) e `INV-09` (`0` violaciones `critical`/`serious` en WCAG 2.2 AA).
   - Activar `.github/workflows/ci.yml` en el repositorio `https://github.com/ghgiron/bogota-stack-gov.git`.
