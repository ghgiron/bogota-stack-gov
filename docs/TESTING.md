# Estrategia de Aseguramiento de Calidad (QA), Línea Base e Invariantes (`docs/TESTING.md`)

> **Proyecto:** Bogotá Stack — Plataforma B2G de Estandarización Digital y Servicios a la Ciudadanía  
> **Regla Operativa:** Toda verificación debe ejecutarse en modo **terminable (*single-shot*)**. Queda estrictamente prohibido ejecutar runners en modo `--watch`.

---

## 1. Línea Base Técnica Real Medida Hoy

| Verificación | Comando Terminable Exacto | Estado Actual Medido | Detalle / Evidencia |
|---|---|---|---|
| **Compilación de Tipos TypeScript** | `npx tsc --noEmit` | **✅ PASS (Exit 0)** | `0` errores de tipos en todo el proyecto (`strict: true`). |
| **Compilación de Producción Next.js** | `npm run build` | **✅ PASS (Exit 0)** | **50 rutas App Router** (46 páginas + 4 API routes; **49 entradas** generadas en `next build`). Activa limpiamente el fallback en memoria ante el `403` de Firestore. |
| **Linter y Reglas A11y Estáticas (`Biome`)** | `npm run lint` (`biome check src`) | **⚠️ FAIL (63 diagnósticos)** | **24 errores de lint** (4 de `lint/a11y/noNoninteractiveTabindex` en `Kyc4StepsWizard.tsx`, 2 de elementos JSX vacíos en `iconos/page.tsx:497` y `SplitScreenSandbox.tsx:210`, 1 de `useExhaustiveDependencies` en `GuideCardList.tsx:203`, 1 de `noForEach` en `BlockEditor.tsx:439` y 16 de `useImportType`) + **39 diferencias de formato**. Registrado en **`DT-03`**. |
| **Pruebas Unitarias y de Integración (`Vitest`)** | `npm test` (`npx vitest run`) | **❌ PENDIENTE (`0` suites)** | No existe `vitest.config.ts` ni archivos `*.test.ts`. Registrado en **`DT-09`**. |
| **Pruebas E2E, Visuales y Accesibilidad (`Playwright` + `Axe`)** | `npm run test:e2e` (`npx playwright test`) | **❌ PENDIENTE (`0` specs)** | No existe `playwright.config.ts` ni carpeta `tests/e2e/`. Registrado en **`DT-10`**. |

---

## 2. Matriz de Invariantes Críticos de Dominio, Seguridad y Accesibilidad (`INV-01` a `INV-09`)

Todo desarrollo o refactorización en **Bogotá Stack** debe preservar los siguientes 9 invariantes:

