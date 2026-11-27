<div align="center">

# Bogotá Stack

**Plataforma B2G de Estandarización Digital, Arquitectura Compartida y CMS Distrital para Servicios a la Ciudadanía — Alcaldía de Bogotá**

[![Producción](https://img.shields.io/badge/Demo-bogota--stack--gov.vercel.app-CC0E35?style=flat-square)](https://bogota-stack-gov.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-14.2_App_Router-1E1E1E?style=flat-square)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3-1E1E1E?style=flat-square)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6_Strict-3366CC?style=flat-square)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square)](https://tailwindcss.com/)
[![Firestore](https://img.shields.io/badge/Cloud_Firestore-Admin_%2B_Client-FAB62D?style=flat-square&labelColor=1E1E1E)](https://firebase.google.com/)
[![WCAG 2.2 AA](https://img.shields.io/badge/Accesibilidad-WCAG_2.2_AA-1B7A2E?style=flat-square)](./docs/DESIGN_SYSTEM.md)

[Inicio Rápido](#-inicio-rápido-en-3-pasos) · [Módulos](#-módulos-y-rutas-en-producción) · [Arquitectura y CMS](#-arquitectura-y-colecciones-firestore) · [Documentación](#-centro-de-documentación) · [Contribuir](./CONTRIBUTING.md) · [Handoff UT](./docs/HANDOFF.md)

</div>

---

## ¿Qué es Bogotá Stack?

**Bogotá Stack** es el estándar técnico, catálogo de soluciones compartidas y sistema de diseño de la **Alcaldía de Bogotá** para las 57 entidades del Distrito Capital. Consolida documentación editorial sobria (principio visual **90/10** del Kit UI Bogotá), simuladores interactivos de servicios para la **ciudadanía** y un **CMS integral en Cloud Firestore** con publicación en tiempo real.

| Pilar | Qué entrega hoy en código fuente |
|---|---|
| **Sobriedad Editorial 90/10** | Superficies neutras (`#FFFFFF`, `#F8F9FA`, `#E5E7EB`, `#1E1E1E`) con **Rojo Bogotá (`#CC0E35`)** reservado para acciones primarias y foco de teclado. Tipografía `Montserrat` + `Work Sans` y cumplimiento **WCAG 2.2 Nivel AA**. |
| **CMS Integral en Firestore (`/admin`)** | Administración en tiempo real de **Guías Técnicas**, **Componentes UI (Kit UI Bogotá)** y **Especificaciones de APIs Distritales** mediante Server Actions tipadas y `revalidatePath()`. |
| **Resiliencia Cero Caídas** | Persistencia híbrida (**Cloud Firestore Admin SDK** + almacenes de contingencia en memoria `globalThis`) y motor de streaming IA local automático para desarrollo inmediato sin credenciales cloud. |
| **100 % Agnóstico a IDEs y Herramientas** | Se clona, ejecuta, verifica y despliega con herramientas estándar (**Git**, **Node.js ≥ 20**, **npm** y cualquier editor). Las configuraciones locales de IDEs o asistentes de IA están excluidas en [`.gitignore`](./.gitignore). |

---

## Inicio Rápido en 3 Pasos

Requisitos mínimos: **Git**, **Node.js `>= 20.x`** y **npm**.

```bash
# 1. Clonar el repositorio oficial
git clone https://github.com/ghgiron/bogota-stack-gov.git
cd bogota-stack-gov

# 2. Crear archivo de entorno local (funciona de inmediato sin llaves externas)
cp .env.example .env.local

# 3. Instalar dependencias y levantar el servidor local en http://localhost:3000
npm ci && npm run dev
```

> **Continuidad en desarrollo local:** Sin credenciales de Firebase ni Google AI Studio en `.env.local`, el repositorio activa automáticamente sus stores en memoria (`globalThis`) y el motor de streaming simulado para que cualquier integrante del equipo pueda probar el portal público y el CMS `/admin` desde el primer minuto.

### Comandos Estándar de Verificación

| Comando | Propósito |
|---|---|
| `npm run dev` | Inicia el entorno de desarrollo Next.js en `http://localhost:3000`. |
| `npx tsc --noEmit` | Validación estricta de tipos TypeScript (`strict: true`, actualmente `0` errores). |
| `npm run lint` | Auditoría estática de código, formato y reglas de accesibilidad JSX con Biome (`biome check src`). |
| `npm run format` | Formateo automático con Biome (`biome format src --write`). |
| `npm run build` | Compila las rutas estáticas y dinámicas del App Router (50 puntos de entrada: 46 páginas + 4 API routes). |

---

## Módulos y Rutas en Producción

| Módulo | Rutas Canónicas | Descripción Funcional | Estado |
|---|---|---|---|
| **Portal Principal** | `/` | Portada editorial minimalista, accesos directos por propósito y buscador global (`Cmd/Ctrl + K`). | `Listo` |
| **Ruta de Inducción** | `/empezar` | Guía paso a paso en 4 fases para entidades que inician su vinculación al ecosistema distrital. | `Listo` |
| **Guías de Vinculación y Normativa** | `/guias-de-vinculacion`, `/guias-de-vinculacion/[slug]`, `/autenticacion`, `/diseno-y-usabilidad`, `/lenguaje-claro`, `/integracion-distrital` | Catálogo filtrable por audiencia, fórmula **IAI**, simuladores de Identidad Digital (`OIDC Distrital`, `B-Wallet OID4VCI`, `KYC 4 pasos`), checklist de Lenguaje Claro y Repositorio Normativo. | `Listo` |
| **Soluciones Compartidas (*Building Blocks*)** | `/soluciones-compartidas`, `/[slug]` (`bb-payment`), `/apis`, `/autenticacion`, `/bb-consent`, `/bb-messaging`, `/bb-pki`, `/sdk-interop` | Especificaciones técnicas con ejemplos `cURL`/`TypeScript`, catálogo de APIs conectado en vivo al CMS (`listarApis`) y Sandbox `B-Pay` (`/api/mock/payment/initiate`). | `Listo` |
| **Kit UI Bogotá** | `/kit-ui/*` (`colores`, `tipografia`, `espaciados`, `bordes`, `iconos`, `componentes/*`) | Fundamentos visuales, playgrounds interactivos, matrices de estados y tablas de accesibilidad WCAG 2.2 AA. | `Listo` |
| **IA Distrital** | `/ia-distrital`, `/ia-distrital/recomendador` | Marco de gobernanza IA y Recomendador Predictivo de Arquitectura con streaming en `/api/chat` (`gemini-1.5-flash` + contingencia local). | `Listo` |
| **CMS Integral Alcaldía de Bogotá** | `/admin/dashboard` (`?tab=resumen\|componentes\|apis`), `/admin/guias`, `/admin/guias/nueva`, `/admin/guias/[id]` | Gestión CRUD de **Guías Distritales**, **Componentes UI** y **Especificaciones de APIs** con publicación inmediata (`revalidatePath`). | `Listo` *(Auth P0)* |

---

## Arquitectura y Colecciones Firestore

```mermaid
flowchart LR
  UI["Next.js 14 App Router\n46 Páginas + 104 Componentes\n(Kit UI 90/10)"] --> SA["Server Actions & Route Handlers\nsrc/lib/actions/cms.ts\n/api/chat · /api/guides · /api/mock/payment"]
  SA --> FS[("Cloud Firestore\nguias · componentes_ui\napis_distritales · normativas")]
  SA -.->|"Fallback automático\nsi sin credenciales"| MEM[("Memoria Local\nglobalThis Stores")]
  SA --> AI["Google Gemini\ngemini-1.5-flash\n(+ stream simulado)"]
```

### Colecciones de Datos en Cloud Firestore

| Colección | Modelo TypeScript | Módulo Servidor | Uso Principal |
|---|---|---|---|
| `guias` | [`GuiaDistrital`](./src/types/cms.ts) / [`GuiaVinculacion`](./src/types/guide.ts) | [`src/lib/actions/cms.ts`](./src/lib/actions/cms.ts) · [`src/lib/firebase/db.ts`](./src/lib/firebase/db.ts) | Catálogo editorial de Guías de Vinculación y bloques de contenido Markdown/código. |
| `componentes_ui` | [`ComponenteUI`](./src/types/cms.ts) | [`src/lib/actions/cms.ts`](./src/lib/actions/cms.ts) | Catálogo administrable de bloques React/Tailwind y reglas de accesibilidad del Kit UI Bogotá. |
| `apis_distritales` | [`EspecificacionAPI`](./src/types/cms.ts) | [`src/lib/actions/cms.ts`](./src/lib/actions/cms.ts) | Especificaciones REST publicadas en vivo en `/soluciones-compartidas/apis`. |
| `normativas` | [`NormativaDistrital`](./src/lib/firebase/normativa.ts) | [`src/lib/firebase/normativa.ts`](./src/lib/firebase/normativa.ts) | Instrumentos legales (decretos, leyes y resoluciones) del Repositorio Normativo Distrital. |

---

## Centro de Documentación

### Guía de Lectura por Perfil de Equipo

| Perfil / Rol | Documentos Prioritarios |
|---|---|
| **Líder Técnico / Arquitecto** | [`docs/HANDOFF.md`](./docs/HANDOFF.md) → [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) → [`docs/PRD.md`](./docs/PRD.md) → [`GLOSSARY.md`](./GLOSSARY.md) |
| **Desarrolladores Frontend / Fullstack** | [`CONTRIBUTING.md`](./CONTRIBUTING.md) → [`docs/HANDOFF.md`](./docs/HANDOFF.md) → [`docs/COMPONENTS.md`](./docs/COMPONENTS.md) → Contratos `src/**/README.md` |
| **Diseñadores UX/UI y Lenguaje Claro** | [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) → [`tokens.json`](./tokens.json) → [`docs/UX_FLOWS.md`](./docs/UX_FLOWS.md) → [`docs/USER_STORIES.md`](./docs/USER_STORIES.md) |
| **Seguridad Informática** | [`docs/SECURITY.md`](./docs/SECURITY.md) → [`.env.example`](./.env.example) → [`vercel.json`](./vercel.json) → [`src/app/admin/README.md`](./src/app/admin/README.md) |
| **Aseguramiento de Calidad (QA)** | [`docs/TESTING.md`](./docs/TESTING.md) → [`docs/USER_STORIES.md`](./docs/USER_STORIES.md) → [`docs/UX_FLOWS.md`](./docs/UX_FLOWS.md) |

### Contratos Técnicos Locales por Módulo (`src/**/README.md`)

Cada carpeta principal de `src/` mantiene un contrato local con **Visión General**, **Interfaz**, **Invariantes**, **Efectos Secundarios** y **Verificación**:

| Módulo | Responsabilidad | Contrato |
|---|---|---|
| `src/` | Estructura general de las 4 capas del proyecto Next.js 14 App Router. | [`src/README.md`](./src/README.md) |
| `src/app/` | 50 rutas App Router (46 páginas públicas/admin + 4 API routes), `layout.tsx` y `globals.css`. | [`src/app/README.md`](./src/app/README.md) |
| `src/app/api/` | Route Handlers REST y streaming (`/api/chat`, `/api/guides`, `/api/mock/payment/initiate`). | [`src/app/api/README.md`](./src/app/api/README.md) |
| `src/app/admin/` | CMS Integral de la Alcaldía de Bogotá (`/admin/dashboard`, `/admin/guias`, `/admin/guias/nueva`, `/admin/guias/[id]`). | [`src/app/admin/README.md`](./src/app/admin/README.md) |
| `src/components/` | Índice de los 104 componentes React agrupados por dominio funcional. | [`src/components/README.md`](./src/components/README.md) |
| `src/components/layout/` | Encabezado `HeaderBogota` (`A-/A+`, búsqueda global `Cmd/Ctrl+K`), `FooterBogota` y `SkipToContent`. | [`src/components/layout/README.md`](./src/components/layout/README.md) |
| `src/components/guias/` | Catálogo de Guías, tabla de contenido `GuideTocAside`, fórmula IAI, Lenguaje Claro e Identidad Digital. | [`src/components/guias/README.md`](./src/components/guias/README.md) |
| `src/components/ui-kit/` | Playgrounds interactivos, bloques CMS y matrices de estados del Kit UI Bogotá. | [`src/components/ui-kit/README.md`](./src/components/ui-kit/README.md) |
| `src/lib/` | Server Actions CMS (`src/lib/actions/cms.ts`), utilidades transversales y calculador `calculateIaiScore`. | [`src/lib/README.md`](./src/lib/README.md) |
| `src/lib/db/` | Patrón Repositorio (`IRepository`) y stores singleton de contingencia en memoria. | [`src/lib/db/README.md`](./src/lib/db/README.md) |
| `src/lib/firebase/` | Conectores Firebase Admin/Client y motores CRUD híbridos para Firestore. | [`src/lib/firebase/README.md`](./src/lib/firebase/README.md) |
| `src/lib/ai/` | Conector Google Gemini (`gemini-1.5-flash`), prompt maestro y streaming simulado. | [`src/lib/ai/README.md`](./src/lib/ai/README.md) |
| `src/types/` | Modelos TypeScript (`GuiaDistrital`, `ComponenteUI`, `EspecificacionAPI`, `GuiaVinculacion`, `normalizeGuia`). | [`src/types/README.md`](./src/types/README.md) |

---

## Hoja de Ruta de Continuidad (`P0` → `P1` → `P2`)

El inventario completo de deuda técnica (`DT-01` a `DT-12`) está detallado en [`docs/PRD.md`](./docs/PRD.md) y [`docs/HANDOFF.md`](./docs/HANDOFF.md).

| Fase | Alcance Prioritario | Referencia |
|---|---|---|
| **`[HECHO]` Línea Base Entregada** | Refactorización editorial 90/10 Kit UI Bogotá, CMS integral en Firestore (`guias`, `componentes_ui`, `apis_distritales`), 50 rutas compilando con `0` errores TypeScript (`npx tsc --noEmit` y `npm run build` en verde) y documentación completa de entrega (`/docs/*`, `tokens.json`, `src/**/README.md`). | [`docs/PRD.md`](./docs/PRD.md) |
| **`[PENDIENTE]` Sprint P0 — Seguridad y Linter** | Implementar `src/middleware.ts` + validación de sesión en `/admin/*`, Server Actions (`src/lib/actions/cms.ts`) y `/api/guides*` (`DT-01`); desplegar `firestore.rules` endurecidas cubriendo las 4 colecciones (`DT-02`); resolver hallazgos de `biome check src` (`DT-03`). | [`docs/SECURITY.md`](./docs/SECURITY.md) · [`docs/HANDOFF.md`](./docs/HANDOFF.md) |
| **`[PENDIENTE]` Sprint P1 — Tokens y Consolidación** | Unificar tokens CSS/Tailwind con [`tokens.json`](./tokens.json) (`DT-04`); conectar `.high-contrast` global en `HeaderBogota` (`DT-08`); consolidar rutas legacy `/libreria-ui/*` y `/developer-kit/*` mediante redirecciones `308` (`DT-05`, `DT-06`, `DT-12`). | [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) · [`docs/HANDOFF.md`](./docs/HANDOFF.md) |
| **`[PENDIENTE]` Sprint P2 — Pruebas y CI** | Configurar `Vitest` para invariantes `INV-01..INV-07` (`DT-09`), `Playwright` + `@axe-core/playwright` en `375px / 768px / 1280px` (`DT-10`) y pipeline `.github/workflows/ci.yml` (`DT-11`). | [`docs/TESTING.md`](./docs/TESTING.md) |

---

## Neutralidad de Herramientas e IDEs

Este repositorio está diseñado para ser **100 % agnóstico a editores, IDEs y herramientas de Inteligencia Artificial**:

- Todas las carpetas locales de editores y agentes (`.vscode/`, `.idea/`, `.claude/`, `.gemini/`, `.antigravity/`, `.agents/`, `.cursor/`, `.windsurf/`, `CLAUDE.md`, `GEMINI.md`) están excluidas en [`.gitignore`](./.gitignore) para evitar conflictos entre equipos.
- Quienes deseen usar opcionalmente asistentes de codificación pueden consultar la guía autocontenida y neutral en [`docs/AGENTS.md`](./docs/AGENTS.md).

---

<div align="center">
  <strong>Alcaldía de Bogotá</strong> · Plataforma Bogotá Stack · Estándar Digital para la Ciudadanía
</div>
