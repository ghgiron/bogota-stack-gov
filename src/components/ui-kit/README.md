# Paquete de Playgrounds y Matrices del Kit UI (`src/components/ui-kit`)

## Visión General
Contiene los laboratorios interactivos (*Playgrounds*), matrices de estados visuales y barras laterales de navegación del **Kit UI Distrital (`/kit-ui/*`)**. Permite a diseñadores y desarrolladores de las entidades distritales inspeccionar en vivo las variantes, estados (`default`, `hover`, `focus`, `active`, `disabled`, `error`), tokens CSS y código React/Tailwind de cada componente oficial.

## Interfaz
- `[SidebarKitUi.tsx:SidebarKitUi]` y `[SidebarLibrary.tsx:SidebarLibrary]`: Navegación lateral categorizada por Fundamentos (`Colores`, `Tipografía`, `Espaciados`, `Bordes`, `Iconos`) y Componentes (`Botones`, `Colapsables`, `Dropdowns`, `Inputs`, `Radio Buttons`).
- `[FoundationsTabs.tsx:FoundationsTabs]` y `[ComponentTabs.tsx:ComponentTabs]`: Conmutadores de pestañas para alternar entre Guía de Diseño, Especificación Técnica y Accesibilidad WCAG 2.2 AA.
- `[ButtonPlayground.tsx:ButtonPlayground]` y `[ButtonComponentTabs.tsx:ButtonComponentTabs]`: Simulador interactivo de botones institucionales (variantes `Primario #CC0E35`, `Secundario #FAB62D`, `Terciario #3366CC`, `Outline`, `Ghost`, estados de carga e iconos).
- `[InputPlayground.tsx:InputPlayground]`, `[InputStateMatrix.tsx:InputStateMatrix]` e `[InputTabs.tsx:InputTabs]`: Laboratorio de campos de texto con etiquetas `<label>`, textos de ayuda, estados de error (`aria-invalid`, `aria-describedby`) y campos bloqueados por principio *Once-Only*.
- `[DropdownPlayground.tsx:DropdownPlayground]`, `[DropdownStateMatrix.tsx:DropdownStateMatrix]` y `[DropdownTabs.tsx:DropdownTabs]`: Simulador de selectores desplegables accesibles con estados de foco y selección.
- `[RadioPlayground.tsx:RadioPlayground]`: Laboratorio de grupos de radio buttons con área táctil mínima de `44×44px`.
- `[AccordionComponentTabs.tsx:AccordionComponentTabs]`: Documentación interactiva de componentes colapsables/acordeones para divulgación progresiva de trámites.

## Invariantes
- Todo snippet de código exhibido en los playgrounds debe reflejar fielmente los tokens de [`/tokens.json`](../../../tokens.json) (`bg-primary`, `rounded-btn`, `min-h-touch`) y atributos ARIA obligatorios.
- Las matrices de estado (`InputStateMatrix`, `DropdownStateMatrix`) deben mostrar siempre triple codificación (color de borde + ícono + mensaje textual) en los estados de validación (`error`, `success`, `warning`).

## Efectos Secundarios
- Copiado de fragmentos de código al portapapeles del navegador (`navigator.clipboard.writeText`) con confirmación visual temporal (`copied = true`).

## Verificación
- Verificación de tipos y reglas A11y: `npx tsc --noEmit && npx biome check src/components/ui-kit`
