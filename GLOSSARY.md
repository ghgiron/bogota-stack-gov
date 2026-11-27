# Glosario Institucional y Técnico — Bogotá Stack (`GLOSSARY.md`)

> Referencia terminológica oficial para los equipos técnicos, de diseño y gobernanza de la **Alcaldía de Bogotá** y la **Unión Temporal (UT)**.  
> **Regla editorial transversal:** En toda documentación, interfaz y comunicación orientada a servicios distritales se utiliza el término **"ciudadanía"** (o *"persona usuaria"*).

---

## 1. Actores y Gobernanza Institucional

| Término / Sigla | Definición en el Contexto de Bogotá Stack |
|---|---|
| **Alcaldía de Bogotá** | Entidad rectora de la plataforma Bogotá Stack, de la experiencia digital para la ciudadanía, el Lenguaje Claro, la arquitectura compartida y los lineamientos de interoperabilidad del Distrito Capital. |
| **UT (Unión Temporal)** | Equipo contratista encargado de continuar el desarrollo, aseguramiento de calidad, integración y operación evolutiva del Portal Transaccional de Bogotá y de Bogotá Stack. |
| **CMS Distrital (`/admin/*`)** | Módulo integral de administración de contenidos de la Alcaldía de Bogotá respaldado en Cloud Firestore para gestionar y publicar en tiempo real Guías Técnicas (`guias`), Componentes UI (`componentes_ui`) y Especificaciones de APIs (`apis_distritales`). |
| **Portal Transaccional de Bogotá** | Punto de acceso digital unificado donde la ciudadanía consulta, gestiona y realiza trámites y servicios de las 57 entidades distritales. |
| **Entidades Distritales** | Secretarías sectoriales, institutos descentralizados, unidades administrativas especiales (ej. Catastro UAECD, Hacienda SHD, Movilidad SDM, Planeación SDP) y alcaldías locales que integran Bogotá Stack. |

---

## 2. Arquitectura, Estándares e Interoperabilidad Digital

| Término / Sigla | Definición Técnica y Referencia en el Repositorio |
|---|---|
| **Soluciones Compartidas (*Building Blocks*)** | Componentes modulares y reutilizables de arquitectura digital que proveen capacidades transversales a todas las entidades sin desarrollos duplicados. Catálogo en [`src/lib/data/buildingBlocksData.ts`](./src/lib/data/buildingBlocksData.ts) y rutas `/soluciones-compartidas/*`. |
| **B-Pay (`BB-PAY-04`)** | Bloque oficial de recaudo y pasarela de pagos distritales (PSE, tarjetas y billeteras con firma `HMAC-SHA256`). Sandbox interactivo en [`src/app/api/mock/payment/initiate/route.ts`](./src/app/api/mock/payment/initiate/route.ts). |
| **Identidad Digital Distrital (`BB-ID-01`)** | Federación de autenticación basada en **OIDC / OAuth 2.0 Distrital** con validación frente a la Registraduría Nacional (**RNEC / ANI**). Documentada en `/guias-de-vinculacion/autenticacion`. |
| **B-Wallet / OpenID4VCI y OpenID4VP** | Estándares abiertos para emisión (*Verifiable Credential Issuance*) y presentación (*Verifiable Presentation*) de credenciales digitales verificables en la billetera de la ciudadanía. Simulador en [`src/components/guias/identity/BWalletOid4vciSimulator.tsx`](./src/components/guias/identity/BWalletOid4vciSimulator.tsx). |
| **`identityHash` Seudonimizado** | Identificador criptográfico no reversible derivado del cotejo con Registraduría que permite a las entidades operar trámites sin almacenar biometría cruda ni datos sensibles innecesarios de la ciudadanía (Ley 1581 de 2012). |
| **Principio *Once-Only* (Una Sola Vez)** | Regla operativa derivada de la Ley 2052 de 2020 que prohíbe exigir a la ciudadanía documentos o datos que ya reposen en entidades del Distrito o del Estado. Implementación de referencia en [`src/components/tramites/OnceOnlyForm.tsx`](./src/components/tramites/OnceOnlyForm.tsx). |
| **IAI (Índice de Adopción e Integración)** | Indicador cuantitativo de madurez de vinculación de un trámite al ecosistema Bogotá Stack. Incluye la fórmula normativa del Decreto Distrital 207 de 2026 ([`IaiFormulaBox.tsx`](./src/components/guias/IaiFormulaBox.tsx)) y la fórmula predictiva de arquitectura ([`aiPredictorService.ts`](./src/lib/services/aiPredictorService.ts)). |
| **Carpeta Ciudadana Distrital** | Repositorio seguro personal donde se depositan automáticamente certificados, radicados y actos administrativos generados para la ciudadanía. |
| **Persistencia Híbrida (Firestore + Fallback en Memoria)** | Patrón de continuidad operativa de Bogotá Stack ([`src/lib/actions/cms.ts`](./src/lib/actions/cms.ts), [`src/lib/firebase/db.ts`](./src/lib/firebase/db.ts), [`src/lib/firebase/normativa.ts`](./src/lib/firebase/normativa.ts)) que utiliza Cloud Firestore Admin SDK como fuente primaria y conmuta automáticamente a almacenes en memoria (`globalThis`) cuando no existen credenciales locales o falla la conexión cloud. |

