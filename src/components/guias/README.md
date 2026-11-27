# Paquete de Guías de Vinculación e Identidad Digital (`src/components/guias`)

## Visión General
Implementa la experiencia editorial de 3 columnas de las **Guías de Vinculación Distritales**: árbol jerárquico izquierdo (`GuidesSidebarNav`), componentes técnicos y tablas limpias para el cuerpo central, y tabla de contenidos derecha con seguimiento activo de lectura (`GuideTocAside`). Incluye el subpaquete `identity/` para autenticación OIDC, Billetera Digital (`B-Wallet OID4VCI`) y verificación biométrica KYC para la ciudadanía.

## Interfaz
- `[GuidesSidebarNav.tsx:GuidesSidebarNav]`: Árbol jerárquico limpio en columna izquierda (solo número e identificador de título, sin tarjetas, subtítulos ni etiquetas de colores) con enlace a `#repositorio-normativo` y soporte oficial `bogotastack@alcaldiabogota.gov.co`.
- `[GuideTocAside.tsx:GuideTocAside]`: Índice lateral pegajoso (`En esta página`) con soporte progresivo para `scroll-target-group: auto` (`:target-current`) y respaldo `IntersectionObserver` sincronizado con `aria-current="location"`.
- `[MaturityMatrixTable.tsx:MaturityMatrixTable]` y `[HorizontalMomentsAxis.tsx:HorizontalMomentsAxis]`: Matriz de 4 niveles de madurez distrital y eje de momentos de experiencia para la ciudadanía.
- `[LanguageClaroChecklist.tsx:LanguageClaroChecklist]` y `[PlainLanguageComparisonCard.tsx:PlainLanguageComparisonCard]`: Autoevaluación de 6 filtros de Lenguaje Claro y comparador editorial.
- `[VerticalStepperPlayground.tsx:VerticalStepperPlayground]`, `[UxPrinciplesCards.tsx:UxPrinciplesCards]`, `[CodeBlock.tsx:CodeBlock]`, `[SdkCodeSnippet.tsx:SdkCodeSnippet]`: Componentes demostrativos y visores de código con copiado al portapapeles.
- **Subpaquete `identity/`:**
  - `[identity/BWalletOid4vciSimulator.tsx:BWalletOid4vciSimulator]`: Simulador de emisión y presentación de credenciales verificables (`OpenID4VCI` / `OpenID4VP`).
  - `[identity/Kyc4StepsWizard.tsx:Kyc4StepsWizard]`: Flujo de enrolamiento biométrico para la ciudadanía en 4 etapas.
  - `[identity/C4ArchitectureDiagram.tsx:C4ArchitectureDiagram]`, `[identity/AuthParadigmComparator.tsx:AuthParadigmComparator]`, `[identity/DxIntegrationTabs.tsx:DxIntegrationTabs]`, `[identity/IdentityGlossary.tsx:IdentityGlossary]`, `[identity/ValentinaJourneyCard.tsx:ValentinaJourneyCard]`: Diagramas C4, comparador de paradigmas federado vs. descentralizado, integración OIDC PKCE y glosario técnico.

## Invariantes
- `[GuideTocAside.tsx:GuideTocAside]`: El enlace activo en viewport debe reflejar siempre `aria-current="location"` además de la clase `.target-current`.

## Efectos Secundarios
- Observación de encabezados `<h2 id="...">` mediante `IntersectionObserver` en `GuideTocAside`.
- Uso de `navigator.clipboard.writeText` en bloques de código (`CodeBlock`, `SdkCodeSnippet`, `DxIntegrationTabs`).

## Verificación
- Verificación de tipos y compilación: `npx tsc --noEmit && npm run build`
