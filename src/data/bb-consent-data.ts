/**
 * Fuente de datos estructurada para el Building Block de Consentimiento (bb-consent)
 * Alcaldía de Bogotá — Secretaría General (SGAB)
 *
 * Especificación técnica agnóstica a la infraestructura, orientada a equipos de
 * desarrollo y arquitectura de las entidades distritales. Alineada con GovStack
 * Consent BB v1.3.0, ISO/TS 17975:2022 y la Ley Estatutaria 1581 de 2012.
 *
 * Compatible con los bloques modulares del Backoffice SGAB
 * (`texto`, `codigo`, `matrix`, `diagram`, `alerta`, `componente`).
 */

import type { ComponenteUI, EspecificacionAPI } from "@/types/cms";
import { type ContentBlock, type GuiaVinculacion, normalizeGuia } from "@/types/guide";

export interface BbConsentMetadata {
  code: string;
  slug: string;
  guideId: string;
  guideNumber: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  govstackVersion: string;
  legalFramework: string;
  standardAlignment: string;
  webComponentPackage: string;
  summaryMetrics: {
    label: string;
    value: string;
    detail: string;
  }[];
}

export interface BbConsentLifecyclePhase {
  step: number;
  id: string;
  name: string;
  actor: string;
  summary: string;
  technicalMechanism: string;
  artifact: string;
}

export interface BbConsentAdoptionRoute {
  id: "A" | "B" | "C";
  badge: string;
  title: string;
  recommendedFor: string;
  integrationMechanism: string;
  entityResponsibilities: string;
}

export interface BbConsentAuthorizationType {
  type: "boolean" | "string" | "date" | "number" | "choice" | "multichoice";
  label: string;
  constraints: string;
  exampleValue: string;
}

export const BB_CONSENT_METADATA: BbConsentMetadata = {
  code: "bb-consent",
  slug: "bb-consent",
  guideId: "guia-bb-consent",
  guideNumber: "1.10",
  eyebrow: "BUILDING BLOCK · SEGURIDAD Y PRIVACIDAD · GOVSTACK v1.3.0",
  title: "BB Consentimiento y Protección de Datos (bb-consent)",
  subtitle:
    "Componente transversal para gestionar políticas de tratamiento de datos, capturar autorizaciones informadas de la ciudadanía y conservar evidencia verificable con firmas criptográficas, en cumplimiento de la Ley 1581 de 2012 e ISO/TS 17975:2022.",
  govstackVersion: "GovStack Consent BB v1.3.0",
  legalFramework: "Ley Estatutaria 1581 de 2012 · ISO/TS 17975:2022",
  standardAlignment: "OpenAPI 3.0.3 · AsyncAPI 3.1.0 · ISO 8601 · RFC 7159",
  webComponentPackage: "@sgab-bb-consent/consent-capture",
  summaryMetrics: [
    {
      label: "Estándar y Normativa",
      value: "GovStack v1.3.0 · Ley 1581/2012",
      detail: "Alineado con ISO/TS 17975:2022",
    },
    {
      label: "Rutas de Adopción",
      value: "Web Component · REST API · Instancia Propia",
      detail: "3 modalidades de integración",
    },
    {
      label: "Privacidad por Diseño",
      value: "SHA-256 + JWS ES256",
      detail: "Seudonimización del titular y revisiones firmadas",
    },
    {
      label: "Contratos de Interfaz",
      value: "OpenAPI 3.0.3 · AsyncAPI 3.1.0",
      detail: "Integración síncrona y basada en eventos",
    },
  ],
};

export const BB_CONSENT_LIFECYCLE_PHASES: BbConsentLifecyclePhase[] = [
  {
    step: 1,
    id: "definicion",
    name: "1. Definición",
    actor: "Entidad distrital (Responsable del Tratamiento)",
    summary:
      "La entidad publica una Política de Datos reutilizable que establece jurisdicción, sector, plazo de retención declarado y URL permanente del texto jurídico.",
    technicalMechanism:
      "Operaciones administrativas de gestión de políticas bajo contrato OpenAPI 3.0.3 con inmutabilidad de URL por versión (UrlImmutableForVersion).",
    artifact: "Agregado Policy con revisión inicial firmada (JWS ES256)",
  },
  {
    step: 2,
    id: "preparacion",
    name: "2. Preparación",
    actor: "Equipo funcional y jurídico de la entidad",
    summary:
      "Se configura el Acuerdo de Consentimiento vinculando una copia congelada de la política, la finalidad, la base legal y entre 1 y 20 autorizaciones tipadas.",
    technicalMechanism:
      "Operaciones administrativas de acuerdos de consentimiento. La política asociada permanece inmutable salvo invocación explícita de refreshPolicy.",
    artifact: "Agregado DataAgreement activo con currentRevisionHash",
  },
  {
    step: 3,
    id: "captura",
    name: "3. Captura",
    actor: "La ciudadanía (Titular / Individual)",
    summary:
      "La ciudadanía revisa el acuerdo completo, responde cada autorización de forma granular o retira su consentimiento en cualquier momento.",
    technicalMechanism:
      "Web Component @sgab-bb-consent/consent-capture o API REST de captura con control optimista (expectedRevisionHash), seudonimización SHA-256 + UUID v5 y bandera canContinue.",
    artifact: "Agregado ConsentRecord firmado (state: signed) y evento AsyncAPI",
  },
  {
    step: 4,
    id: "prueba",
    name: "4. Prueba y Verificación",
    actor: "Sistemas consumidores y auditoría DPO",
    summary:
      "La entidad demuestra la vigencia e integridad de cada autorización y los sistemas consumidores aplican cambios o retiros sobre su proyección local.",
    technicalMechanism:
      "Consumo de eventos en bus de mensajería asíncrona (Kafka / MQTT) y verificación criptográfica offline de firmas JWS ES256 y cadena de hashes.",
    artifact: "Cadena de revisiones verificable offline (serializedHash + JWS ES256)",
  },
];

