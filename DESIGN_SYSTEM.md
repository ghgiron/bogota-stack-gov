# Sistema de Diseño Distrital — Bogotá Stack (`DESIGN_SYSTEM.md`)

> **Entidad:** Alcaldía de Bogotá (`alcaldiabogota.gov.co`)  
> **Estándar de Accesibilidad:** WCAG 2.2 Nivel AA (Resolución 1519 de 2020)  
> **Referencia extendida y tokens:** [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) · [`tokens.json`](./tokens.json) · [`tailwind.config.ts`](./tailwind.config.ts) · [`src/app/globals.css`](./src/app/globals.css)

---

## 1. Regla Obligatoria de Revisión Previa

Antes de crear, editar o refactorizar **cualquier** componente, página, tabla, alerta o bloque visual en `appBogotaStack`:

1. **Lectura obligatoria previa:** Revisa este archivo (`DESIGN_SYSTEM.md` y [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md)) para verificar tokens de color, tipografía, radios de borde, espaciados, modo claro/oscuro/alto contraste y accesibilidad WCAG 2.2 AA.
2. **Prohibición de ruido cromático:** **Nunca** introduzcas cajas coloreadas decorativas (fondos azules, verdes, amarillos o rojos pastel para banners o métricas), tarjetas con bordes superiores multicolores ni tarjetas anidadas que contradigan la sobriedad editorial del portal.
3. **Lenguaje institucional obligatorio:** Usa exclusivamente **Alcaldía de Bogotá**, dominio `alcaldiabogota.gov.co` y el término **ciudadanía**.

---

## 2. Paleta Oficial (Modo Claro, Modo Oscuro y Alto Contraste)

| Rol Visual | Modo Claro | Modo Oscuro (`dark:`) | Alto Contraste (`html.high-contrast`) |
|---|---|---|---|
| **Fondo principal** | `#FFFFFF` (`bg-white`) | `#0B0F17` (`dark:bg-[#0B0F17]`) | `#000000` |
| **Superficie secundaria / notas / encabezados de tabla** | `#F8F9FA` (`bg-[#F8F9FA]`) | `#111827` (`dark:bg-[#111827]`) / `#0F1623` | `#000000` |
| **Bordes y divisores** | `#E5E7EB` (`border-[#E5E7EB]` / `border-gray-200`) | `#1F2937` (`dark:border-gray-800`) | `#FFD600` |
| **Texto principal** | `#1E1E1E` (`text-[#1E1E1E]`) | `#F9FAFB` (`dark:text-gray-50`) | `#FFFFFF` |
| **Texto secundario / metadatos** | `#4B5563` (`text-gray-600`) | `#9CA3AF` (`dark:text-gray-400`) | `#FFFFFF` |
| **Acento interactivo (Rojo Bogotá)** | `#CC0E35` (`hover: #A60B2B`) | `#F43F5E` (texto/enlaces) · `#E11D48` (botón con `#FFFFFF`) | `#FFD600` (sobre `#000000`) |

---

## 3. Tipografía, Radios y Patrones Permitidos

- **Títulos (`font-heading`):** `Montserrat` (`font-bold`, `tracking-tight`).
- **Texto editorial e interfaz (`font-sans`):** `Work Sans`.
- **Identificadores técnicos (`font-mono`):** Paquetes NPM, endpoints, variables de entorno y bloques de código.
- **Radios:** `rounded-[5px]` (`rounded-btn`) para botones e inputs; `rounded-[6px]` / `rounded-[8px]` para tablas, notas editoriales y tarjetas planas.
- **Notas editoriales / aclaraciones:** Usar superficie neutra (`bg-[#F8F9FA] dark:bg-[#111827]`) con borde neutro (`border-gray-200 dark:border-gray-800` y borde izquierdo discreto), sin fondos azules ni íconos decorativos llamativos.
- **Metadatos clave:** Presentar como fila tipográfica sobria (`<dl>` con separadores neutros) o dentro de tablas técnicas con bordes sutiles, evitando filas de tarjetas con bordes de colores.
- **Accesibilidad:** Áreas táctiles mínimas de `44×44px`, `:focus-visible` visible, soporte de `prefers-reduced-motion` y `html.a11y-reduce-motion`.
