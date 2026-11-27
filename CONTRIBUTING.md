# Guía de Contribución — Bogotá Stack (`CONTRIBUTING.md`)

> Esta guía define el flujo estándar de ingeniería para los equipos de la **Alcaldía de Bogotá** y la **Unión Temporal (UT)** que mantienen y evolucionan **Bogotá Stack**.  
> Todo el flujo se ejecuta con herramientas estándar (**Git**, **Node.js**, **npm**, **Biome** y cualquier editor de código), sin depender de ningún IDE ni asistente de IA.

---

## 1. Requisitos del Entorno

- **Node.js:** `>= 20.x` (LTS recomendada).
- **Gestor de paquetes:** `npm` (usar `npm ci` en integración continua o tras actualizar `package-lock.json`).
- **Control de versiones:** Git `>= 2.40`.

---

## 2. Flujo de Trabajo con Ramas y Commits

1. **Nunca trabajes directamente sobre `main`.** Crea una rama descriptiva desde `main` actualizada:
   - Nuevas funcionalidades: `feat/<modulo-o-ticket>` (ej. `feat/admin-auth-middleware`)
   - Correcciones de errores o accesibilidad: `fix/<descripcion-corta>` (ej. `fix/kyc-wizard-a11y`)
   - Documentación o transferencia: `docs/<tema>` (ej. `docs/update-api-contracts`)
   - Deuda técnica / refactorización: `chore/<id-deuda>` (ej. `chore/dt-04-unify-tokens`)
2. **Respaldo previo a intervenciones estructurales:** Antes de ejecutar refactorizaciones masivas (como el Sprint P0 de seguridad), crea una rama de respaldo `backup/pre-<hito>-YYYY-MM-DD`.
3. **Convención de mensajes de commit (*Conventional Commits*):**
   - `feat(admin): proteger rutas /admin y server actions con middleware`
   - `fix(a11y): reemplazar li interactivos por button en Kyc4StepsWizard`
   - `docs(security): actualizar matriz de reglas firestore`

---

## 3. Protocolo Antes y Durante la Edición de Código

### 3.1 Lectura Obligatoria de Contratos (Evitar Deriva Documental)
Antes de editar cualquier archivo dentro de `src/`:
1. Revisa el documento de especificación correspondiente en [`/docs/`](./docs/) (`PRD.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `COMPONENTS.md`, `SECURITY.md` o `TESTING.md`).
2. Lee el contrato local **`README.md` del directorio exacto** que vas a modificar (por ejemplo [`src/app/admin/README.md`](./src/app/admin/README.md) o [`src/lib/firebase/README.md`](./src/lib/firebase/README.md)) para respetar sus **invariantes** y **efectos secundarios**.
3. Si tu cambio añade rutas, altera firmas exportadas, modifica tokens o cierra una deuda `DT-*`, actualiza el `src/**/README.md` local y el documento correspondiente en `/docs/*` dentro del **mismo Pull Request**.

### 3.2 Estándares de Código, Diseño 90/10 y Lenguaje Claro
- **Tipado estricto:** TypeScript `strict: true`. Prohibido introducir `any` sin justificación técnica documentada.
- **Estilo y Linter (Biome):** El proyecto utiliza [`biome.json`](./biome.json) (2 espacios, comillas dobles, punto y coma obligatorio, ancho máximo de línea `100` y reglas de accesibilidad JSX activas).
- **Disciplina Visual Kit UI Bogotá (90/10):** Usa superficies neutras (`#FFFFFF`, `#F8F9FA`, `#E5E7EB`, `#1E1E1E`) en el 90 % de la interfaz y reserva **Rojo Bogotá (`#CC0E35`)** para acciones primarias, enlaces activos y foco de teclado. Consulta [`tokens.json`](./tokens.json) y [`tailwind.config.ts`](./tailwind.config.ts).
- **Reglas de Next.js 14 App Router:**
  - Mantén `@tailwind base;`, `@tailwind components;` y `@tailwind utilities;` en las líneas 1 a 3 de [`src/app/globals.css`](./src/app/globals.css) (sin `@import` externos previos).
  - No agregues etiquetas `<head>` manuales dentro de [`src/app/layout.tsx`](./src/app/layout.tsx); usa la API `metadata` / `viewport` de Next.js.
  - Envuelve cualquier componente cliente que use `useSearchParams()` en un `<Suspense>` para garantizar el prerenderizado estático.
- **Accesibilidad WCAG 2.2 Nivel AA (Resolución 1519 de 2020):**
  - Todo botón o enlace interactivo debe medir al menos `44×44px` (`min-h-touch min-w-touch`).
  - Usa `<button type="button">` nativo en controles accionables; no asignes `tabIndex={0}` a `<li>` o `<div>` no interactivos.
  - Garantiza contraste `>= 4.5:1` en texto normal y triple codificación (color + ícono + texto) en estados de validación.
- **Vocabulario Institucional:** Utiliza siempre el término **"ciudadanía"** y la denominación **Alcaldía de Bogotá** en textos de interfaz y documentación de servicios distritales.
- **Seguridad y Secretos:**
  - Nunca hagas commit de `.env.local` ni de llaves privadas (`FIREBASE_PRIVATE_KEY`, `GEMINI_API_KEY`).
  - Jamás importes módulos de [`src/lib/firebase/admin.ts`](./src/lib/firebase/admin.ts) ni [`src/lib/ai/gemini.ts`](./src/lib/ai/gemini.ts) dentro de componentes marcados con `"use client"`.

---

## 4. Criterios de Aceptación y Checklist Previo a Pull Request

Antes de abrir un Pull Request hacia `main`, ejecuta estas verificaciones locales en modo terminable (sin `--watch`):

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Verifica cada punto del siguiente checklist en la descripción de tu PR:

- [ ] `npx tsc --noEmit` finaliza con `0` errores.
- [ ] `npm run lint` (`biome check src`) no introduce nuevos errores ni advertencias de accesibilidad.
- [ ] `npm run build` compila todas las rutas sin errores.
- [ ] El cambio fue probado visualmente en los 3 anchos críticos (`375px` móvil, `768px` tablet y `1280px` escritorio) sin desbordamiento horizontal y con navegación por teclado (`Tab`, `Enter`, `Escape`).
- [ ] Los textos dirigidos a servicios distritales emplean Lenguaje Claro y el término **"ciudadanía"**.
- [ ] Ningún secreto, archivo `.env.local` ni carpeta local de IDE/IA (`.vscode/`, `.claude/`, `.gemini/`, `.antigravity/`, `.agents/`, `.cursor/`) fue incluido en el commit.
- [ ] Se actualizaron los contratos locales `src/**/README.md` y los documentos afectados en `/docs/*` (y el estado de la deuda `DT-*` en [`docs/PRD.md`](./docs/PRD.md), si aplica).

---

## 5. Neutralidad de Editores y Uso Opcional de Asistentes de IA

El repositorio es **100 % agnóstico a IDEs y asistentes de IA**. Las carpetas locales de configuración de editores o agentes están excluidas en [`.gitignore`](./.gitignore) para que cada persona pueda trabajar con la herramienta de su preferencia sin contaminar el historial Git. Quienes utilicen opcionalmente un asistente de codificación pueden proporcionarle [`docs/AGENTS.md`](./docs/AGENTS.md) como guía neutral de convenciones del proyecto.
