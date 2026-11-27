# Auditoría Red Team de Seguridad, Reglas Firestore y Privacidad (`docs/SECURITY.md`)

> **Proyecto:** Bogotá Stack — Biblioteca de recursos, documentación estratégica y técnica de la Alcaldía de Bogotá  
> **Metodología:** Auditoría Red Team de 6 controles de seguridad para Cloud Firestore, cadena de custodia de secretos en Next.js 14 App Router y matriz legal de protección de datos personales de la ciudadanía (**Ley 1581 de 2012**).

---

## 1. Resumen Ejecutivo y Calificación Red Team Actual vs. Objetivo

| Dimensión Auditada | Estado Actual (Evidencia en Repositorio) | Calificación Actual (`1–5`) | Calificación Objetivo Post-Sprint P0 |
|---|---|---|---|
| **1. Reglas de Cloud Firestore (`firestore.rules`)** | No existe archivo `firestore.rules` versionado en la raíz del proyecto (`DT-02`). Durante `next build`, Firestore Admin recibe `7 PERMISSION_DENIED` (HTTP 403) y activa el fallback en memoria para `guias`, `componentes_ui`, `apis_distritales` y `normativas`. | **`1.0 / 5`** | **`4.5 / 5`** (Con el archivo `firestore.rules` especificado en la Sección 2). |
| **2. Autenticación y Autorización en Backoffice y API** | Las rutas `/admin/*`, las Server Actions (`src/lib/actions/cms.ts`, `saveGuiaAction`, `deleteGuiaAction`) y `POST/PUT/DELETE /api/guides*` carecen de `src/middleware.ts` y validación de token de sesión (`DT-01`). | **`1.0 / 5`** | **`4.5 / 5`** (Con Firebase Auth / OIDC Distrital + `middleware.ts` + verificación en Server Actions). |
| **3. Custodia y Aislamiento de Secretos** | Existe [`.env.example`](../.env.example), [`.gitignore`](../.gitignore) bloquea `.env` y `.env*.local`, hay **0 llaves embebidas** en `src/` (`grep AIzaSy|gsk_|sk_live_ = 0`), y `FIREBASE_PRIVATE_KEY` / `GEMINI_API_KEY` solo se leen en módulos de servidor (`admin.ts`, `gemini.ts`). | **`4.0 / 5`** | **`5.0 / 5`** (Añadiendo test automatizado `INV-04` de aislamiento de bundle). |
| **4. Cabeceras de Seguridad de Transporte y Navegador** | [`vercel.json`](../vercel.json) aplica HSTS (`max-age=63072000; includeSubDomains; preload`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` y `Permissions-Policy`. | **`4.5 / 5`** | **`5.0 / 5`** (Añadiendo Content-Security-Policy — CSP). |
| **5. Protección de Datos Personales (PII) de la Ciudadanía** | No almacena PII real en bases de datos; la arquitectura de Identidad Digital documenta e implementa el patrón de seudonimización (`identityHash`) y credenciales verificables `OpenID4VCI`. | **`4.0 / 5`** | **`5.0 / 5`** |
| **CALIFICACIÓN GLOBAL PONDERADA** | **Bloqueante P0 en Backoffice y Reglas de Base de Datos** | **`1.5 / 5`** | **`>= 4.5 / 5`** |

---

## 2. Especificación Endurecida de `firestore.rules` (Lista para Despliegue en Sprint P0)

> **Regla de Gobernanza:** Cualquier creación o edición futura de `firestore.rules` debe someterse a revisión de pares de Seguridad de la Alcaldía de Bogotá, validación sintáctica con `npx firebase-tools deploy --only firestore:rules --dry-run` y pruebas contra el emulador local (`@firebase/rules-unit-testing`). *(De forma opcional, quienes utilicen asistentes de IA pueden apoyarse en [`docs/AGENTS.md`](./AGENTS.md)).*

El siguiente contrato cumple los **6 Controles Red Team** (*Default Deny*, *Authority Source via Custom Claims*, *Create == Update Schema Enforcement*, *Anti-DoS Size Limits*, *Type Safety* y *Public Read Only on Published Docs*):

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    // =========================================================================
    // 1. FUNCIONES AUXILIARES DE AUTORIZACIÓN Y VALIDACIÓN (RED TEAM HARDENED)
    // =========================================================================

    function isAuthenticated() {
      return request.auth != null;
    }

    // Autoridad basada estrictamente en Custom Claims firmados por Firebase Admin / OIDC Distrital
    // Jamás confiar en roles enviados dentro de request.resource.data
    function isDistritalAdmin() {
      return isAuthenticated() &&
        request.auth.token.email_verified == true &&
        (request.auth.token.role == "admin_distrital" || request.auth.token.admin == true);
    }

    function isValidString(val, minLen, maxLen) {
      return val is string && val.size() >= minLen && val.size() <= maxLen;
    }

    // Validador estricto para documentos de la colección 'guias' (Create y Update)
    function isValidGuia(data) {
      let allowedKeys = [
        "id", "codigo", "numeroIdentificador", "titulo", "slug", "resumen", "resumenEjecutivo",
        "estado", "categoria", "categoriaPrincipal", "audiencia", "audiencias", "nivelAccesibilidad",
        "bloquesContenido", "fechaActualizacion", "ultimaModificacion", "number", "title", "summary",
        "status", "category", "audiences", "accessibilityLevel", "badges",
        "blocks", "repoUrl", "relatedGuides", "author", "createdAt", "updatedAt"
      ];
      return data.keys().hasOnly(allowedKeys) &&
        isValidString(data.titulo, 3, 200) &&
        isValidString(data.slug, 2, 120) &&
        (data.estado in ["Borrador", "Revisión", "En Revisión", "Publicado"]) &&
        (data.bloquesContenido is list && data.bloquesContenido.size() <= 100);
    }

    // Validador estricto para 'componentes_ui' (Kit UI Bogotá)
    function isValidComponenteUI(data) {
      let allowedKeys = [
        "id", "nombre", "slug", "categoria", "descripcion",
        "codigoReact", "reglasAccesibilidad", "estado", "fechaActualizacion"
      ];
      return data.keys().hasOnly(allowedKeys) &&
        isValidString(data.nombre, 2, 120) &&
        isValidString(data.slug, 2, 120) &&
        isValidString(data.codigoReact, 1, 20000) &&
        (data.estado in ["Publicado", "Borrador"]);
    }

    // Validador estricto para 'apis_distritales' (Especificaciones REST)
    function isValidEspecificacionAPI(data) {
      let allowedKeys = [
        "id", "nombre", "metodo", "endpoint", "version", "descripcion",
        "ejemploCurl", "ejemploRespuestaJson", "estado", "fechaActualizacion"
      ];
      return data.keys().hasOnly(allowedKeys) &&
        isValidString(data.nombre, 2, 150) &&
        (data.metodo in ["GET", "POST", "PUT", "DELETE"]) &&
        isValidString(data.endpoint, 2, 300) &&
        (data.estado in ["Publicado", "Borrador"]);
    }

    // Validador estricto para documentos de la colección 'normativas' (Create y Update)
    function isValidNormativa(data) {
      let allowedKeys = [
        "id", "titulo", "descripcion", "entidadEmisora", "tematica",
        "nivelObligatoriedad", "urlTexto", "urlDescargaAdjunto", "fechaCreacion"
      ];
      return data.keys().hasOnly(allowedKeys) &&
        isValidString(data.titulo, 3, 200) &&
        isValidString(data.descripcion, 10, 2000) &&
        isValidString(data.entidadEmisora, 2, 150) &&
        isValidString(data.tematica, 2, 150) &&
        (data.nivelObligatoriedad in ["Estándar Distrital", "Lineamiento Distrital", "Ley Nacional", "Política Pública"]) &&
        isValidString(data.urlTexto, 8, 500);
    }

    // =========================================================================
    // 2. COLECCIÓN: guias (Catálogo de Guías de Vinculación)
    // =========================================================================
    match /guias/{guiaId} {
      allow read: if (resource != null && (resource.data.estado == "Publicado" || resource.data.status == "Publicado")) || isDistritalAdmin();
      allow create, update: if isDistritalAdmin() && isValidGuia(request.resource.data);
      allow delete: if isDistritalAdmin();
    }

    // =========================================================================
    // 3. COLECCIÓN: componentes_ui (Kit UI Bogotá)
    // =========================================================================
    match /componentes_ui/{componenteId} {
      allow read: if (resource != null && resource.data.estado == "Publicado") || isDistritalAdmin();
      allow create, update: if isDistritalAdmin() && isValidComponenteUI(request.resource.data);
      allow delete: if isDistritalAdmin();
    }

    // =========================================================================
    // 4. COLECCIÓN: apis_distritales (Especificaciones de APIs y Servicios)
    // =========================================================================
    match /apis_distritales/{apiId} {
      allow read: if (resource != null && resource.data.estado == "Publicado") || isDistritalAdmin();
      allow create, update: if isDistritalAdmin() && isValidEspecificacionAPI(request.resource.data);
      allow delete: if isDistritalAdmin();
    }

    // =========================================================================
    // 5. COLECCIÓN: normativas (Repositorio Normativo Distrital)
    // =========================================================================
    match /normativas/{normativaId} {
      allow read: if true;
      allow create, update: if isDistritalAdmin() && isValidNormativa(request.resource.data);
      allow delete: if isDistritalAdmin();
    }

    // =========================================================================
    // 6. DENEGACIÓN POR DEFECTO GLOBAL (DEFAULT DENY)
    // =========================================================================
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

---

## 3. Cadena de Custodia e Inventario de Variables de Entorno

| Variable | Ámbito Permitido | Archivo Donde se Consume | Nivel de Sensibilidad y Regla de Protección |
|---|---|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Cliente / Servidor | [`src/lib/firebase/client.ts`](../src/lib/firebase/client.ts) | **Pública controlada:** Identificador de proyecto web Firebase; su seguridad depende al 100% de `firestore.rules` y de la restricción de dominios HTTP Referrer en Google Cloud Console. |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `AUTH_DOMAIN`, `STORAGE_BUCKET`, `MESSAGING_SENDER_ID`, `APP_ID` | Cliente / Servidor | [`src/lib/firebase/client.ts`](../src/lib/firebase/client.ts) | **Pública:** Metadatos de conexión del SDK cliente. |
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` | **Exclusivo Servidor** | [`src/lib/firebase/admin.ts`](../src/lib/firebase/admin.ts) | **Confidencial:** Identidad de la cuenta de servicio IAM (`firebase-adminsdk`). Prohibido exponer en componentes `"use client"`. |
| `FIREBASE_PRIVATE_KEY` | **Exclusivo Servidor** | [`src/lib/firebase/admin.ts`](../src/lib/firebase/admin.ts) | **Secreto Crítico (P0):** Llave privada RSA PEM con privilegios administrativos de servidor. Jamás versionar en Git; rotar inmediatamente en Google Cloud IAM si se expone en logs o terminales compartidas. |
| `GEMINI_API_KEY` / `GOOGLE_GENERATIVE_AI_API_KEY` | **Exclusivo Servidor** | [`src/lib/ai/gemini.ts`](../src/lib/ai/gemini.ts) | **Secreto Crítico (P0):** Llave de consumo de Google AI Studio. Consumida únicamente desde el Route Handler `POST /api/chat`. |

---

## 4. Matriz de Cumplimiento Legal y Protección de Datos de la Ciudadanía

| Norma / Marco Legal | Obligación para Servicios Digitales Distritales | Cómo lo Implementa y Estandariza **Bogotá Stack** |
|---|---|---|
| **Ley Estatutaria 1581 de 2012 y Decreto 1377 de 2013** (Protección de Datos Personales en Colombia) | Minimización de datos, finalidad explícita, seguridad en el tratamiento y garantía de derechos **ARCO** (Acceso, Rectificación, Cancelación y Oposición) para la ciudadanía. | 1. En la Guía 2.3 ([`src/app/guias-de-vinculacion/autenticacion/page.tsx`](../src/app/guias-de-vinculacion/autenticacion/page.tsx#L390-L435)), se establece la arquitectura de **Seudonimización por `identityHash`**: la respuesta SOAP de Registraduría (ANI) y la biometría facial no se persisten en las bases de datos de las entidades; solo se almacena el hash seudonimizado no reversible.<br>2. El Building Block **`bb-consent`** ([`src/app/soluciones-compartidas/bb-consent/page.tsx`](../src/app/soluciones-compartidas/bb-consent/page.tsx)) estandariza el registro auditable del consentimiento y la revocación (derechos ARCO) por parte de la ciudadanía. |
| **Ley 2052 de 2020** (Ley Antitrámites) | Prohibición de exigir a la ciudadanía documentos, certificados o datos que ya reposen en la administración pública (*Principio Once-Only*). | Componente transaccional [`OnceOnlyForm.tsx`](../src/components/tramites/OnceOnlyForm.tsx) que precarga y bloquea (`readOnly`) los campos certificados vía bus de interoperabilidad distrital. |
| **Resolución 1519 de 2020** | Conformidad obligatoria con accesibilidad web **WCAG 2.1 / 2.2 Nivel AA** y transparencia en portales públicos. | Controles globales de accesibilidad en `HeaderBogota`, enlace `SkipToContent`, foco universal `:focus-visible`, áreas táctiles de `44×44px` y matrices `A11yMatrixTable`. |
| **Decreto Distrital 640 de 2025 y Decreto 575 de 2023** | Adopción obligatoria de Bogotá Stack, pasarela B-Pay, firma HMAC-SHA256 y gobernanza de datos distritales. | Documentación ejecutable y sandbox en `/soluciones-compartidas/*` y `/api/mock/payment/initiate`. |

---

## 5. Plan de Remediación de Seguridad Priorizado (`P0` → `P1` → `P2`)

1. **`P0` (Bloqueante antes de producción abierta):**
   - Implementar `src/middleware.ts` para interceptar todas las rutas `/admin/:path*` y los métodos `POST`, `PUT`, `DELETE` en `/api/guides/:path*`, exigiendo cookie de sesión firmada o JWT de Firebase Auth con claim `role === "admin_distrital"`.
   - Validar la sesión administrativa al inicio de cada Server Action en [`src/app/admin/guias/actions.ts`](../src/app/admin/guias/actions.ts) (en Next.js 14 las Server Actions son endpoints POST públicos si no validan sesión internamente).
   - Desplegar `firestore.rules` (Sección 2) y otorgar el rol `Cloud Datastore User` / `Firebase Admin` a la cuenta de servicio en Google Cloud IAM para eliminar el error `403 PERMISSION_DENIED`.
2. **`P1` (Alta Prioridad):**
   - Agregar *Rate Limiting* por IP (ej. ventana deslizante de 20 peticiones/minuto) en `POST /api/chat` y `POST /api/mock/payment/initiate` para prevenir agotamiento de cuota de Gemini API (DoS económico).
   - Sanitizar con `DOMPurify` (o renderizador seguro) cualquier bloque `content.text.html` en [`src/app/guias-de-vinculacion/[slug]/page.tsx`](../src/app/guias-de-vinculacion/[slug]/page.tsx) antes de inyectar HTML proveniente del CMS.
3. **`P2` (Media Prioridad):**
   - Añadir cabecera `Content-Security-Policy` (CSP) en `vercel.json` / `next.config.mjs`.