| ID | Dominio | Invariante Inviolable | Archivo / Función Responsable | Método de Verificación |
|---|---|---|---|---|
| **`INV-01`** | **Matemática IAI (Blueprint)** | `calculateIaiScore(breakdown)` debe calcular exactamente `0.30*N + 0.25*T + 0.20*S + 0.15*D + 0.10*O` redondeado a 1 decimal, devolviendo `0.0` si todas las entradas son `0` y `100.0` si todas son `100`. | [`src/lib/services/aiPredictorService.ts:calculateIaiScore`](../src/lib/services/aiPredictorService.ts#L358-L366) | Prueba unitaria Vitest (`src/test/aiPredictorService.test.ts`). |
| **`INV-02`** | **Normalización CMS** | `normalizeGuia(raw)` debe garantizar siempre un `slug` en minúsculas sin tildes ni caracteres especiales (`/^[a-z0-9-]+$/`), estado por defecto `"Borrador"` y sincronización 1:1 entre propiedades en español (`titulo`, `estado`, `bloquesContenido`) y alias en inglés (`title`, `status`, `blocks`). | [`src/types/guide.ts:normalizeGuia`](../src/types/guide.ts#L130-L187) | Prueba unitaria Vitest (`src/test/normalizeGuia.test.ts`). |
| **`INV-03`** | **Sanitización Firestore** | Ningún objeto persistido en Cloud Firestore (`guias` o `normativas`) puede contener llaves con valor `undefined` en ningún nivel de anidamiento (`cleanUndefined`). | [`src/lib/firebase/db.ts:cleanUndefined`](../src/lib/firebase/db.ts#L25-L37), [`src/lib/firebase/normativa.ts:cleanUndefined`](../src/lib/firebase/normativa.ts#L110-L122) | Prueba unitaria Vitest verificando objetos profundamente anidados con `undefined`. |
| **`INV-04`** | **Resiliencia Dual (Fallback Memoria)** | Si Cloud Firestore no está configurado o lanza error (`403 PERMISSION_DENIED` / caída de red), `getGuias()`, `saveGuiaAction()` y `getNormativas()` deben operar sin pérdida de datos sobre `globalThis.__bogotaStackCmsGuides` y `globalThis.__normativasMemoryStore`. | [`src/lib/firebase/db.ts`](../src/lib/firebase/db.ts), [`src/lib/firebase/normativa.ts`](../src/lib/firebase/normativa.ts), [`src/lib/db/guiasCmsStore.ts`](../src/lib/db/guiasCmsStore.ts) | Prueba de integración Vitest simulando rechazo gRPC de Firestore. |
| **`INV-05`** | **Resiliencia de Streaming IA** | `generateDistritalChatStream(messages)` jamás debe fallar con error 500 si `GEMINI_API_KEY` está ausente o expirada; debe retornar siempre un `ReadableStream<Uint8Array>` válido mediante `createSimulatedStream()`. | [`src/lib/ai/gemini.ts:generateDistritalChatStream`](../src/lib/ai/gemini.ts#L146-L204) | Prueba unitaria Vitest con `vi.stubEnv("GEMINI_API_KEY", "")`. |
| **`INV-06`** | **Aislamiento de Secretos de Servidor** | Ningún archivo con directiva `"use client"` ni ningún chunk compilado en `.next/static/chunks/` puede contener las cadenas `FIREBASE_PRIVATE_KEY`, `FIREBASE_CLIENT_EMAIL` o `GEMINI_API_KEY`. | [`src/lib/firebase/admin.ts`](../src/lib/firebase/admin.ts), [`src/lib/ai/gemini.ts`](../src/lib/ai/gemini.ts) | Prueba de seguridad (`src/test/securityBundleIsolation.test.ts`) + `grep` sobre `.next/static/`. |
| **`INV-07`** | **Contrato Sandbox B-Pay** | `POST /api/mock/payment/initiate` debe rechazar con `HTTP 400` cualquier petición sin `citizenId`, sin `conceptCode` o con `amount <= 0`, y emitir una firma `HMAC-SHA256-*` válida para peticiones correctas. | [`src/app/api/mock/payment/initiate/route.ts:POST`](../src/app/api/mock/payment/initiate/route.ts) | Prueba unitaria Vitest sobre el Route Handler. |
| **`INV-08`** | **Responsividad en 3 Viewports Críticos** | Las rutas públicas y el Backoffice no deben presentar desbordamiento horizontal (`document.documentElement.scrollWidth <= window.innerWidth + 1`) en **`375px`** (móvil ciudadanía), **`768px`** (tablet) ni **`1280px`** (escritorio). | Layouts en `src/app/` y `src/components/` | Suite Playwright E2E en proyectos `mobile-375`, `tablet-768`, `desktop-1280`. |
| **`INV-09`** | **Conformidad WCAG 2.2 Nivel AA** | Todas las vistas principales (`/`, `/empezar`, `/guias-de-vinculacion`, `/guias-de-vinculacion/autenticacion`, `/soluciones-compartidas`, `/kit-ui/colores`, `/ia-distrital/recomendador`) deben arrojar **`0` violaciones `critical` y `0` violaciones `serious`** al auditarse con `@axe-core/playwright`. | Todo `src/app/` y `src/components/` | Suite Playwright `tests/e2e/a11y-wcag22.spec.ts` con tags `['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']`. |

---

## 3. Especificación Lista para Implementar del Arnés de Pruebas (Sprint P2)

### 3.1 Configuración de Vitest (`vitest.config.ts`)
```typescript
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
    exclude: ["node_modules", ".next", "tests/e2e/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary"],
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

### 3.2 Configuración de Playwright en 3 Viewports (`playwright.config.ts`)
```typescript
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "mobile-375",
      use: { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true },
    },
    {
      name: "tablet-768",
      use: { viewport: { width: 768, height: 1024 }, hasTouch: true },
    },
    {
      name: "desktop-1280",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    },
  ],
  webServer: {
    command: "npm run start -- -p 3000",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
  },
});
```

### 3.3 Pipeline de Integración Continua (`.github/workflows/ci.yml`)
```yaml
name: Bogotá Stack CI — Calidad, Tipos y Build

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - name: Instalar dependencias
        run: npm ci
      - name: Verificar tipos TypeScript (TSC)
        run: npx tsc --noEmit
      - name: Verificar Linter y Reglas A11y (Biome)
        run: npm run lint
      - name: Compilar aplicación Next.js
        run: npm run build
```
