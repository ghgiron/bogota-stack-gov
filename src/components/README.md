# Paquete de Componentes UI y de Dominio (`src/components`)

## Visión General
Agrupa los componentes React de **Bogotá Stack** organizados por dominio funcional bajo los principios editoriales 90/10 del **Kit UI Bogotá**: estructura institucional (`layout`), portal de inicio (`home`), guías de vinculación e identidad digital (`guias`, `guias/identity`), soluciones compartidas (`building-blocks`), sistema de diseño (`ui-kit`, `component-doc`, `ui`), herramientas de desarrollo (`dev-kit`), inteligencia artificial (`ia`, `ia-landing`, `ai`), normativa (`normativa`), patrones transaccionales (`tramites`) y backoffice (`admin`).

## Interfaz
- `[layout/*]`: `HeaderBogota`, `Header`, `GlobalSearchModal`, `FooterBogota`, `SkipToContent` (ver [`src/components/layout/README.md`](./layout/README.md)).
- `[guias/*]` y `[guias/identity/*]`: `GuidesSidebarNav`, `GuideTocAside`, `IaiFormulaBox`, `MaturityMatrixTable`, `LanguageClaroChecklist` y simuladores de identidad digital (ver [`src/components/guias/README.md`](./guias/README.md)).
- `[building-blocks/*]`: `BbPaymentCodeTabs` (pestañas limpias `cURL` / `TypeScript` con botón copiar para `bb-payment`), `SplitScreenSandbox`, `BbHeroHeader`, `BbTripleAudienceTabs`, `BbDarkSandboxConsole`.
- `[normativa/RepositorioNormativo.tsx:RepositorioNormativo]`: Región `<search>` semántica y tabla limpia de borde fino (`1px solid #E5E7EB`) con contenedor desplazable por teclado (`tabIndex={0}`).
- `[ui-kit/*]` y `[component-doc/*]`: Playgrounds interactivos, matrices de estado y tablas de accesibilidad `A11yMatrixTable` (ver [`src/components/ui-kit/README.md`](./ui-kit/README.md)).
- `[ia/*]` y `[ai/*]`: `PredictiveAssistantChat`, `BlueprintMaturityGauge`, `RequiredBuildingBlocksGrid`, `ApiEndpointsList`, `RecommendedUiComponents`.
- `[tramites/*]`: `OnceOnlyForm` (formulario con precarga bloqueada por interoperabilidad para la ciudadanía) y `StepperVertical`.
- `[admin/*]`: `AdminSidebar`, `AdminHeader`, `GuiasDataGrid`, `GuiaEditorTabs`, `BlockEditor`, `BuildingBlocksGrid`.
- `[ui/ButtonBogota.tsx:ButtonBogota]`: Primitivo de botón institucional con variantes `primary`, `secondary`, `tertiary`, `outline` y `ghost`.

## Invariantes
- Todo componente interactivo que utilice hooks de React (`useState`, `useEffect`, `useMemo`, `useRef`) o eventos del navegador debe declarar `"use client";` en su primera línea.
- Disciplina cromática 90/10: superficies neutras (`#FFFFFF`, `#F8F9FA`, `#E5E7EB`, `#1E1E1E`) reservando Rojo Bogotá (`#CC0E35`) para acciones primarias, estado activo y anillo `:focus-visible`.
- Todo contenedor horizontal de tablas anchas debe incluir `tabIndex={0}` y etiqueta accesible para navegación por teclado.

## Efectos Secundarios
- Componentes como `PredictiveAssistantChat` y `SplitScreenSandbox` realizan llamadas `fetch` cliente hacia `/api/chat` y `/api/mock/payment/initiate`.
- Componentes de `admin/` invocan Server Actions de `src/app/admin/guias/actions.ts`.

## Verificación
- Auditoría de tipos y compilación de rutas: `npx tsc --noEmit && npm run build`