export const BB_CONSENT_ADOPTION_ROUTES: BbConsentAdoptionRoute[] = [
  {
    id: "A",
    badge: "Recomendada · Web",
    title: "Modalidad A — Caja Web Embebible",
    recommendedFor:
      "Formularios y trámites web que requieren capturar consentimientos con lectura obligatoria del acuerdo, validación tipada y control de avance inmediato.",
    integrationMechanism:
      "Integración directa del Web Component @sgab-bb-consent/consent-capture conectado al API Gateway con validación OpenAPI, control optimista expectedRevisionHash y bandera canContinue.",
    entityResponsibilities:
      "Registrar la política y el acuerdo, enviar el JWT válido y la cabecera organization-id, escuchar el estado canContinue y suscribirse a los eventos de cambio.",
  },
  {
    id: "B",
    badge: "Omnicanal · REST",
    title: "Modalidad B — Consumo Directo de API REST",
    recommendedFor:
      "Aplicaciones móviles nativas, chatbots (WhatsApp o Webchat), canales de atención asistida y backends institucionales con interfaz propia.",
    integrationMechanism:
      "Consumo directo de los endpoints GET /agreement/{agreementId}, POST /consent-record y POST /consent-record/{consentRecordId}/withdraw desde el canal o backend de la entidad.",
    entityResponsibilities:
      "Presentar el texto íntegro del acuerdo, validar los 6 tipos de autorización, enviar expectedRevisionHash, gestionar errores de dominio y mantener su proyección local vía AsyncAPI.",
  },
  {
    id: "C",
    badge: "Autónoma · Contenedores",
    title: "Modalidad C — Despliegue de Instancia Propia",
    recommendedFor:
      "Entidades con requisitos de despliegue dedicado en infraestructura propia (on-premise o cualquier nube) bajo orquestación de contenedores.",
    integrationMechanism:
      "Despliegue contenerizado del servicio con base de datos documental compatible con MongoDB/NoSQL, API Gateway con validación OpenAPI y bus de eventos Kafka / MQTT.",
    entityResponsibilities:
      "Operar los contenedores, gestionar claves criptográficas ES256 y AES-GCM, configurar respaldos y preservar compatibilidad estricta con los contratos OpenAPI 3.0.3 y AsyncAPI 3.1.0.",
  },
];

export const BB_CONSENT_AUTHORIZATION_TYPES: BbConsentAuthorizationType[] = [
  {
    type: "boolean",
    label: "Booleano (Sí / No)",
    constraints: "Inicia siempre desmarcado; prohíbe casillas premarcadas.",
    exampleValue: "true",
  },
  {
    type: "string",
    label: "Texto libre controlado",
    constraints: "Cadena de texto con longitud máxima de 500 caracteres.",
    exampleValue: '"Autorizo contacto por correo alterno"',
  },
  {
    type: "date",
    label: "Fecha calendario",
    constraints: "Formato estricto ISO 8601 (AAAA-MM-DD).",
    exampleValue: '"2027-11-27"',
  },
  {
    type: "number",
    label: "Numérico",
    constraints: "Valor numérico validado según rango del acuerdo.",
    exampleValue: "3",
  },
  {
    type: "choice",
    label: "Selección única",
    constraints: "Catálogo de 2 a 20 opciones (hasta 200 caracteres cada una).",
    exampleValue: '"billetera_digital"',
  },
  {
    type: "multichoice",
    label: "Selección múltiple",
    constraints: "Arreglo de opciones válidas dentro del catálogo (2 a 20 opciones).",
    exampleValue: '["correo_electronico", "carpeta_ciudadana"]',
  },
];

const WEB_COMPONENT_QUICKSTART_TSX = `// Modalidad A: Integración del Web Component @sgab-bb-consent/consent-capture
// El trámite nunca recibe ni almacena el número de documento: el BB seudonimiza con SHA-256 + UUID v5.
import "@sgab-bb-consent/consent-capture";

interface ConsentStateDetail {
  canContinue: boolean;
  consentRecordId?: string;
  optIn: boolean;
  complete: boolean;
}

export function ConsentCaptureField({
  agreementId,
  organizationId,
  accessToken,
  onStateChange,
}: {
  agreementId: string;
  organizationId: string;
  accessToken: string;
  onStateChange: (detail: ConsentStateDetail) => void;
}) {
  return (
    <sgab-consent-capture
      api-base-url="https://api.alcaldiabogota.gov.co/api/portal-transaccional/bbconsent/consent-capture"
      agreement-id={agreementId}
      organization-id={organizationId}
      auth-token={accessToken}
      require-full-read="true"
      onConsentStateChanged={(event: CustomEvent<ConsentStateDetail>) => {
        onStateChange(event.detail);
      }}
    />
  );
}`;

const DATA_MODELS_EXAMPLE_JSON = `{
  "policy": {
    "id": "pol-programas-sociales-v1",
    "name": "Política de Tratamiento de Datos — Programas Sociales Distritales",
    "version": "1.0.0",
    "url": "https://api.alcaldiabogota.gov.co/politicas/tratamiento-datos/v1",
    "jurisdiction": "CO-DC",
    "industrySector": "Public Administration",
    "dataRetentionPeriodDays": 1825,
    "geographicRestriction": "CO",
    "storageLocation": "CO-DC",
    "companyIds": ["entidad-distrital-001"],
    "deleted": false,
    "currentRevisionHash": "a94a8fe5ccb19ba61c4c0873d391e987982fbbd3"
  },
  "dataAgreement": {
    "id": "agr-subsidio-hogar-2026",
    "title": "Autorización de consulta de registros para subsidio distrital",
    "version": "1.0.0",
    "purpose": "Validar requisitos de elegibilidad y gestionar la entrega del beneficio a la ciudadanía.",
    "lawfulBasis": "consent",
    "dpia": {
      "date": "2026-10-15",
      "summaryUrl": "https://api.alcaldiabogota.gov.co/dpia/agr-subsidio-hogar-2026"
    },
    "policyId": "pol-programas-sociales-v1",
    "policyRevisionHash": "a94a8fe5ccb19ba61c4c0873d391e987982fbbd3",
    "active": true,
    "currentRevisionHash": "7c4a8d09ca3762af61e59520943dc26494f8941b",
    "data": [
      { "id": "auth-consulta-registros", "type": "boolean", "required": true, "label": "Autorizo consultar mi clasificación socioeconómica" },
      { "id": "auth-contacto-alterno", "type": "string", "required": false, "maxLength": 500, "label": "Observación o canal de contacto alterno" },
      { "id": "auth-vigencia", "type": "date", "required": true, "label": "Fecha límite autorizada (AAAA-MM-DD)" },
      { "id": "auth-integrantes", "type": "number", "required": false, "label": "Número de integrantes cubiertos" },
      { "id": "auth-medio-abono", "type": "choice", "required": true, "options": ["cuenta_ahorros", "billetera_digital"] },
      { "id": "auth-canales-aviso", "type": "multichoice", "required": false, "options": ["correo_electronico", "sms", "carpeta_ciudadana"] }
    ]
  },
  "individual": {
    "externalId": "sha256:9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    "externalIdType": "identity-hash",
    "identityProviderId": "bb-identity-access"
  },
  "consentRecord": {
    "id": "6ba7b810-9dad-51d1-80b4-00c04fd430c8",
    "individualId": "ind-uuidv5-seudonimizado",
    "dataAgreementId": "agr-subsidio-hogar-2026",
    "dataAgreementRevisionHash": "7c4a8d09ca3762af61e59520943dc26494f8941b",
    "answers": {
      "auth-consulta-registros": true,
      "auth-contacto-alterno": "Notificar novedades del trámite",
      "auth-vigencia": "2027-11-27",
      "auth-integrantes": 3,
      "auth-medio-abono": "billetera_digital",
      "auth-canales-aviso": ["correo_electronico", "carpeta_ciudadana"]
    },
    "optIn": true,
    "complete": true,
    "canContinue": true,
    "state": "signed",
    "revisions": [
      {
        "serializedSnapshot": "{...json-canonico-ordenado...}",
        "serializedHash": "e258d248fda94c63753607f7c4494ee0fcbe92f1",
        "predecessorHash": null
      }
    ],
    "signatures": [
      { "alg": "ES256", "jws": "eyJhbGciOiJFUzI1NiIsImtpZCI6ImJiY29uc2VudC0yMDI2In0..." }
    ]
  }
}`;

