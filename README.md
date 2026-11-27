# Bogotá Stack (`appBogotaStack`)

![Vista principal de Bogotá Stack](./public/docs/home-preview.png)

> **Biblioteca de recursos, documentación estratégica y técnica de la Alcaldía de Bogotá para servicios digitales dirigidos a la ciudadanía**
>
> [![Next.js 14.2](https://img.shields.io/badge/Next.js-14.2_App_Router-1E1E1E?logo=next.js&logoColor=white)](https://nextjs.org/)
> [![TypeScript 5.6](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
> [![Tailwind CSS 3.4](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
> [![Cloud Firestore](https://img.shields.io/badge/Firebase-Cloud_Firestore-FFCA28?logo=firebase&logoColor=1E1E1E)](https://firebase.google.com/docs/firestore)
> [![WCAG 2.2 AA](https://img.shields.io/badge/Accesibilidad-WCAG_2.2_AA-CC0E35)](https://www.w3.org/TR/WCAG22/)

---

## 1. ¿Qué es Bogotá Stack?

**Bogotá Stack** es la **biblioteca de recursos, documentación estratégica y técnica de la Alcaldía de Bogotá** para las entidades distritales. Consolida en un único portal los lineamientos de vinculación al Portal Transaccional, las **Soluciones Compartidas**, el sistema de diseño **Kit UI Bogotá**, el marco de **IA Distrital** y el **CMS Distrital** en Cloud Firestore (`/admin`).

### Principios de Diseño y Arquitectura

| Principio | Implementación en el Código |
|---|---|
| **Sobriedad Editorial y Modo Oscuro** | Superficies neutras en modo claro (`#FFFFFF`, `#F8F9FA`, `#E5E7EB`, `#1E1E1E`) y paleta institucional oscura (`#0B0F17`, `#111827`, `#1F2937`, `#F9FAFB`) con **Rojo Bogotá (`#CC0E35` / `#F43F5E`)** reservado para acciones primarias, enlaces activos y foco de teclado. |
| **Principio *Once-Only* (Una Sola Vez)** | Interoperabilidad entre entidades para evitar solicitar a la ciudadanía documentos que la Alcaldía de Bogotá ya custodia. |
| **Soluciones Compartidas en 3 Pilares** | **1. SDK de Interoperabilidad** (`/soluciones-compartidas#sdk`), **2. Building Blocks** (`/soluciones-compartidas#building-blocks`) y **3. Autenticación** descentralizada con credenciales verificables y federada (`/soluciones-compartidas#autenticacion`). |
| **Accesibilidad WCAG 2.2 Nivel AA** | Panel de accesibilidad persistente (`Alt + A`) con selector de tema (`Claro`, `Oscuro`, `Alto Contraste`), escala tipográfica (`90%–130%`), resaltado de foco y enlaces, espaciado de lectura, reducción de movimiento, áreas táctiles `44×44px` y enlace `SkipToContent`. |
| **Persistencia Híbrida Resiliente** | **Cloud Firestore Admin SDK** con fallback automático en memoria (`globalThis`) para operar sin credenciales locales. |

---

## 2. Inicio Rápido (*Quick Start*)

### Requisitos Previos
- **Node.js `>= 20.x`** y **npm `>= 10.x`**
- **Git**

### Instalación y Ejecución Local

```bash
# 1. Clonar el repositorio oficial
git clone https://github.com/ghgiron/bogota-stack-gov.git
cd bogota-stack-gov

# 2. Instalar dependencias
npm ci

# 3. Configurar variables de entorno (opcional para modo local con fallback en memoria)
cp .env.example .env.local

# 4. Iniciar el servidor de desarrollo en http://localhost:3000
npm run dev
```

### Comandos de Verificación

```bash
npx tsc --noEmit   # Verificación estricta de tipos TypeScript
npm run lint       # Auditoría estática y reglas de accesibilidad (Biome)
npm run build      # Compilación de producción Next.js App Router
```

---

## 3. Módulos Principales de la Biblioteca

| Módulo | Rutas Principales | Propósito |
|---|---|---|
| **Inicio y Rutas por Perfil** | `/`, `/empezar` | Portada editorial, buscador global (`Cmd/Ctrl + K`), rutas por perfil y guía de adopción en 4 pasos. |
| **Guías de Vinculación** | `/guias-de-vinculacion`, `/guias-de-vinculacion/[slug]`, `/integracion-distrital`, `/diseno-y-usabilidad`, `/lenguaje-claro`, `/autenticacion` | Catálogo de guías `1.0` a `1.9` con niveles de madurez distrital (Niveles 1 a 4), momentos de experiencia, Lenguaje Claro y flujo de identidad digital. |
| **Soluciones Compartidas** | `/soluciones-compartidas` (`#sdk`, `#building-blocks`, `#autenticacion`), `/sdk-interop`, `/apis`, `/bb-payment`, `/bb-messaging`, `/bb-consent`, `/autenticacion` | Tres pilares oficiales: **SDK de Interoperabilidad**, **Building Blocks** (`bb-payment`, `bb-messaging`, `bb-consent`) y **Autenticación** (descentralizada con credenciales verificables y federada), bajo `https://api.alcaldiabogota.gov.co`. |
| **Kit UI Bogotá** | `/kit-ui`, `/kit-ui/colores`, `/tipografia`, `/espaciados`, `/bordes`, `/iconos`, `/componentes/*` | Tokens de diseño, tipografía `Montserrat` / `Work Sans` y playgrounds interactivos de componentes accesibles. |
| **IA Distrital** | `/ia-distrital` | Marco de gobernanza RAG sobre 4 fuentes oficiales verificadas, controles de Ley 1581 de 2012 y ruta de adopción en 4 pasos. |
| **CMS Distrital** | `/admin/dashboard`, `/admin/guias`, `/admin/guias/nueva`, `/admin/guias/[id]` | Backoffice conectado a Cloud Firestore (`guias`, `componentes_ui`, `apis_distritales`) con revalidación en vivo. |

---

## 4. Arquitectura de Alto Nivel

```mermaid
flowchart LR
  UI["Next.js 14 App Router\nRutas Públicas y CMS\n(Kit UI Bogotá)"] --> SA["Server Actions & Route Handlers\nsrc/lib/actions/cms.ts\n/api/guides · /api/chat · /api/mock"]
  SA -->|"1. Primario (gRPC Admin SDK)"| FS[("Cloud Firestore\nguias · componentes_ui\napis_distritales · normativas")]
  SA -.->|"2. Contingencia Local"| MEM["Fallback en Memoria\n(globalThis)"]
```

---

## 5. Documentación Técnica del Repositorio

- [`docs/PRD.md`](./docs/PRD.md) — Requisitos de producto, pilares y deuda técnica.
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Arquitectura C4, persistencia híbrida y colecciones Firestore.
- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) — Tokens, tipografía y contraste WCAG 2.2 AA.
- [`docs/COMPONENTS.md`](./docs/COMPONENTS.md) — Catálogo de componentes y props.
- [`docs/UX_FLOWS.md`](./docs/UX_FLOWS.md) — Recorridos de experiencia y matriz de estados.
- [`docs/SECURITY.md`](./docs/SECURITY.md) — Controles de seguridad y reglas Firestore.
- [`docs/TESTING.md`](./docs/TESTING.md) — Invariantes de calidad y pruebas automatizadas.
- [`docs/HANDOFF.md`](./docs/HANDOFF.md) — Guía de onboarding y transferencia al equipo.

---

## 6. Contacto Institucional

- **Entidad:** Alcaldía de Bogotá
- **Soporte e integración técnica:** [bogotastack@alcaldiabogota.gov.co](mailto:bogotastack@alcaldiabogota.gov.co)
- **Dominio de APIs:** `https://api.alcaldiabogota.gov.co`
