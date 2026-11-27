# Arquitectura de Software y Modelo de Datos (`docs/ARCHITECTURE.md`)

> **Proyecto:** Bogotá Stack — Plataforma B2G de Estandarización Digital y Servicios a la Ciudadanía  
> **Entidad Rectora:** Alcaldía de Bogotá  
> **Stack Principal:** Next.js 14.2 (App Router, React Server Components, Server Actions, Route Handlers) + TypeScript 5.6 + Tailwind CSS 3.4 + Cloud Firestore (`firebase-admin` / `firebase`) + Google Generative AI (`@google/generative-ai`).

---

## 1. Visión Arquitectónica por Capas (Diagrama de Contenedores C4)

```mermaid
flowchart TB
  subgraph ACTORES ["Personas Usuarias del Ecosistema"]
    CIU["Ciudadanía\n(Trámites integrados / Consulta normativa)"]
    DEV["Equipos Técnicos y UX Distritales\n(57 Entidades de Bogotá D.C.)"]
    ADM["Administrador Rector\n(Alcaldía de Bogotá)"]
  end

  subgraph NEXTJS ["Contenedor Web: Bogotá Stack (Next.js 14.2 App Router — Node.js Runtime)"]
    subgraph PRESENTATION ["1. Capa de Presentación (src/app/* + src/components/*)"]
      PUB["Rutas Públicas SSR / SSG\n(/, /empezar, /guias-de-vinculacion,\n/soluciones-compartidas, /kit-ui, /ia-distrital)"]
      BO["CMS Integral Alcaldía de Bogotá (/admin/*)\n(Dashboard Resumen/Componentes/APIs, Editor Guías)"]
      PLAY["Simuladores y Playgrounds Client ('use client')\n(B-Wallet OID4VCI, KYC 4 Pasos, SplitScreenSandbox,\nOnceOnlyForm, PredictiveAssistantChat)"]
    end

    subgraph BFF ["2. Capa BFF / Controladores de Servidor (Server Actions & Route Handlers)"]
      SA_CMS["Server Actions CMS Integral\n(src/lib/actions/cms.ts)"]
      SA_GUIAS["Server Actions Guías Legacy/Compat\n(src/app/admin/guias/actions.ts)"]
      SA_NORM["Motor Normativa\n(src/lib/firebase/normativa.ts)"]
      API_CHAT["POST /api/chat\n(Streaming ReadableStream)"]
      API_GUIDES["GET/POST /api/guides\nGET/PUT/DELETE /api/guides/[id]"]
      API_BPAY["POST /api/mock/payment/initiate\n(Simulador Firma HMAC-SHA256 B-Pay)"]
    end

    subgraph DOMAIN_INFRA ["3. Capa de Dominio, Persistencia Híbrida e IA (src/lib/* + src/types/*)"]
      IAI_SVC["Motor Predictivo e IAI\n(src/lib/services/aiPredictorService.ts)"]
      AI_GEMINI["Conector Gemini + Fallback Stream\n(src/lib/ai/gemini.ts + prompts.ts)"]
      DB_GUIAS["Motor Híbrido Firestore\n(src/lib/firebase/db.ts + src/lib/db/*)"]
      MEM_STORE["Stores Singleton de Contingencia en Memoria\n(globalThis.__bogotaStackCmsGuides,\n__bogotaStackCmsComponents, __bogotaStackCmsApis,\n__normativasMemoryStore)"]
    end
  end

  subgraph EXTERNAL ["Servicios Cloud Externos (Google Cloud / Firebase)"]
    FIRESTORE[("Cloud Firestore\nguias · componentes_ui\napis_distritales · normativas")]
    GEMINI_CLOUD["Google Generative AI API\n(Modelo: gemini-1.5-flash)"]
  end

  CIU --> PUB
  DEV --> PUB
  DEV --> PLAY
  ADM --> BO

  PUB --> SA_CMS
  PUB --> DB_GUIAS
  PUB --> SA_NORM
  BO --> SA_CMS
  BO --> SA_GUIAS
  PLAY --> API_CHAT
  PLAY --> API_BPAY
  PLAY --> IAI_SVC

  SA_CMS --> DB_GUIAS
  SA_GUIAS --> DB_GUIAS
  API_GUIDES --> DB_GUIAS
  API_CHAT --> AI_GEMINI

  SA_CMS -->|"1. Primario (gRPC Admin SDK)"| FIRESTORE
  SA_CMS -.->|"2. Fallback automático si 403 / Offline"| MEM_STORE
  DB_GUIAS -->|"1. Primario (gRPC Admin SDK)"| FIRESTORE
  DB_GUIAS -.->|"2. Fallback automático"| MEM_STORE
  SA_NORM -->|"1. Primario (gRPC Admin SDK)"| FIRESTORE
  SA_NORM -.->|"2. Fallback automático"| MEM_STORE
  AI_GEMINI -->|"1. Primario (HTTPS Stream)"| GEMINI_CLOUD
  AI_GEMINI -.->|"2. Fallback createSimulatedStream()"| PLAY
```