---

## 3. Marco Normativo Aplicable

| Norma | Alcance dentro de Bogotá Stack |
|---|---|
| **Decreto Distrital 640 de 2025** | Adopción de Bogotá Stack como estándar distrital para servicios digitales y pasarela B-Pay. |
| **Decreto Distrital 575 de 2023** | Directrices de gobernanza de datos distritales, intercambio federado e Infraestructura de Datos de Bogotá (IDB). |
| **Decreto Distrital 207 de 2026** | Modelo de Entidad Integrada e Índice de Adopción e Integración (IAI) orientado a la ciudadanía. |
| **Decreto Distrital 839 de 2023** | Política Pública Distrital de Racionalización de Trámites y estrategia contra la burocracia. |
| **Resolución 1519 de 2020** | Anexo técnico nacional que exige accesibilidad web **WCAG 2.1 / 2.2 Nivel AA** y estándares de transparencia en portales públicos. |
| **Ley 2052 de 2020 (Ley Antitrámites)** | Digitalización de trámites, cero papel y principio *Once-Only* en favor de la ciudadanía. |
| **Ley Estatutaria 1581 de 2012 y Derechos ARCO** | Régimen General de Protección de Datos Personales en Colombia y garantía de los derechos de **Acceso, Rectificación, Cancelación y Oposición (ARCO)** de la ciudadanía. |

---

## 4. Diseño, Accesibilidad e Ingeniería de Software

| Término / Sigla | Definición |
|---|---|
| **Disciplina Cromática 90/10 (Kit UI Bogotá)** | Principio visual editorial de Bogotá Stack: 90 % de superficies neutras limpias (`#FFFFFF`, `#F8F9FA`, `#E5E7EB`, `#1E1E1E`) y Rojo Bogotá (`#CC0E35`) reservado exclusivamente para acciones primarias, enlaces activos y foco de teclado. |
| **WCAG 2.2 Nivel AA** | Pautas de Accesibilidad para el Contenido Web (*Web Content Accessibility Guidelines*) del W3C: contraste mínimo `4.5:1` en texto normal, `3:1` en componentes gráficos, operación 100 % por teclado, foco `:focus-visible` y áreas táctiles mínimas (`44×44px` en Bogotá Stack). |
| **Lenguaje Claro** | Metodología de comunicación pública que garantiza que la ciudadanía comprenda instrucciones, formularios y mensajes de error en una primera lectura, sin jerga jurídica ni códigos técnicos crudos. Guía en `/guias-de-vinculacion/lenguaje-claro`. |
| **Tokens W3C DTCG (`/tokens.json`)** | Estándar abierto del *Design Tokens Community Group* para expresar colores, tipografías y radios en 3 capas (`primitive` → `semantic` → `component`) sincronizables entre diseño y código. Ver [`tokens.json`](./tokens.json) y [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md). |
| **Contratos Locales por Módulo (`src/**/README.md`)** | Documentos técnicos concisos ubicados dentro de cada subcarpeta relevante de `src/` que detallan en 5 secciones estándar (*Visión General*, *Interfaz*, *Invariantes*, *Efectos Secundarios* y *Verificación*) las reglas exactas de ese módulo para evitar desactualización (*drift*). |
| **Deuda Técnica (`DT-*`) e Invariantes (`INV-*`)** | Códigos trazables usados en [`docs/PRD.md`](./docs/PRD.md) (`DT-01..DT-12`) y [`docs/TESTING.md`](./docs/TESTING.md) (`INV-01..INV-09`) para priorizar remediaciones (`P0`, `P1`, `P2`) y pruebas automatizadas. |
| **CWV (Core Web Vitals)** | Métricas clave de experiencia de usuario en navegador: **LCP** (*Largest Contentful Paint* `<= 2.5s`), **INP** (*Interaction to Next Paint* `<= 200ms`) y **CLS** (*Cumulative Layout Shift* `<= 0.1`). |