const REST_API_EXAMPLES_SH = `# 1. Consultar acuerdo activo y obtener expectedRevisionHash
curl -X GET "https://api.alcaldiabogota.gov.co/api/portal-transaccional/bbconsent/consent-capture/agreement/agr-subsidio-hogar-2026" \\
  -H "Authorization: Bearer <JWT_RS256_TITULAR>" \\
  -H "organization-id: org-alcaldia-bogota" \\
  -H "Accept: application/json"

# 2. Registrar o actualizar consentimiento con control optimista
curl -X POST "https://api.alcaldiabogota.gov.co/api/portal-transaccional/bbconsent/consent-capture/consent-record" \\
  -H "Authorization: Bearer <JWT_RS256_TITULAR>" \\
  -H "organization-id: org-alcaldia-bogota" \\
  -H "Content-Type: application/json" \\
  -d '{
    "dataAgreementId": "agr-subsidio-hogar-2026",
    "expectedRevisionHash": "7c4a8d09ca3762af61e59520943dc26494f8941b",
    "answers": {
      "auth-consulta-registros": true,
      "auth-vigencia": "2027-11-27",
      "auth-medio-abono": "billetera_digital"
    }
  }'

# 3. Retirar consentimiento (idempotente, exclusivo de la persona titular)
curl -X POST "https://api.alcaldiabogota.gov.co/api/portal-transaccional/bbconsent/consent-capture/consent-record/6ba7b810-9dad-51d1-80b4-00c04fd430c8/withdraw" \\
  -H "Authorization: Bearer <JWT_RS256_TITULAR>" \\
  -H "organization-id: org-alcaldia-bogota" \\
  -H "Content-Type: application/json" \\
  -d '{ "reason": "Revocatoria voluntaria ejercida por la ciudadanía" }'`;

const ASYNCAPI_EVENT_EXAMPLE_JSON = `{
  "spec": "AsyncAPI 3.1.0",
  "channel": "bbconsent.events",
  "eventType": "ConsentRecord.AuthorizationStateChanged",
  "eventVersion": "v1",
  "occurredAt": "2026-11-27T14:35:00.000Z",
  "tenant": {
    "organizationId": "org-alcaldia-bogota",
    "companyId": "entidad-distrital-001"
  },
  "payload": {
    "consentRecordId": "6ba7b810-9dad-51d1-80b4-00c04fd430c8",
    "individual": {
      "externalId": "sha256:9f86d081884c7d659a2feaa0c55ad015...",
      "externalIdType": "identity-hash",
      "identityProviderId": "bb-identity-access"
    },
    "dataAgreementId": "agr-subsidio-hogar-2026",
    "dataAgreementRevisionHash": "7c4a8d09ca3762af61e59520943dc26494f8941b",
    "optIn": false,
    "complete": false,
    "action": "withdrawn",
    "authorizations": {
      "auth-consulta-registros": false,
      "auth-canales-aviso": []
    },
    "encryptedPersonalFacts": {
      "alg": "AES-256-GCM",
      "keyScope": "org-alcaldia-bogota",
      "ciphertext": "<base64-ciphertext>"
    }
  }
}`;

const OFFLINE_VERIFICATION_SH = `# Verificación criptográfica offline de una revisión firmada (JWS ES256 + cadena de hashes)
# Valida integridad del serializedSnapshot, enlace predecessorHash y firma contra el JWKS público.
node verify-record.js \\
  --record ./consent-record-evidencia.json \\
  --jwks ./bb-consent-public-jwks.json`;

/**
 * Bloques modulares estructurados para el Backoffice SGAB y la página pública
 * `/soluciones-compartidas/bb-consent`.
 */