---

## 2. Patrón de Persistencia Híbrida y Alta Disponibilidad (Firestore + Memoria)

Una decisión arquitectónica fundamental de **Bogotá Stack** es su **resiliencia ante fallos de infraestructura externa** (cuando un desarrollador clona el repositorio sin credenciales `.env.local` o cuando las reglas de IAM/Firestore devuelven `7 PERMISSION_DENIED` durante compilaciones estáticas).

### 2.1 Flujo de Lectura, Escritura y Revalidación ISR/SSR en el CMS

```mermaid
sequenceDiagram
  autonumber
  actor Admin as Administrador Alcaldía de Bogotá (/admin/*)
  participant SA as Server Actions CMS (src/lib/actions/cms.ts)
  participant FS as Cloud Firestore (guias / componentes_ui / apis_distritales)
  participant Mem as Stores en Memoria (globalThis)
  participant Cache as Next.js Cache (revalidatePath)

  Admin->>SA: guardarGuia() / guardarComponente() / guardarApi()
  SA->>SA: Valida campos obligatorios + limpia undefined
  alt Firebase Admin Configurado y Conectado
    SA->>FS: docRef.set(payloadLimpio, { merge: true })
    FS-->>SA: Confirmación de escritura
  else Sin Credenciales o Error gRPC (403 / Timeout)
    SA->>SA: Log conciso de contingencia local
  end
  SA->>Mem: Actualiza store en memoria (consistencia inmediata)
  Mem-->>SA: Estado en memoria actualizado
  SA->>Cache: revalidatePath('/admin/dashboard', '/admin/guias', '/guias-de-vinculacion', '/kit-ui', '/soluciones-compartidas')
  SA-->>Admin: { ok: true, id, mensaje, data }
```

### 2.2 Reglas de Sanitización y Normalización de Datos
1. **Eliminación Recursiva de `undefined` (`cleanUndefined`):** Cloud Firestore Admin SDK lanza error en tiempo de ejecución si un documento JSON anidado contiene llaves con valor `undefined`. [`src/lib/actions/cms.ts`](../src/lib/actions/cms.ts), [`src/lib/firebase/db.ts`](../src/lib/firebase/db.ts) y [`src/lib/firebase/normativa.ts`](../src/lib/firebase/normativa.ts) limpian todo payload antes de invocar `docRef.set()`.
2. **Normalización Bidireccional (`normalizeGuia` y `normalizeGuiaDistrital`):** Definidas en [`src/types/guide.ts`](../src/types/guide.ts) y [`src/types/cms.ts`](../src/types/cms.ts), garantizan compatibilidad total entre el esquema editorial simplificado (`BloqueSeccionGuia[]` con `subtitulo`, `cuerpoMarkdown`, `codigoOpcional`) y los documentos de bloques modulares de guías (`GuiaVinculacion`).

---

## 3. Esquema de las 4 Colecciones en Cloud Firestore

