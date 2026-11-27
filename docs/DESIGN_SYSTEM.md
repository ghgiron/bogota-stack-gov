# Sistema de Diseño Distrital, Tokens y Accesibilidad (`docs/DESIGN_SYSTEM.md`)

> **Proyecto:** Bogotá Stack — Plataforma B2G de Estandarización Digital y Servicios a la Ciudadanía  
> **Fuente Única de Verdad de Máquina:** [`/tokens.json`](../tokens.json) (Especificación W3C DTCG en 3 capas)  
> **Archivos de Implementación:** [`tailwind.config.ts`](../tailwind.config.ts), [`src/app/globals.css`](../src/app/globals.css) y [`src/app/layout.tsx`](../src/app/layout.tsx)  
> **Estándar Legal de Accesibilidad:** **Resolución 1519 de 2020** (Adopción obligatoria de **WCAG 2.1 / 2.2 Nivel AA** para portales del Estado colombiano).

---

## 1. Filosofía Visual: Institucionalidad Cercana, Clara y Accesible

El Sistema de Diseño de **Bogotá Stack** articula la identidad oficial de la **Alcaldía Mayor de Bogotá D.C.** con los principios de ergonomía transaccional moderna:
1. **Autoridad Institucional sin Rigidez Burocrática:** Uso disciplinado del Rojo Bogotá (`#CC0E35`) como acento de acción primaria y encabezado distrital, equilibrado sobre superficies cálidas neutras (`#FBF9F8` / `#FFFFFF`) que descansan la vista durante lecturas técnicas o trámites extensos.
2. **Accesibilidad de Primera Clase para la Ciudadanía:** Cumplimiento estricto de contraste, tamaños táctiles de `44×44px` y triple codificación visual para que ninguna persona de la ciudadanía quede excluida por limitaciones visuales, motoras o cognitivas.
3. **Claridad Tipográfica:** Par tipográfico oficial entre **`Montserrat`** (estructura geométrica fuerte para títulos y navegación) y **`Work Sans`** (alta legibilidad en cuerpos de texto densos, tablas normativas y formularios).

---

## 2. Arquitectura de Tokens de 3 Capas ([`/tokens.json`](../tokens.json))

El sistema se estructura en tres niveles jerárquicos conforme al estándar **W3C Design Tokens Community Group (DTCG)**:

```mermaid
flowchart LR
  P["Capa 1: Primitivos\n(Valores crudos hexadecimales,\nfuentes y dimensiones)"] --> S["Capa 2: Semánticos\n(Propósito institucional,\nsuperficies Stitch y estados)"]
  S --> C["Capa 3: Componentes\n(ButtonBogota, Tarjetas,\nInputs, Skip-Link)"]
```

### 2.1 Paleta Institucional y Semántica (Contraste Verificado WCAG 2.2 AA)

| Token Semántico (Tailwind / CSS) | Valor Hex | Uso en Bogotá Stack | Color de Texto / Par | Ratio de Contraste | Conformidad WCAG 2.2 |
|---|---|---|---|---|---|
| `primary` / `primary-container` | `#CC0E35` | Barra institucional superior, CTA primario (`ButtonBogota`), skip-link activo. | `#FFFFFF` (`on-primary`) | **`5.89 : 1`** | **AA Pass** (Texto normal y grande) |
| `primary-hover` | `#A60B2B` | Estado `:hover` de botones primarios. | `#FFFFFF` | **`8.36 : 1`** | **AAA Pass** |
| `primary-dark` | `#840922` | Estado `:active` y bordes de énfasis en barra superior. | `#FFFFFF` | **`11.12 : 1`** | **AAA Pass** |
| `secondary` / `secondary-container` | `#FAB62D` | Acentos secundarios, badges de estado, indicador de pulso institucional. | `#271900` (`on-secondary-fixed`) | **`10.45 : 1`** | **AAA Pass** *(Nota: Nunca usar texto blanco sobre `#FAB62D`)* |
| `tertiary` | `#3366CC` | Enlaces técnicos, badges de interoperabilidad, anillo universal `:focus-visible`. | `#FFFFFF` | **`5.37 : 1`** | **AA Pass** |
| `bg-main` / `surface` | `#FBF9F8` | Fondo general de aplicación. | `#1B1C1C` (`on-surface`) | **`16.58 : 1`** | **AAA Pass** |
| `surface-container-lowest` | `#FFFFFF` | Fondo de tarjetas principales, tablas e inputs activos. | `#1B1C1C` (`text-main`) | **`17.14 : 1`** | **AAA Pass** |
| `on-surface-variant` / `text-muted` | `#5C3F3F` | Subtítulos, descripciones secundarias y metadatos. | Sobre `#FFFFFF` / `#FBF9F8` | **`8.94 : 1`** | **AAA Pass** |
| `admin-sidebar` | `#F8F9FA` | Fondo limpio de `AdminSidebar` (CMS Integral Kit UI 90/10) con borde `#E5E7EB`. | `#1E1E1E` | **`15.80 : 1`** | **AAA Pass** |
| `code-surface-dark` | `#1A1C20` | Consolas de código técnico (`DarkIdeCodeConsole`, `BbPaymentCodeTabs`). | `#FFFFFF` | **`17.02 : 1`** | **AAA Pass** |