export const BB_CONSENT_MODULAR_BLOCKS: ContentBlock[] = [
  // =========================================================================
  // 1. ALCANCE FUNCIONAL Y CUÁNDO USAR ESTE BUILDING BLOCK
  // =========================================================================
  {
    id: "bbc-01-scope-text",
    type: "texto",
    order: 1,
    content: {
      text: {
        html: `<h2>1. Alcance funcional y cuándo usar este Building Block</h2>
<p><code>bb-consent</code> habilita a las entidades distritales para solicitar, registrar y verificar autorizaciones de tratamiento de datos personales otorgadas por <strong>la ciudadanía</strong>, asegurando trazabilidad criptográfica y respeto efectivo de la revocatoria en todo el ecosistema de interoperabilidad.</p>
<h3>Qué resuelve</h3>
<ul>
  <li><strong>Autorización granular y voluntaria:</strong> Presenta acuerdos claros con autorizaciones tipadas (incluyendo consentimiento parcial) conforme a <strong>ISO/TS 17975:2022</strong> y la <strong>Ley 1581 de 2012</strong>.</li>
  <li><strong>Revocación en cualquier momento:</strong> Permite a la ciudadanía retirar su autorización de forma idempotente y propaga el nuevo estado a los sistemas consumidores mediante eventos asíncronos.</li>
  <li><strong>Trazabilidad auditable:</strong> Genera revisiones encadenadas y firmadas con <code>JWS ES256</code>, verificables de forma independiente ante auditorías o entes de control.</li>
</ul>
<h3>Cuándo NO debe usarse</h3>
<ul>
  <li><strong>Deber legal imperativo:</strong> Cuando el tratamiento responde a un mandato legal o función administrativa que no requiere autorización previa de la ciudadanía (bastando un aviso de privacidad informativo).</li>
  <li><strong>Datos anónimos o no identificables:</strong> Cuando el servicio no identifica ni puede identificar razonablemente a la persona titular.</li>
</ul>
<h3>Reparto de responsabilidades</h3>
<ul>
  <li><strong>La entidad distrital (Responsable del Tratamiento):</strong> Define la finalidad, selecciona la base legal aplicable, redacta el texto jurídico en lenguaje claro, gestiona la evaluación de impacto (DPIA), establece el plazo de retención y atiende solicitudes ARCO.</li>
  <li><strong>El Building Block (<code>bb-consent</code>):</strong> Provee la captura estandarizada, seudonimiza al titular (<code>SHA-256</code> + sal + <code>UUID v5</code> sin exponer el número de documento al trámite), firma cada revisión con <code>JWS ES256</code> y distribuye los cambios de estado por eventos.</li>
</ul>`,
      },
    },
  },
  {
    id: "bbc-02-lifecycle-component",
    type: "componente",
    order: 2,
    content: {
      component: {
        componentId: "bb-consent-lifecycle-phases",
        componentName: "Ciclo de Vida del Consentimiento en 4 Fases",
        description:
          "Recorrido interactivo por Definición, Preparación, Captura y Prueba para arquitectos e integradores.",
      },
    },
  },
  {
    id: "bbc-03-operational-principles-alert",
    type: "alerta",
    order: 3,
    content: {
      alert: {
        variant: "info",
        title: "Principios operativos que todo integrador debe considerar",
        message:
          "1) dataRetentionPeriodDays se registra como metadato declarativo de la política; las reglas de purga documental se ejecutan en cada sistema misional. 2) El retiro vacía las respuestas vigentes y conserva intacto el historial de revisiones firmadas como prueba jurídica. 3) La propagación de revocaciones opera por consistencia eventual: cada sistema consumidor mantiene su proyección local actualizada mediante eventos AsyncAPI 3.1.0.",
      },
    },
  },

  // =========================================================================
  // 2. MODALIDADES DE ADOPCIÓN (QUICKSTART PARA ENTIDADES)
  // =========================================================================
  {
    id: "bbc-04-adoption-text",
    type: "texto",
    order: 4,
    content: {
      text: {
        html: `<h2>2. Modalidades de adopción (Quickstart para entidades)</h2>
<p>Las entidades distritales pueden vincular sus trámites y servicios a <code>bb-consent</code> a través de tres modalidades complementarias, seleccionables según el canal de atención y el nivel de autonomía técnica requerido.</p>`,
      },
    },
  },
  {
    id: "bbc-05-adoption-routes-component",
    type: "componente",
    order: 5,
    content: {
      component: {
        componentId: "bb-consent-adoption-routes",
        componentName: "Modalidades de Adopción (A, B y C)",
        description:
          "Comparador técnico entre caja web embebible, consumo directo de API REST y despliegue contenerizado propio.",
      },
    },
  },
  {
    id: "bbc-06-webcomponent-code",
    type: "codigo",
    order: 6,
    content: {
      code: {
        language: "typescript",
        filename: "ConsentCaptureField.tsx",
        code: WEB_COMPONENT_QUICKSTART_TSX,
      },
    },
  },

  // =========================================================================
  // 3. MODELO DE DATOS Y ESTRUCTURAS JSON
  // =========================================================================
  {
    id: "bbc-07-data-model-text",
    type: "texto",
    order: 7,
    content: {
      text: {
        html: `<h2>3. Modelo de datos y estructuras JSON</h2>
<p>Todos los contratos de datos siguen convenciones <code>camelCase</code> alineadas con <strong>GovStack Consent BB v1.3.0</strong>, fechas en formato <code>ISO 8601</code> e intercambio JSON estándar (<code>RFC 7159</code>). La persistencia opera sobre una base de datos documental compatible con MongoDB/NoSQL con aislamiento multi-tenant (<code>{organizationId}_{databaseId}</code>) y control de concurrencia optimista (<code>_etag</code> / HTTP <code>412</code>).</p>
<h3>Agregados principales del dominio</h3>
<ul>
  <li><strong><code>Policy</code>:</strong> Plantilla reutilizable con versión, URL permanente inmutable (<code>UrlImmutableForVersion</code>), jurisdicción, sector, <code>dataRetentionPeriodDays</code> y entidades autorizadas (<code>companyIds</code>).</li>
  <li><strong><code>DataAgreement</code>:</strong> Acuerdo concreto con finalidad, texto en lenguaje claro, base legal, referencia DPIA, copia congelada de la política (<code>policyRevisionHash</code>) y entre 1 y 20 autorizaciones tipadas.</li>
  <li><strong><code>ConsentRecord</code>:</strong> Decisión firmada de la ciudadanía (<code>UUID v5</code> determinista por titular y versión del acuerdo), respuestas validadas, banderas <code>optIn</code>, <code>complete</code> y <code>canContinue</code>, y firmas <code>JWS ES256</code>.</li>
  <li><strong><code>Individual</code>:</strong> Representación seudonimizada del titular mediante <code>externalId</code> (<code>SHA-256</code> con sal), <code>externalIdType: "identity-hash"</code> e <code>identityProviderId</code>.</li>
</ul>
<h3>Bases legales y cadena criptográfica de revisiones</h3>
<p>Cada acuerdo declara explícitamente una de las 6 bases legales de GovStack: <code>consent</code>, <code>legal_obligation</code>, <code>contract</code>, <code>vital_interest</code>, <code>public_task</code> o <code>legitimate_interest</code>. Toda mutación sobre políticas, acuerdos o registros genera una revisión con <code>serializedSnapshot</code> (JSON canónico ordenado), <code>serializedHash</code>, puntero <code>predecessorHash</code> y firma <code>JWS ES256</code>.</p>`,
      },
    },
  },
  {
    id: "bbc-08-typed-auth-component",
    type: "componente",
    order: 8,
    content: {
      component: {
        componentId: "bb-consent-capture-widget",
        componentName: "Tipos de Autorización Tipada (6 Tipos)",
        description:
          "Reglas de validación y ejemplos JSON para boolean, string, date, number, choice y multichoice.",
      },
    },
  },
  {
    id: "bbc-09-domain-diagram",
    type: "diagram",
    order: 9,
    content: {
      diagram: {
        type: "c4",
        title: "Modelo lógico de agregados y encadenamiento criptográfico",
        boundaryDescription:
          "Relación entre agregados Policy, DataAgreement, ConsentRecord, Individual, cadena de revisiones firmadas y outbox de eventos.",
        format: "mermaid",
        code: `erDiagram
  POLICY ||--o{ DATA_AGREEMENT : "copia congelada (policyRevisionHash)"
  DATA_AGREEMENT ||--o{ CONSENT_RECORD : "version exacta (dataAgreementRevisionHash)"
  INDIVIDUAL ||--o{ CONSENT_RECORD : "externalId (identity-hash)"
  CONSENT_RECORD ||--o{ REVISION : "serializedSnapshot + serializedHash + predecessorHash"
  CONSENT_RECORD ||--o{ JWS_SIGNATURE : "firma ES256 verificable offline"
  CONSENT_RECORD ||--o{ OUTBOX_EVENT : "publicacion asincrona AsyncAPI 3.1.0"`,
      },
    },
  },
  {
    id: "bbc-10-models-code",
    type: "codigo",
    order: 10,
    content: {
      code: {
        language: "json",
        filename: "bb-consent-models-example.json",
        code: DATA_MODELS_EXAMPLE_JSON,
      },
    },
  },

  // =========================================================================
  // 4. CONTRATOS DE SERVICIO: API REST (OPENAPI) Y EVENTOS (ASYNCAPI)
  // =========================================================================
  {
    id: "bbc-11-contracts-text",
    type: "texto",
    order: 11,
    content: {
      text: {
        html: `<h2>4. Contratos de servicio: API REST (OpenAPI 3.0.3) y Eventos (AsyncAPI 3.1.0)</h2>
<p>Todas las operaciones síncronas se exponen detrás de un API Gateway con validación OpenAPI 3.0.3. Las solicitudes de captura exigen las cabeceras <code>Authorization: Bearer &lt;JWT_RS256&gt;</code> y <code>organization-id</code>, garantizando autenticación del titular y aislamiento por tenant.</p>
<h3>Códigos de respuesta HTTP y errores de dominio</h3>
<ul>
  <li><strong>Códigos HTTP estándar:</strong> <code>200 OK</code> / <code>201 Created</code> (operación exitosa), <code>400 Bad Request</code> (estructura inválida), <code>401 Unauthorized</code> (token ausente, expirado o inválido), <code>409 Conflict</code> / <code>412 Precondition Failed</code> (colisión optimista de revisión o <code>_etag</code>) y <code>422 Unprocessable Entity</code> (regla funcional incumplida).</li>
  <li><strong>Catálogo de errores de dominio:</strong> <code>StaleRevision</code> (el acuerdo cambió tras renderizarse), <code>IdentityRequired</code> (sesión sin identidad válida), <code>NoAnswers</code> (sin respuestas válidas), <code>InvalidAnswer</code> (valor fuera del tipo o rango), <code>DataAgreementTerminated</code> (acuerdo finalizado), <code>ConsentRecordNotFound</code> (registro inexistente o de otro titular), <code>UrlImmutableForVersion</code>, <code>PolicyInUse</code> y <code>DataAgreementInUse</code>.</li>
</ul>`,
      },
    },
  },
  {
    id: "bbc-12-rest-endpoints-matrix",
    type: "matrix",
    order: 12,
    content: {
      matrix: {
        title: "Endpoints REST principales (OpenAPI 3.0.3)",
        description:
          "Operaciones síncronas para captura de la ciudadanía y administración de políticas, acuerdos y registros.",
        columns: [
          { key: "operacion", label: "Operación / Método" },
          { key: "ruta", label: "Endpoint" },
          { key: "proposito", label: "Propósito y reglas clave" },
        ],
        rows: [
          {
            id: "ep-read-agreement",
            cells: {
              operacion: "GET · Captura",
              ruta: "/api/portal-transaccional/bbconsent/consent-capture/agreement/{agreementId}",
              proposito:
                "Obtiene el DataAgreement activo, autorizaciones tipadas y el expectedRevisionHash requerido para responder.",
            },
          },
          {
            id: "ep-give-consent",
            cells: {
              operacion: "POST · Captura",
              ruta: "/api/portal-transaccional/bbconsent/consent-capture/consent-record",
              proposito:
                "Registra o actualiza respuestas (incluye consentimiento parcial e idempotencia already-given) y retorna canContinue.",
            },
          },
          {
            id: "ep-withdraw-consent",
            cells: {
              operacion: "POST · Retiro",
              ruta: "/api/portal-transaccional/bbconsent/consent-capture/consent-record/{consentRecordId}/withdraw",
              proposito:
                "Ejecuta el retiro idempotente exclusivo de la persona titular, vacía respuestas vigentes y conserva el historial firmado.",
            },
          },
          {
            id: "ep-policy-mng",
            cells: {
              operacion: "CRUD · Gestión",
              ruta: "/api/emi/bbconsent/policy-mng",
              proposito:
                "Administra Políticas de Datos versionadas; protege la URL inmutable (UrlImmutableForVersion) y bloquea borrado si PolicyInUse.",
            },
          },
          {
            id: "ep-agreement-mng",
            cells: {
              operacion: "CRUD · Gestión",
              ruta: "/api/emi/bbconsent/data-agreement-mng",
              proposito:
                "Configura Acuerdos de Consentimiento (1–20 autorizaciones), actualiza copia de política vía refreshPolicy y valida DataAgreementInUse.",
            },
          },
          {
            id: "ep-record-mng",
            cells: {
              operacion: "GET · Consulta",
              ruta: "/api/emi/bbconsent/consent-record-mng",
              proposito:
                "Consulta administrativa de solo lectura acotada por entidad (companyIds) para soporte, trazabilidad y auditoría.",
            },
          },
        ],
      },
    },
  },
  {
    id: "bbc-13-rest-curl-code",
    type: "codigo",
    order: 13,
    content: {
      code: {
        language: "bash",
        filename: "consent-capture-http.sh",
        code: REST_API_EXAMPLES_SH,
      },
    },
  },
  {
    id: "bbc-14-asyncapi-events-matrix",
    type: "matrix",
    order: 14,
    content: {
      matrix: {
        title: "Eventos asíncronos (AsyncAPI 3.1.0)",
        description:
          "Publicados mediante patrón outbox hacia el bus de eventos (Kafka / MQTT) para que cada sistema consumidor mantenga su proyección local actualizada.",
        columns: [
          { key: "evento", label: "Evento" },
          { key: "disparador", label: "Cuándo se emite" },
          { key: "consumo", label: "Acción en el sistema consumidor" },
        ],
        rows: [
          {
            id: "ev-given",
            cells: {
              evento: "ConsentRecord.Given (v1 / v2)",
              disparador: "Cuando la ciudadanía otorga o actualiza un consentimiento firmado.",
              consumo:
                "Registra el estado autorizado y la referencia de revisión en la proyección local del servicio consumidor.",
            },
          },
          {
            id: "ev-revoked",
            cells: {
              evento: "ConsentRecord.Revoked (v1)",
              disparador: "Cuando la ciudadanía ejecuta el retiro sobre un registro vigente.",
              consumo:
                "Marca el consentimiento como revocado y detiene nuevos usos de datos cubiertos por ese acuerdo.",
            },
          },
          {
            id: "ev-state-changed",
            cells: {
              evento: "ConsentRecord.AuthorizationStateChanged (v1)",
              disparador:
                "Ante cualquier alta, cambio parcial o retiro de autorizaciones individuales.",
              consumo:
                "Evento canónico para sincronizar permisos granulares por autorización (payload con hechos personales cifrados en AES-GCM).",
            },
          },
          {
            id: "ev-policy",
            cells: {
              evento: "Policy.* (Created / Updated / Deleted)",
              disparador: "Al crear, versionar o dar de baja lógica una Política de Datos.",
              consumo:
                "Sincroniza catálogos de políticas vigentes y metadatos de retención en sistemas integrados.",
            },
          },
          {
            id: "ev-agreement",
            cells: {
              evento: "DataAgreement.* (Created / Updated / Terminated)",
              disparador:
                "Al publicar, actualizar (refreshPolicy) o finalizar un Acuerdo de Consentimiento.",
              consumo:
                "Actualiza la referencia de acuerdos disponibles y las reglas de verificación previa de los canales.",
            },
          },
        ],
      },
    },
  },
  {
    id: "bbc-15-asyncapi-code",
    type: "codigo",
    order: 15,
    content: {
      code: {
        language: "json",
        filename: "event-authorization-state-changed.json",
        code: ASYNCAPI_EVENT_EXAMPLE_JSON,
      },
    },
  },

  // =========================================================================
  // 5. FLUJOS DE INTEGRACIÓN Y ESCENARIOS DE USO
  // =========================================================================
  {
    id: "bbc-16-flows-text",
    type: "texto",
    order: 16,
    content: {
      text: {
        html: `<h2>5. Flujos de integración y escenarios de uso</h2>
<p>El ciclo operativo de integración se articula en tres flujos deterministas desacoplados que eliminan consultas síncronas bloqueantes entre entidades:</p>
<ol>
  <li><strong>Captura en un trámite:</strong> El canal solicita el acuerdo activo (<code>GET /agreement/{agreementId}</code>), exhibe el texto íntegro a la ciudadanía, envía las respuestas junto al <code>expectedRevisionHash</code> (<code>POST /consent-record</code>) y solo habilita el avance del trámite cuando <code>canContinue</code> es <code>true</code>.</li>
  <li><strong>Retiro y propagación por eventos:</strong> La ciudadanía revoca su autorización (<code>POST /consent-record/{consentRecordId}/withdraw</code>); el servicio vacía las respuestas vigentes conservando el historial firmado y publica <code>ConsentRecord.AuthorizationStateChanged</code> en el bus de eventos para que cada consumidor actualice su proyección local.</li>
  <li><strong>Verificación criptográfica offline:</strong> Cualquier auditor o sistema externo valida la autenticidad de un registro sin acceder a la base de datos operativa comprobando la firma <code>JWS ES256</code> contra el JWKS público y recalculando la cadena <code>serializedHash</code> / <code>predecessorHash</code>.</li>
</ol>`,
      },
    },
  },
  {
    id: "bbc-17-sequence-diagram",
    type: "diagram",
    order: 17,
    content: {
      diagram: {
        type: "sequence",
        title: "Flujo de captura, firma JWS ES256, retiro y proyección local",
        boundaryDescription:
          "Interacción agnóstica entre la ciudadanía, el canal integrador, API Gateway, servicio bb-consent, base de datos documental, bus de eventos y sistema consumidor.",
        format: "mermaid",
        code: `sequenceDiagram
  autonumber
  actor Ciudadania as La Ciudadanía
  participant Canal as Portal / App / Chatbot
  participant GW as API Gateway (OpenAPI 3.0.3)
  participant BB as Servicio bb-consent
  participant DB as BD Documental (NoSQL)
  participant Bus as Bus de Eventos (Kafka / MQTT)
  participant Consumer as Sistema Consumidor

  Ciudadania->>Canal: Inicia trámite autenticado (JWT RS256)
  Canal->>GW: GET /agreement/{agreementId}
  GW->>BB: Valida contrato y reenvía solicitud
  BB->>DB: Consulta DataAgreement activo
  BB-->>Canal: Acuerdo + autorizaciones + expectedRevisionHash
  Ciudadania->>Canal: Lee el acuerdo completo y responde
  Canal->>GW: POST /consent-record (expectedRevisionHash, answers)
  GW->>BB: Valida revisión, seudonimiza (SHA-256 + UUID v5) y firma ES256
  BB->>DB: Persiste ConsentRecord y evento en outbox (CAS _etag)
  BB-->>Canal: 201 Created (state: signed, canContinue: true)
  BB->>Bus: Publica ConsentRecord.Given y AuthorizationStateChanged (AES-GCM)
  Bus->>Consumer: Actualiza proyección local de autorizaciones
  Ciudadania->>Canal: Solicita retiro voluntario
  Canal->>GW: POST /consent-record/{id}/withdraw
  GW->>BB: Vacía respuestas vigentes y conserva historial firmado
  BB->>Bus: Publica ConsentRecord.Revoked y AuthorizationStateChanged
  Bus->>Consumer: Bloquea tratamiento posterior en proyección local`,
      },
    },
  },
  {
    id: "bbc-18-channels-matrix",
    type: "matrix",
    order: 18,
    content: {
      matrix: {
        title: "Escenarios de uso por canal de atención",
        description:
          "Guía rápida de integración según el punto de contacto con la ciudadanía o el rol de supervisión.",
        columns: [
          { key: "canal", label: "Canal / Rol" },
          { key: "modalidad", label: "Modalidad" },
          { key: "patron", label: "Patrón de integración recomendado" },
        ],
        rows: [
          {
            id: "ch-portal",
            cells: {
              canal: "Portal Web de Trámites",
              modalidad: "Modalidad A (Web Component)",
              patron:
                "Embeber @sgab-bb-consent/consent-capture, exigir lectura completa y condicionar el botón de continuar al evento canContinue.",
            },
          },
          {
            id: "ch-presencial",
            cells: {
              canal: "Atención Presencial / Asistida",
              modalidad: "Modalidad B (API REST)",
              patron:
                "La persona titular autentica su sesión de forma independiente, visualiza el acuerdo en pantalla espejo y confirma directamente su autorización.",
            },
          },
          {
            id: "ch-mobile-bot",
            cells: {
              canal: "Apps Móviles y Canales Conversacionales",
              modalidad: "Modalidad B (API REST)",
              patron:
                "Presentar el texto del acuerdo paso a paso, recolectar respuestas tipadas y enviar POST /consent-record manejando StaleRevision mediante recarga automática.",
            },
          },
          {
            id: "ch-audit",
            cells: {
              canal: "Auditoría y Oficial de Protección de Datos (DPO)",
              modalidad: "Consulta + Verificación Offline",
              patron:
                "Consultar registros firmados filtrados por organización y verificar integridad criptográfica de revisiones y firmas ES256 fuera de línea.",
            },
          },
        ],
      },
    },
  },
  {
    id: "bbc-19-offline-verify-code",
    type: "codigo",
    order: 19,
    content: {
      code: {
        language: "bash",
        filename: "verify-revision-offline.sh",
        code: OFFLINE_VERIFICATION_SH,
      },
    },
  },

  // =========================================================================
  // 6. GLOSARIO TÉCNICO Y LEGAL (HOMOLOGACIÓN GOVSTACK ↔ LEY 1581 DE 2012)
  // =========================================================================
  {
    id: "bbc-20-glossary-text",
    type: "texto",
    order: 20,
    content: {
      text: {
        html: `<h2>6. Glosario técnico y legal (GovStack ↔ Ley 1581 de 2012)</h2>
<p>Equivalencia oficial entre la terminología de arquitectura de <strong>GovStack Consent BB v1.3.0</strong>, los objetos del modelo de datos y las figuras jurídicas de la protección de datos personales en Colombia.</p>`,
      },
    },
  },
  {
    id: "bbc-21-glossary-matrix",
    type: "matrix",
    order: 21,
    content: {
      matrix: {
        title: "Homologación de conceptos clave",
        description:
          "Referencia común para equipos de arquitectura, desarrollo, experiencia de usuario y asesoría jurídica.",
        columns: [
          { key: "termino", label: "Término" },
          { key: "equivalencia", label: "Modelo / Ley 1581 de 2012" },
          { key: "definicion", label: "Definición concisa" },
        ],
        rows: [
          {
            id: "glos-responsable",
            cells: {
              termino: "Responsable del Tratamiento",
              equivalencia: "Data Controller · Entidad (Organization / Company)",
              definicion:
                "Entidad pública que decide sobre las finalidades y medios del tratamiento de datos personales y gobierna las políticas y acuerdos.",
            },
          },
          {
            id: "glos-titular",
            cells: {
              termino: "Titular / Individual",
              equivalencia: "Individual · La ciudadanía",
              definicion:
                "Persona natural titular de los datos personales que otorga, modifica parcialmente o retira su consentimiento de manera voluntaria.",
            },
          },
          {
            id: "glos-politica",
            cells: {
              termino: "Política de Datos",
              equivalencia: "Policy · Política de Tratamiento de la Información",
              definicion:
                "Plantilla sectorial versionada que referencia la URL jurídica permanente, jurisdicción y plazo de retención declarado.",
            },
          },
          {
            id: "glos-acuerdo",
            cells: {
              termino: "Acuerdo de Consentimiento",
              equivalencia: "DataAgreement · Solicitud de Autorización",
              definicion:
                "Definición específica de finalidad, base legal, política congelada y autorizaciones tipadas que se presenta a la ciudadanía.",
            },
          },
          {
            id: "glos-registro",
            cells: {
              termino: "Registro de Consentimiento",
              equivalencia: "ConsentRecord · Prueba de la Autorización",
              definicion:
                "Evidencia auditable que almacena la decisión exacta de la ciudadanía (optIn, complete y respuestas) ligada a una revisión del acuerdo.",
            },
          },
          {
            id: "glos-revision",
            cells: {
              termino: "Revisión Firmada",
              equivalencia: "Revision · Evidencia de integridad",
              definicion:
                "Instantánea JSON canónica encadenada por hash (serializedHash / predecessorHash) y firmada con JWS ES256 a prueba de manipulación.",
            },
          },
          {
            id: "glos-seudonimizacion",
            cells: {
              termino: "Seudonimización",
              equivalencia: "identityHash (SHA-256 + sal + UUID v5)",
              definicion:
                "Transformación irreversible del identificador de la ciudadanía para operar consentimientos sin almacenar ni exponer el número de documento en claro.",
            },
          },
        ],
      },
    },
  },
];