### 3.1 Colección `guias` ([`src/types/cms.ts:GuiaDistrital`](../src/types/cms.ts) y [`src/types/guide.ts:GuiaVinculacion`](../src/types/guide.ts))
| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `id` | `string` | Sí | Identificador del documento en Firestore (alineado al `slug`). |
| `codigo` / `numeroIdentificador` | `string` | Sí | Numeración jerárquica oficial (ej. `"1.1"`, `"2.3"`). |
| `slug` | `string` | Sí | Identificador URL amigable normalizado sin diacríticos (ej. `"autenticacion"`). |
| `titulo` | `string` | Sí | Título institucional de la guía técnica. |
| `resumen` / `resumenEjecutivo` | `string` | Sí | Síntesis del propósito de la guía para tablas y metadatos SEO. |
| `categoria` | `"Gobernanza" \| "Interoperabilidad" \| "Diseño y UX" \| "Arquitectura" \| "Seguridad"` | Sí | Categoría del ecosistema distrital. |
| `audiencia` | `"Directivo" \| "UX / UI" \| "Ingeniería"` | Sí | Audiencia principal (compatible con arreglo `audiencias: string[]`). |
| `estado` | `"Publicado" \| "Borrador" \| "En Revisión"` | Sí | Estado del flujo editorial. |
| `bloquesContenido` | `BloqueSeccionGuia[] \| ContentBlock[]` | Sí | Secciones de contenido con subtítulo, cuerpo Markdown y bloque de código opcional. |
| `fechaActualizacion` | `string` (ISO 8601) | Sí | Marca temporal de última actualización. |

### 3.2 Colección `componentes_ui` ([`src/types/cms.ts:ComponenteUI`](../src/types/cms.ts))
| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `id` | `string` | Sí | Identificador del documento del componente UI. |
| `nombre` | `string` | Sí | Nombre oficial del componente en el Kit UI Bogotá (ej. `"Botón Primario Bogotá"`). |
| `slug` | `string` | Sí | Identificador URL amigable. |
| `categoria` | `"Acciones" \| "Formularios" \| "Navegación" \| "Retroalimentación" \| "Estructura"` | Sí | Clasificación dentro del Kit UI Bogotá. |
| `descripcion` | `string` | Sí | Propósito y reglas de uso sobrio 90/10. |
| `codigoReact` | `string` | Sí | Snippet reutilizable React + Tailwind CSS listo para copiar. |
| `reglasAccesibilidad` | `string[]` | Sí | Criterios verificables WCAG 2.2 AA (contraste, foco, roles ARIA). |
| `estado` | `"Publicado" \| "Borrador"` | Sí | Control de visibilidad pública en `/kit-ui`. |
| `fechaActualizacion` | `string` (ISO 8601) | Sí | Marca temporal de última edición. |

### 3.3 Colección `apis_distritales` ([`src/types/cms.ts:EspecificacionAPI`](../src/types/cms.ts))
| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `id` | `string` | Sí | Identificador del documento de especificación API. |
| `nombre` | `string` | Sí | Nombre del servicio compartido (ej. `"Pasarela Distrital B-Pay"`). |
| `metodo` | `"GET" \| "POST" \| "PUT" \| "DELETE"` | Sí | Verbo HTTP del endpoint. |
| `endpoint` | `string` | Sí | Ruta del recurso (ej. `"/v1/payments/initiate"`). |
| `version` | `string` | Sí | Versión semántica del contrato (ej. `"v1.4.0"`). |
| `descripcion` | `string` | Sí | Descripción técnica orientada a integradores distritales. |
| `ejemploCurl` | `string` | Sí | Ejemplo ejecutable `cURL` sin credenciales reales. |
| `ejemploRespuestaJson` | `string` | Sí | Payload JSON de respuesta esperada. |
| `estado` | `"Publicado" \| "Borrador"` | Sí | Control de publicación en vivo en `/soluciones-compartidas/apis`. |
| `fechaActualizacion` | `string` (ISO 8601) | Sí | Marca temporal de última actualización. |