### 2.2 Diagnóstico de Divergencia Actual (`DT-04`) y Regla de Unificación
Durante la auditoría se detectó una divergencia menor entre [`src/app/globals.css`](../src/app/globals.css#L8-L16) y [`tailwind.config.ts`](../tailwind.config.ts#L50-L54):
- En `globals.css`: `--color-text-main: #333333` y `--color-bg-main: #f8f9fa`.
- En `tailwind.config.ts`: `"text-main": "#1B1C1C"` y `"bg-main": "#FBF9F8"`.
- **Resolución en [`/tokens.json`](../tokens.json):** Se establece `#1B1C1C` (`text-main` / `on-surface`) y `#FBF9F8` (`bg-main` / `surface`) como valores canónicos del sistema por ofrecer mayor ratio de contraste (`16.58:1` vs `12.1:1`) y coherencia con la paleta *Stitch* del proyecto.

---

## 3. Tipografía, Escala Geométrica y Ergonomía Táctil

### 3.1 Fuentes Oficiales (`next/font/google` en [`src/app/layout.tsx`](../src/app/layout.tsx))
- **Encabezados (`font-heading` → `--font-montserrat`):**
  - Pesos cargados: `500` (Medium), `600` (SemiBold), `700` (Bold), `800` (ExtraBold).
  - Fallbacks resilientes de sistema: `["system-ui", "-apple-system", "sans-serif"]` (impide la caída a *Times New Roman* en entornos sin acceso directo a Google Fonts).
- **Cuerpo e Interfaz (`font-sans` / `font-body` → `--font-work-sans`):**
  - Pesos cargados: `400` (Regular), `500` (Medium), `600` (SemiBold).
  - Fallbacks resilientes de sistema: `["system-ui", "-apple-system", "sans-serif"]`.
- **Iconografía:**
  - `lucide-react` (SVG vectoriales accesibles con `aria-hidden="true"` cuando son decorativos) + hoja de estilos *Material Symbols Outlined* elevada al `<head>` con `precedence="default"`.

### 3.2 Radios de Borde y Áreas Táctiles
- **Botones e Inputs (`rounded-btn` / `--radius-btn`):** `5px`.
- **Tarjetas y Paneles (`rounded-card` / `--radius-card`):** `15px`.
- **Objetivo Táctil Mínimo (`min-h-touch` / `min-w-touch`):** `44px × 44px` (supera el mínimo de `24×24px` de WCAG 2.2 AA 2.5.8 y cumple el estándar recomendado de ergonomía móvil para la ciudadanía).

---

## 4. Directrices de Accesibilidad (WCAG 2.2 Nivel AA)

1. **Anillo de Foco Universal (`:focus-visible` en [`src/app/globals.css`](../src/app/globals.css#L51-L54)):**
   ```css
   :focus-visible {
     outline: 3px solid #3366cc;
     outline-offset: 2px;
   }
   ```
2. **Reducción de Movimiento (`prefers-reduced-motion: reduce` en [`src/app/globals.css`](../src/app/globals.css#L20-L29)):**
   Desactiva transiciones, pulsos y desplazamientos suaves (`animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important`) para proteger a personas con trastornos vestibulares.
3. **Enlace de Salto (`SkipToContent`):**
   Posicionado fuera de pantalla (`left: -9999px`) y revelado en posición fija (`top: 1rem; left: 1rem; z-index: 9999`) con fondo `#CC0E35` y contorno `#FAB62D` al recibir foco por teclado.

---

## 5. Guía de *UX Writing* y Lenguaje Claro Orientado a la Ciudadanía

Todo texto en **Bogotá Stack** (tanto en las plantillas de trámites como en las guías técnicas) se rige por las siguientes reglas editoriales verificables en [`src/app/guias-de-vinculacion/lenguaje-claro/page.tsx`](../src/app/guias-de-vinculacion/lenguaje-claro/page.tsx):

| Contexto | ❌ Evitar (Jerga Burocrática / Técnica Cruda) | ✅ Usar (Lenguaje Claro Centrado en la Ciudadanía) |
|---|---|---|
| **Sujeto de los servicios distritales** | "El administrado", "el peticionario", "los usuarios del distrito" | **"La ciudadanía"**, "la persona usuaria" |
| **Solicitud de datos precargados** | "Diligencie el formulario adjuntando fotocopia ampliada al 150% de su documento" | "Tus datos básicos ya fueron validados automáticamente con la Registraduría. Confirma si deseas actualizar tu dirección de contacto." |
| **Mensajes de error de validación** | "Error 422: Campo `chip_code` inválido en request" | "El código CHIP debe tener 11 caracteres (por ejemplo: `AAA0123BDCF`). Encuéntralo en la esquina superior de tu recibo predial." |
| **Botones de acción (CTAs)** | "Enviar", "Procesar", "OK" | Verbo de acción explícito: `"Consultar paz y salvo"`, `"Pagar con B-Pay"`, `"Guardar y publicar guía"` |