/**
 * Guía estructurada lista para el Backoffice SGAB (`/admin/guias/guia-bb-consent`)
 * y consumida por `/soluciones-compartidas/bb-consent`.
 */
export const BB_CONSENT_CMS_GUIDE: GuiaVinculacion = normalizeGuia({
  id: BB_CONSENT_METADATA.guideId,
  numeroIdentificador: BB_CONSENT_METADATA.guideNumber,
  number: BB_CONSENT_METADATA.guideNumber,
  titulo: BB_CONSENT_METADATA.title,
  title: BB_CONSENT_METADATA.title,
  slug: BB_CONSENT_METADATA.slug,
  resumenEjecutivo: BB_CONSENT_METADATA.subtitle,
  summary: BB_CONSENT_METADATA.subtitle,
  estado: "Publicado",
  status: "Publicado",
  categoriaPrincipal: "Seguridad",
  category: "Seguridad",
  audiencias: ["Ingeniería", "Directivo", "UX / UI"],
  audiences: ["Ingeniería", "Directivo", "UX / UI"],
  nivelAccesibilidad: "WCAG 2.2 AA",
  accessibilityLevel: "WCAG 2.2 AA",
  badges: [
    "bb-consent",
    "GovStack v1.3.0",
    "Ley 1581 de 2012",
    "ISO/TS 17975:2022",
    "AsyncAPI 3.1.0",
  ],
  repoUrl: "https://github.com/GovStackWorkingGroup/bb-consent",
  relatedGuides: ["guia-autenticacion", "guia-interoperabilidad", "guia-bb-implementacion-tecnica"],
  author: "Alcaldía de Bogotá",
  createdAt: "2026-11-11T09:00:00.000Z",
  updatedAt: "2026-11-27T10:30:00.000Z",
  ultimaModificacion: "2026-11-27T10:30:00.000Z",
  bloquesContenido: BB_CONSENT_MODULAR_BLOCKS,
  blocks: BB_CONSENT_MODULAR_BLOCKS,
});