### 3.4 Colección `normativas` ([`src/lib/firebase/normativa.ts:NormativaDistrital`](../src/lib/firebase/normativa.ts))
| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `id` | `string` | Sí | Slug derivado del título (ej. `"decreto-distrital-640-2025"`). |
| `titulo` | `string` | Sí | Nombre oficial del instrumento legal. |
| `descripcion` | `string` | Sí | Objeto y alcance de la norma respecto a Bogotá Stack y la ciudadanía. |
| `entidadEmisora` | `string` | Sí | Entidad que expide la norma (ej. `"Alcaldía de Bogotá"`). |
| `tematica` | `string` | Sí | Ámbito técnico o jurídico (ej. `"Interoperabilidad & Datos"`). |
| `nivelObligatoriedad` | `"Estándar Distrital" \| "Lineamiento Distrital" \| "Ley Nacional" \| "Política Pública"` | Sí | Nivel jerárquico de cumplimiento. |
| `urlTexto` | `string` (URL) | Sí | Enlace oficial al texto normativo. |
| `urlDescargaAdjunto` | `string` (URL) | No | Enlace opcional al anexo técnico. |
| `fechaCreacion` | `string` (ISO 8601) | Sí | Fecha de expedición o registro. |

---

## 4. Contratos de API Routes y Motores de IA Distrital

### 4.1 Streaming Conversacional (`POST /api/chat`)
- **Implementación:** [`src/app/api/chat/route.ts`](../src/app/api/chat/route.ts) → [`src/lib/ai/gemini.ts:generateDistritalChatStream`](../src/lib/ai/gemini.ts).
- **Runtime:** `nodejs`.
- **Modelo Primario:** `gemini-1.5-flash` con instrucción de sistema `BOGOTA_STACK_SYSTEM_PROMPT` (`temperature: 0.3`, `maxOutputTokens: 2048`).
- **Mecanismo de Contingencia:** Si `GEMINI_API_KEY` no está definida o el servicio externo falla, conmuta automáticamente a `createSimulatedStream(userQuery)`, emitiendo chunks codificados en UTF-8 cada `25ms` con arquitectura específica sobre *Once-Only*, *Steppers* o *B-Pay*.

### 4.2 Motor de Cálculo del Índice de Adopción e Integración (IAI)
El repositorio modela dos perspectivas complementarias del **IAI**:
1. **Fórmula Normativa de Gobernanza (Decreto Distrital 207 de 2026 — [`src/components/guias/IaiFormulaBox.tsx`](../src/components/guias/IaiFormulaBox.tsx)):**
   $$\text{IAI}_{\text{Gobernanza}} = 0.25(\text{ID}) + 0.20(\text{IO}) + 0.20(\text{UX}) + 0.20(\text{PA}) + 0.15(\text{DC})$$
   Donde `ID` = Identidad Digital, `IO` = Interoperabilidad, `UX` = Usabilidad y Accesibilidad WCAG 2.2 AA, `PA` = Pasarela B-Pay, `DC` = Datos Abiertos y Carpeta Ciudadana.
2. **Fórmula Predictiva de Complejidad Técnica (Matriz de Madurez Distrital 4.0 — [`src/lib/services/aiPredictorService.ts:calculateIaiScore`](../src/lib/services/aiPredictorService.ts#L358-L366)):**
   $$\text{IAI}_{\text{Blueprint}} = 0.30(N) + 0.25(T) + 0.20(S) + 0.15(D) + 0.10(O)$$
   Donde $N$ = Impacto de Negocio/Ciudadanía (`30%`), $T$ = Complejidad Técnica (`25%`), $S$ = Seguridad e Identidad (`20%`), $D$ = Dependencias Inter-entidad (`15%`) y $O$ = SLA y Operación (`10%`).

---

## 5. Configuración de Despliegue y Cabeceras de Seguridad

- **[`next.config.mjs`](../next.config.mjs):** Configura `experimental.serverComponentsExternalPackages: ["firebase-admin"]` para evitar que Webpack intente empaquetar las dependencias nativas de Node.js/gRPC de Firebase Admin dentro de los chunks de servidor.
- **[`vercel.json`](../vercel.json):** Aplica cabeceras de endurecimiento HTTP en todas las rutas `/(.*)`:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `X-XSS-Protection: 1; mode=block`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