/**
 * Componente UI oficial de captura de consentimiento para el catálogo del Backoffice SGAB
 * (`componentes_ui`).
 */
export const BB_CONSENT_CMS_COMPONENT: ComponenteUI = {
  id: "comp-bb-consent-capture",
  slug: "sgab-consent-capture",
  nombre: "sgab-consent-capture (@sgab-bb-consent/consent-capture)",
  categoria: "Formularios",
  descripcion:
    "Web Component embebible (Modalidad A) para presentar acuerdos de consentimiento de la Alcaldía de Bogotá con lectura obligatoria, 6 tipos de autorización tipada, consentimiento parcial y bandera canContinue para la ciudadanía.",
  estado: "Publicado",
  propsTabla: [
    {
      nombre: "api-base-url",
      tipo: "string",
      requerido: true,
      descripcion:
        "URL base del API Gateway con validación OpenAPI (/api/portal-transaccional/bbconsent/consent-capture).",
    },
    {
      nombre: "agreement-id",
      tipo: "string",
      requerido: true,
      descripcion: "Identificador del DataAgreement activo que se presentará a la ciudadanía.",
    },
    {
      nombre: "organization-id",
      tipo: "string",
      requerido: true,
      descripcion: "Identificador del tenant distrital enviado en la cabecera organization-id.",
    },
    {
      nombre: "auth-token",
      tipo: "string",
      requerido: true,
      descripcion:
        "Token JWT RS256 de la ciudadanía. El componente opera sobre identidad seudonimizada sin exponer el documento al trámite.",
    },
    {
      nombre: "require-full-read",
      tipo: "boolean",
      requerido: false,
      descripcion:
        "Exige la lectura completa del texto del acuerdo antes de habilitar los controles de respuesta.",
    },
  ],
  codigoTsx: WEB_COMPONENT_QUICKSTART_TSX,
  fechaActualizacion: "2026-11-27T10:30:00.000Z",
};

/**
 * Especificaciones OpenAPI 3.0.3 de `bb-consent` para la colección `apis_distritales`
 * del Backoffice SGAB.
 */
export const BB_CONSENT_CMS_APIS: EspecificacionAPI[] = [
  {
    id: "api-bbconsent-read-agreement",
    slug: "bb-consent-leer-acuerdo",
    nombreServicio: "bb-consent · Consultar Acuerdo Activo (readActiveAgreement)",
    metodo: "GET",
    endpoint: "/api/portal-transaccional/bbconsent/consent-capture/agreement/{agreementId}",
    categoria: "Interoperabilidad",
    descripcion:
      "Recupera la revisión vigente de un DataAgreement, su política congelada, las autorizaciones tipadas (1 a 20) y el expectedRevisionHash necesario para registrar la decisión de la ciudadanía.",
    estado: "Publicado",
    parametros: [
      {
        nombre: "Authorization",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion: "Token Bearer JWT RS256 emitido por el proveedor de identidad autorizado.",
      },
      {
        nombre: "organization-id",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador del tenant distrital que resuelve el espacio de datos.",
      },
      {
        nombre: "agreementId",
        ubicacion: "path",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador único del acuerdo de consentimiento activo.",
      },
    ],
    requestEjemploJson: JSON.stringify(
      {
        nota: "Solicitud GET sin cuerpo. Enviar cabeceras Authorization y organization-id.",
      },
      null,
      2,
    ),
    responseEjemploJson: JSON.stringify(
      {
        id: "agr-subsidio-hogar-2026",
        version: "1.0.0",
        lawfulBasis: "consent",
        currentRevisionHash: "7c4a8d09ca3762af61e59520943dc26494f8941b",
        active: true,
        data: [
          { id: "auth-consulta-registros", type: "boolean", required: true },
          { id: "auth-vigencia", type: "date", required: true },
        ],
      },
      null,
      2,
    ),
    ejemploCurl: `curl -X GET "https://api.alcaldiabogota.gov.co/api/portal-transaccional/bbconsent/consent-capture/agreement/agr-subsidio-hogar-2026" \\
  -H "Authorization: Bearer <JWT_RS256_TITULAR>" \\
  -H "organization-id: org-alcaldia-bogota" \\
  -H "Accept: application/json"`,
    fechaActualizacion: "2026-11-27T10:30:00.000Z",
  },
  {
    id: "api-bbconsent-give-consent",
    slug: "bb-consent-otorgar-consentimiento",
    nombreServicio: "bb-consent · Registrar Consentimiento Firmado (giveConsent)",
    metodo: "POST",
    endpoint: "/api/portal-transaccional/bbconsent/consent-capture/consent-record",
    categoria: "Interoperabilidad",
    descripcion:
      "Registra o actualiza con control optimista (expectedRevisionHash) el ConsentRecord firmado con JWS ES256 de la ciudadanía. Soporta 6 tipos de autorización tipada, consentimiento parcial e idempotencia (already-given).",
    estado: "Publicado",
    parametros: [
      {
        nombre: "Authorization",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion: "Token Bearer JWT RS256 válido de la persona titular.",
      },
      {
        nombre: "organization-id",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador del tenant distrital.",
      },
      {
        nombre: "dataAgreementId",
        ubicacion: "body",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador del acuerdo exhibido a la ciudadanía.",
      },
      {
        nombre: "expectedRevisionHash",
        ubicacion: "body",
        tipo: "string",
        requerido: true,
        descripcion:
          "Hash exacto de la revisión mostrada; si el acuerdo cambió, responde StaleRevision (HTTP 409/412).",
      },
      {
        nombre: "answers",
        ubicacion: "body",
        tipo: "Record<string, boolean | string | number | string[]>",
        requerido: true,
        descripcion:
          "Mapa de respuestas tipadas con al menos una respuesta válida (NoAnswers / InvalidAnswer).",
      },
    ],
    requestEjemploJson: JSON.stringify(
      {
        dataAgreementId: "agr-subsidio-hogar-2026",
        expectedRevisionHash: "7c4a8d09ca3762af61e59520943dc26494f8941b",
        answers: {
          "auth-consulta-registros": true,
          "auth-vigencia": "2027-11-27",
          "auth-medio-abono": "billetera_digital",
        },
      },
      null,
      2,
    ),
    responseEjemploJson: JSON.stringify(
      {
        id: "6ba7b810-9dad-51d1-80b4-00c04fd430c8",
        optIn: true,
        complete: true,
        canContinue: true,
        state: "signed",
      },
      null,
      2,
    ),
    ejemploCurl: `curl -X POST "https://api.alcaldiabogota.gov.co/api/portal-transaccional/bbconsent/consent-capture/consent-record" \\
  -H "Authorization: Bearer <JWT_RS256_TITULAR>" \\
  -H "organization-id: org-alcaldia-bogota" \\
  -H "Content-Type: application/json" \\
  -d '{
    "dataAgreementId": "agr-subsidio-hogar-2026",
    "expectedRevisionHash": "7c4a8d09ca3762af61e59520943dc26494f8941b",
    "answers": { "auth-consulta-registros": true }
  }'`,
    fechaActualizacion: "2026-11-27T10:30:00.000Z",
  },
  {
    id: "api-bbconsent-withdraw-consent",
    slug: "bb-consent-retirar-consentimiento",
    nombreServicio: "bb-consent · Retirar Consentimiento (withdrawConsent)",
    metodo: "POST",
    endpoint:
      "/api/portal-transaccional/bbconsent/consent-capture/consent-record/{consentRecordId}/withdraw",
    categoria: "Interoperabilidad",
    descripcion:
      "Ejecuta el retiro idempotente exclusivo de la persona titular, vaciando las respuestas vigentes, conservando el historial firmado con JWS ES256 y publicando los eventos AsyncAPI 3.1.0 de actualización de estado.",
    estado: "Publicado",
    parametros: [
      {
        nombre: "Authorization",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion:
          "Token Bearer JWT RS256 de la persona titular propietaria del registro (ConsentRecordNotFound si pertenece a otro titular).",
      },
      {
        nombre: "organization-id",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador del tenant distrital.",
      },
      {
        nombre: "consentRecordId",
        ubicacion: "path",
        tipo: "string (UUID v5)",
        requerido: true,
        descripcion: "Identificador determinista del ConsentRecord otorgado por la ciudadanía.",
      },
    ],
    requestEjemploJson: JSON.stringify(
      {
        reason: "Revocatoria voluntaria ejercida por la ciudadanía bajo Ley 1581 de 2012",
      },
      null,
      2,
    ),
    responseEjemploJson: JSON.stringify(
      {
        id: "6ba7b810-9dad-51d1-80b4-00c04fd430c8",
        optIn: false,
        complete: false,
        state: "signed",
        eventEnqueued: "ConsentRecord.AuthorizationStateChanged.v1",
      },
      null,
      2,
    ),
    ejemploCurl: `curl -X POST "https://api.alcaldiabogota.gov.co/api/portal-transaccional/bbconsent/consent-capture/consent-record/6ba7b810-9dad-51d1-80b4-00c04fd430c8/withdraw" \\
  -H "Authorization: Bearer <JWT_RS256_TITULAR>" \\
  -H "organization-id: org-alcaldia-bogota" \\
  -H "Content-Type: application/json" \\
  -d '{ "reason": "Revocatoria voluntaria" }'`,
    fechaActualizacion: "2026-11-27T10:30:00.000Z",
  },
];
