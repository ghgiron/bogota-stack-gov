/**
 * Fuente de datos estructurada para la Guía Técnica de Adopción del SDK de Interoperabilidad
 * Building Block de Interoperabilidad (@sgab-bb-interop/*) — Portal Transaccional de Bogotá
 * Alcaldía de Bogotá — Secretaría General (SGAB)
 *
 * Edición pública alineada con GovStack Interoperability Building Block.
 * Compatible con los bloques modulares del Backoffice SGAB
 * (`texto`, `codigo`, `matrix`, `diagram`, `alerta`, `componente`).
 */

import { type ContentBlock, type GuiaVinculacion, normalizeGuia } from "@/types/guide";

export interface SdkInteropSummaryMetric {
  label: string;
  value: string;
  detail: string;
  accent: "primary" | "secondary" | "tertiary";
}

export interface SdkInteropMetadata {
  code: string;
  slug: string;
  guideId: string;
  guideNumber: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  version: string;
  packageScope: string;
  summaryMetrics: SdkInteropSummaryMetric[];
}

export const SDK_INTEROP_METADATA: SdkInteropMetadata = {
  code: "sdk-interop",
  slug: "sdk-interop",
  guideId: "guia-sdk-interop",
  guideNumber: "1.11",
  eyebrow: "BUILDING BLOCK DE INTEROPERABILIDAD · @sgab-bb-interop/* · v1.0.0",
  title: "Building Block de Interoperabilidad: Guía Técnica de Adopción del SDK (@sgab-bb-interop)",
  subtitle:
    "Especificación técnica pública para arquitectos y desarrolladores de entidades distritales — Portal Transaccional de Bogotá (Alineado con GovStack Interoperability Building Block).",
  version: "1.0.0",
  packageScope: "@sgab-bb-interop/*",
  summaryMetrics: [
    {
      label: "Versión de Paquetes",
      value: "1.0.0 · TypeScript 5.3",
      detail: "Node.js · GovStack Compliant",
      accent: "primary",
    },
    {
      label: "Protocolos Soportados",
      value: "REST · SOAP · X-Road v6",
      detail: "OAS 3.1, WS-Security y firma RSA",
      accent: "tertiary",
    },
    {
      label: "Autenticación y Seguridad",
      value: "OAuth 2.0 / OIDC · JWKS",
      detail: "client_credentials y HTTPS/TLS obligatorio",
      accent: "secondary",
    },
    {
      label: "Calidad Verificada",
      value: "311 pruebas aprobadas",
      detail: "Unitarias e integración (cobertura >= 80%)",
      accent: "primary",
    },
  ],
};

export const SDK_INTEROP_CONTENT_BLOCKS: ContentBlock[] = [
  /* ======================================================================== */
  /* 0. FICHA DE ESPECIFICACIÓN PÚBLICA Y ALCANCE                             */
  /* ======================================================================== */
  {
    id: "sdk-interop-spec-matrix",
    type: "matrix",
    order: 1,
    content: {
      matrix: {
        title: "Ficha de Especificación Pública",
        description:
          "Portal Transaccional de Bogotá — Especificación Pública del SDK de Interoperabilidad (Alineado con GovStack Interoperability Building Block).",
        columns: [
          { key: "atributo", label: "Atributo de Especificación" },
          { key: "detalle", label: "Detalle" },
        ],
        rows: [
          {
            id: "spec-bb",
            cells: {
              atributo: "Building Block",
              detalle: "Interoperabilidad Transaccional — SDK Modular (@sgab-bb-interop/*)",
            },
            status: "success",
          },
          {
            id: "spec-version",
            cells: {
              atributo: "Versión de Paquetes",
              detalle: "1.0.0 (TypeScript 5.3, Node.js, GovStack Compliant)",
            },
            status: "success",
          },
          {
            id: "spec-audiencia",
            cells: {
              atributo: "Audiencia Objetivo",
              detalle: "Equipos técnicos, arquitectos e integradores de entidades distritales",
            },
            status: "neutral",
          },
          {
            id: "spec-protocolos",
            cells: {
              atributo: "Protocolos Soportados",
              detalle:
                "REST/HTTP (OAS 3.1), SOAP 1.1/1.2 (WS-Security), X-Road v6 (firma RSA)",
            },
            status: "success",
          },
          {
            id: "spec-seguridad",
            cells: {
              atributo: "Autenticación y Seguridad",
              detalle: "OAuth 2.0 / OIDC (client_credentials, JWKS), HTTPS/TLS obligatorio",
            },
            status: "success",
          },
          {
            id: "spec-calidad",
            cells: {
              atributo: "Calidad Verificada",
              detalle: "311 pruebas unitarias e integración aprobadas (cobertura >= 80%)",
            },
            status: "success",
          },
        ],
      },
    },
  },
  {
    id: "sdk-interop-alcance",
    type: "alerta",
    order: 2,
    content: {
      alert: {
        variant: "info",
        title: "Alcance de esta Edición Pública",
        message:
          "Este documento consolida únicamente las especificaciones, contratos, variables de entorno y ejemplos verificados requeridos por las entidades distritales para consumir o integrarse con el Portal Transaccional. Se han excluido convenciones de enrutamiento interno, políticas de infraestructura y parámetros operativos privados.",
      },
    },
  },

  /* ======================================================================== */
  /* 1. QUÉ ES EL SDK Y SU PROPÓSITO EN EL ECOSISTEMA DISTRITAL               */
  /* ======================================================================== */
  {
    id: "sdk-interop-sec-1",
    type: "texto",
    order: 3,
    content: {
      text: {
        html: `<h2>1. Qué es el SDK y su Propósito en el Ecosistema Distrital</h2>
<p>El SDK de Interoperabilidad (<code>@sgab-bb-interop</code>) es un conjunto de librerías modulares en TypeScript y Node.js diseñado conforme al <strong>Interoperability Building Block de GovStack</strong> para estandarizar el intercambio seguro, trazable y resiliente de información entre el Portal Transaccional de Bogotá, las entidades distritales y los servicios del orden nacional en beneficio de la ciudadanía.</p>
<p>El ecosistema adopta un modelo de interoperabilidad desacoplado que preserva la autonomía tecnológica de cada entidad. Cada institución mantiene el control sobre sus propios sistemas y expone o consume capacidades mediante contratos estandarizados, sin depender de un intermediario único ni imponer cambios en sus plataformas internas.</p>
<ul>
  <li><strong>Estandarización sin acoplamiento central:</strong> Cada backend gestiona sus integraciones dentro de su propio contexto delimitado (<em>bounded context</em>), incorporando las librerías directamente como dependencias NPM.</li>
  <li><strong>Resiliencia lista para producción:</strong> Incluye de fábrica reintentos con backoff exponencial y jitter, circuit breaker por instancia, control de tasa (<em>rate limiting</em>) y caché de idempotencia.</li>
  <li><strong>Seguridad y trazabilidad unificadas:</strong> Automatiza la obtención y renovación de tokens OAuth2/OIDC, aplica WS-Security en SOAP, firma mensajes X-Road y propaga <code>X-Correlation-Id</code> junto con cabeceras <code>W3C TraceContext</code>.</li>
  <li><strong>Soporte multi-protocolo:</strong> Unifica bajo una misma jerarquía de errores y observabilidad la comunicación vía REST, SOAP 1.1/1.2 y el bus gubernamental X-Road v6.</li>
</ul>`,
      },
    },
  },

  /* ======================================================================== */
  /* 2. ARQUITECTURA MODULAR Y MATRIZ DE DECISIÓN POR NECESIDAD               */
  /* ======================================================================== */
  {
    id: "sdk-interop-sec-2",
    type: "texto",
    order: 4,
    content: {
      text: {
        html: `<h2>2. Arquitectura Modular y Matriz de Decisión por Necesidad</h2>
<p>El SDK se organiza en paquetes independientes para que cada equipo técnico instale únicamente los módulos necesarios según el canal de integración de su entidad.</p>`,
      },
    },
  },
  {
    id: "sdk-interop-packages-matrix",
    type: "matrix",
    order: 5,
    content: {
      matrix: {
        title: "Paquetes NPM del SDK (@sgab-bb-interop/*)",
        description:
          "Catálogo oficial de módulos independientes disponibles en la versión 1.0.0.",
        columns: [
          { key: "paquete", label: "Paquete NPM" },
          { key: "version", label: "Versión" },
          { key: "proposito", label: "Propósito y Capacidades Principales" },
        ],
        rows: [
          {
            id: "pkg-core",
            cells: {
              paquete: "@sgab-bb-interop/core",
              version: "1.0.0",
              proposito:
                "Núcleo compartido: jerarquía de errores InteropError, CircuitBreaker, RetryHandler, IdempotencyCache, RateLimiter (memoria/Redis), validación JSON Schema (AJV), InteropLogger y PrometheusMetricsCollector.",
            },
            status: "success",
          },
          {
            id: "pkg-auth",
            cells: {
              paquete: "@sgab-bb-interop/auth",
              version: "1.0.0",
              proposito:
                "Autenticación OAuth2/OIDC: AuthClient, TokenManager con renovación proactiva de tokens y JwtValidator con verificación de firmas mediante JWKS.",
            },
            status: "success",
          },
          {
            id: "pkg-rest",
            cells: {
              paquete: "@sgab-bb-interop/rest",
              version: "1.0.0",
              proposito:
                "Cliente REST resiliente (RestClient) con inyección automática de tokens Bearer, validación de esquemas, interceptores de logging y circuit breaker integrado.",
            },
            status: "success",
          },
          {
            id: "pkg-soap",
            cells: {
              paquete: "@sgab-bb-interop/soap",
              version: "1.0.0",
              proposito:
                "Cliente SOAP 1.1/1.2 (SoapClient) con WS-Security (UsernameToken PasswordText/PasswordDigest, X.509, BinarySecurityToken), validación XSD y circuit breaker integrado.",
            },
            status: "success",
          },
          {
            id: "pkg-xroad",
            cells: {
              paquete: "@sgab-bb-interop/xroad",
              version: "1.0.0",
              proposito:
                "Cliente para el bus nacional X-Road v6 (XRoadClient) con XRoadHeaderBuilder (identificadores de 4 niveles) y firma digital RSA-SHA256/512 (XRoadSigner).",
            },
            status: "success",
          },
          {
            id: "pkg-server",
            cells: {
              paquete: "@sgab-bb-interop/server",
              version: "1.0.0",
              proposito:
                "Toolkit servidor para handlers y adaptadores: buildSuccessResponse, handleError, guardWithCircuitBreaker, withRetry, emitApiMetric y checkIdempotency.",
            },
            status: "success",
          },
        ],
      },
    },
  },
  {
    id: "sdk-interop-sec-2-1-matrix",
    type: "matrix",
    order: 6,
    content: {
      matrix: {
        title: "2.1. Matriz de Selección según el Escenario de la Entidad",
        description:
          "Antes de iniciar el desarrollo, el equipo técnico debe identificar el protocolo expuesto o requerido por la entidad y seleccionar la combinación de paquetes correspondiente.",
        columns: [
          { key: "necesidad", label: "Necesidad de la Entidad" },
          { key: "paquetes", label: "Paquetes Requeridos" },
          { key: "mecanismo", label: "Mecanismo de Integración" },
        ],
        rows: [
          {
            id: "sel-rest",
            cells: {
              necesidad: "Consumo de APIs REST distritales o del Portal",
              paquetes: "@sgab-bb-interop/rest + @sgab-bb-interop/auth",
              mecanismo:
                "AuthClient (client_credentials) + RestClient con validación JSON Schema, reintentos y propagación de X-Correlation-Id.",
            },
            status: "success",
          },
          {
            id: "sel-xroad",
            cells: {
              necesidad: "Consumo de servicios nacionales federados",
              paquetes: "@sgab-bb-interop/xroad + @sgab-bb-interop/auth",
              mecanismo:
                "XRoadClient con cabeceras canónicas de 4 niveles y firma digital RSA sobre el Security Server institucional.",
            },
            status: "success",
          },
          {
            id: "sel-soap",
            cells: {
              necesidad: "Integración con sistemas legados SOAP/WSDL",
              paquetes: "@sgab-bb-interop/soap + @sgab-bb-interop/auth",
              mecanismo:
                "SoapClient inicializado desde el WSDL, con perfiles WS-Security y validación opcional contra esquemas XSD.",
            },
            status: "warning",
          },
          {
            id: "sel-adapter",
            cells: {
              necesidad: "Entidad sin endpoint propio (Patrón Adaptador)",
              paquetes: "@sgab-bb-interop/server + cliente del canal origen",
              mecanismo:
                "Se construye un servicio adaptador que encapsula el canal disponible (SOAP, REST, X-Road o FTP) y expone una interfaz normalizada bajo contrato OAS 3.1.",
            },
            status: "neutral",
          },
        ],
      },
    },
  },

  /* ======================================================================== */
  /* 3. ESTÁNDARES DE INTERFAZ, SEGURIDAD Y TRAZABILIDAD                      */
  /* ======================================================================== */
  {
    id: "sdk-interop-sec-3",
    type: "texto",
    order: 7,
    content: {
      text: {
        html: `<h2>3. Estándares de Interfaz, Seguridad y Trazabilidad</h2>
<p>Todas las integraciones con el Portal Transaccional deben cumplir un conjunto uniforme de reglas de diseño, seguridad y formato para garantizar interoperabilidad predecible entre entidades.</p>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-3-1-matrix",
    type: "matrix",
    order: 8,
    content: {
      matrix: {
        title: "3.1. Lineamientos Obligatorios de Diseño y Seguridad",
        description:
          "Reglas transversales verificadas durante el proceso de incorporación técnica al ecosistema distrital.",
        columns: [
          { key: "lineamiento", label: "Lineamiento" },
          { key: "estandar", label: "Estándar Exigido" },
          { key: "aplicacion", label: "Aplicación Práctica" },
        ],
        rows: [
          {
            id: "lin-api-first",
            cells: {
              lineamiento: "Enfoque API-First",
              estandar: "OpenAPI Specification (OAS) 3.1",
              aplicacion:
                "Todo endpoint expuesto debe contar con contrato OAS 3.1 aprobado antes de su implementación, con operationId único en camelCase y roles declarados (x-roles).",
            },
            status: "success",
          },
          {
            id: "lin-tls",
            cells: {
              lineamiento: "Transporte Seguro",
              estandar: "HTTPS con TLS 1.2 o superior",
              aplicacion:
                "Obligatorio en todas las comunicaciones. El SDK rechaza URLs sin https:// en entornos de producción.",
            },
            status: "success",
          },
          {
            id: "lin-auth",
            cells: {
              lineamiento: "Autenticación",
              estandar: "OAuth 2.0 / OIDC / WS-Security / X-Road",
              aplicacion:
                "APIs REST usan Bearer JWT validado contra JWKS; servicios SOAP usan WS-Security; X-Road utiliza firma digital RSA-SHA256/512.",
            },
            status: "success",
          },
          {
            id: "lin-version",
            cells: {
              lineamiento: "Versionamiento",
              estandar: "Prefijo /v{N}/ en ruta",
              aplicacion:
                "Cambios retrocompatibles no incrementan versión; versiones anteriores se mantienen activas al menos 6 meses tras publicar una nueva versión mayor.",
            },
            status: "neutral",
          },
          {
            id: "lin-traza",
            cells: {
              lineamiento: "Trazabilidad",
              estandar: "X-Correlation-Id (UUID v4)",
              aplicacion:
                "Compatible con W3C TraceContext (traceparent / tracestate). El SDK lo propaga automáticamente en llamadas REST, SOAP y X-Road.",
            },
            status: "success",
          },
          {
            id: "lin-logs",
            cells: {
              lineamiento: "Enmascaramiento en Logs",
              estandar: "Sanitización automática",
              aplicacion:
                "El SDK enmascara valores de authorization, x-api-key, cookie y set-cookie en los registros de auditoría.",
            },
            status: "success",
          },
        ],
      },
    },
  },
  {
    id: "sdk-interop-sec-3-2-matrix",
    type: "matrix",
    order: 9,
    content: {
      matrix: {
        title: "3.2. Convenciones de Nomenclatura y Códigos HTTP Semánticos",
        description:
          "Convenciones obligatorias para esquemas JSON, parámetros de consulta, cabeceras HTTP y rutas REST.",
        columns: [
          { key: "elemento", label: "Elemento" },
          { key: "convencion", label: "Convención Obligatoria" },
          { key: "ejemplo", label: "Ejemplo Correcto" },
        ],
        rows: [
          {
            id: "nom-json",
            cells: {
              elemento: "Propiedades JSON",
              convencion: "camelCase",
              ejemplo: "numeroDocumento",
            },
            status: "success",
          },
          {
            id: "nom-query",
            cells: {
              elemento: "Parámetros Query String",
              convencion: "snake_case",
              ejemplo: "?page_size=20",
            },
            status: "success",
          },
          {
            id: "nom-headers",
            cells: {
              elemento: "Cabeceras personalizadas",
              convencion: "X- + PascalCase",
              ejemplo: "X-Correlation-Id",
            },
            status: "success",
          },
          {
            id: "nom-dates",
            cells: {
              elemento: "Fechas y timestamps",
              convencion: "ISO 8601 (UTC)",
              ejemplo: "2026-04-07T10:30:00Z",
            },
            status: "success",
          },
          {
            id: "nom-ids",
            cells: {
              elemento: "Identificadores",
              convencion: "UUID v4",
              ejemplo: "f47ac10b-58cc-4372-...",
            },
            status: "success",
          },
          {
            id: "nom-routes",
            cells: {
              elemento: "Rutas de API",
              convencion: "/v{N}/sustantivo-plural",
              ejemplo: "/v1/tramites/123",
            },
            status: "success",
          },
        ],
      },
    },
  },
  {
    id: "sdk-interop-sec-3-2-http",
    type: "alerta",
    order: 10,
    content: {
      alert: {
        variant: "warning",
        title: "Uso obligatorio de códigos HTTP semánticos (nunca 200 OK para errores)",
        message:
          "Los servicios integrados deben retornar códigos de estado HTTP semánticos y nunca devolver 200 OK con un cuerpo que describa un error. Los códigos principales del estándar son: 200 OK (lectura/actualización), 201 Created (creación con cabecera Location), 204 No Content, 400 Bad Request (fallo de esquema), 401 Unauthorized (token ausente o inválido), 403 Forbidden (rol insuficiente), 404 Not Found, 409 Conflict (duplicado o estado incompatible), 422 Unprocessable Entity (regla de negocio), 429 Too Many Requests (incluyendo cabecera Retry-After), 500 Internal Server Error (sin exponer stack trace), 502 Bad Gateway y 503 Service Unavailable (circuit breaker abierto o mantenimiento).",
      },
    },
  },
  {
    id: "sdk-interop-sec-3-3-text",
    type: "texto",
    order: 11,
    content: {
      text: {
        html: `<h3>3.3. Estructura Normalizada de Errores (RFC 9457)</h3>
<p>Toda respuesta de error <code>4xx</code> o <code>5xx</code> debe serializarse bajo el estándar <strong>RFC 9457 (Problem Details for HTTP APIs)</strong> incluyendo siempre el <code>correlationId</code> para diagnóstico conjunto:</p>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-3-3-code",
    type: "codigo",
    order: 12,
    content: {
      code: {
        language: "json",
        filename: "Ejemplo de respuesta RFC 9457 (application/problem+json)",
        code: `{
  "type": "https://portal.bogota.gov.co/errors/validation-error",
  "title": "Error de validación de campos",
  "status": 400,
  "detail": "Se encontraron 2 errores de validación.",
  "instance": "/v1/tramites",
  "correlationId": "req-abc-123",
  "errors": [
    { "field": "numeroDocumento", "message": "Campo requerido" },
    { "field": "fechaNacimiento", "message": "Formato inválido; usar ISO 8601 (YYYY-MM-DD)" }
  ]
}`,
      },
    },
  },

  /* ======================================================================== */
  /* 4. GUÍA PRÁCTICA DE IMPLEMENTACIÓN                                       */
  /* ======================================================================== */
  {
    id: "sdk-interop-sec-4",
    type: "texto",
    order: 13,
    content: {
      text: {
        html: `<h2>4. Guía Práctica de Implementación</h2>
<p>Los siguientes ejemplos reproducen las interfaces oficiales del SDK y los patrones verificados en las implementaciones de referencia.</p>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-4-install",
    type: "codigo",
    order: 14,
    content: {
      code: {
        language: "bash",
        filename: "Instalación modular de paquetes NPM",
        code: `# Autenticación OAuth2 / OIDC
npm install @sgab-bb-interop/auth

# Cliente REST
npm install @sgab-bb-interop/rest @sgab-bb-interop/auth

# Cliente SOAP (requiere Node.js v18 LTS o v20 LTS)
npm install @sgab-bb-interop/soap @sgab-bb-interop/auth

# Cliente X-Road
npm install @sgab-bb-interop/xroad @sgab-bb-interop/auth

# Toolkit servidor (adaptadores / handlers)
npm install @sgab-bb-interop/server`,
      },
    },
  },
  {
    id: "sdk-interop-sec-4-1-text",
    type: "texto",
    order: 15,
    content: {
      text: {
        html: `<h3>4.1. Autenticación OAuth2 / OIDC y Cliente REST</h3>
<p>Configuración de <code>AuthClient</code> con renovación proactiva del token y <code>RestClient</code> con reintentos exponenciales y validación de respuesta mediante JSON Schema.</p>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-4-1-code",
    type: "codigo",
    order: 16,
    content: {
      code: {
        language: "typescript",
        filename: "Consumo REST con AuthClient, reintentos y validación JSON Schema",
        code: `import { AuthClient } from '@sgab-bb-interop/auth';
import { RestClient } from '@sgab-bb-interop/rest';

const authClient = new AuthClient({
  issuerUrl: 'https://auth.example.com',
  clientId: 'mi-cliente',
  clientSecret: 'mi-secreto',
  grantType: 'client_credentials',
  scopes: ['api.read', 'api.write'],
  autoRenew: true,
  renewalMargin: 300, // Renovar 5 min antes de expirar
});

const restClient = new RestClient({
  baseUrl: 'https://api.example.com',
  authClient, // Inyecta y renueva automáticamente el token Bearer
  retry: {
    maxRetries: 3,
    initialDelay: 1000,
    backoffMultiplier: 2,
  },
});

interface Usuario {
  id: number;
  nombre: string;
  email: string;
}

const response = await restClient.get<Usuario>('/usuarios/123', {
  responseSchema: {
    type: 'object',
    properties: {
      id: { type: 'number' },
      nombre: { type: 'string' },
      email: { type: 'string', format: 'email' },
    },
    required: ['id', 'nombre', 'email'],
  },
});`,
      },
    },
  },
  {
    id: "sdk-interop-sec-4-2-text",
    type: "texto",
    order: 17,
    content: {
      text: {
        html: `<h3>4.2. Integración con Servicios SOAP (WS-Security y XSD)</h3>
<p>Integración contra servicios SOAP 1.1/1.2 utilizando <code>SoapClient</code> con perfil <code>WS-Security UsernameToken</code> y validación opcional contra esquemas XSD. <strong>Nota de compatibilidad:</strong> el paquete <code>@sgab-bb-interop/soap</code> requiere <strong>Node.js v18 LTS o v20 LTS</strong>.</p>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-4-2-code",
    type: "codigo",
    order: 18,
    content: {
      code: {
        language: "typescript",
        filename: "Consumo SOAP con WS-Security UsernameToken y validación XSD",
        code: `import { SoapClient } from '@sgab-bb-interop/soap';

const soapClient = new SoapClient({
  wsdlUrl: 'https://servicio.example.com/servicio?wsdl',
  soapVersion: '1.1',
  wsSecurity: {
    type: 'UsernameToken',
    username: 'usuario',
    password: 'contraseña',
    passwordType: 'PasswordDigest',
    addTimestamp: true,
  },
  validateWithXsd: true,
  xsdPath: './schemas/servicio.xsd',
});

await soapClient.initialize();

const resultado = await soapClient.invoke({
  operation: 'ConsultarCiudadano',
  parameters: {
    tipoDocumento: 'CC',
    numeroDocumento: '123456789',
  },
  enableRetry: true,
});`,
      },
    },
  },
  {
    id: "sdk-interop-sec-4-3-text",
    type: "texto",
    order: 19,
    content: {
      text: {
        html: `<h3>4.3. Integración Nacional vía X-Road v6</h3>
<p>Invocación de servicios federados del orden nacional a través del Security Server institucional con identificadores canónicos de 4 niveles y firma digital RSA-SHA256.</p>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-4-3-code",
    type: "codigo",
    order: 20,
    content: {
      code: {
        language: "typescript",
        filename: "Invocación al bus nacional X-Road v6 con firma digital RSA-SHA256",
        code: `import { XRoadClient } from '@sgab-bb-interop/xroad';

const xroadClient = new XRoadClient({
  serverUrl: 'https://xroad.example.com',
  protocol: '6.0',
  client: {
    instance: 'CO',
    memberClass: 'GOV',
    memberCode: 'BOGOTA',
    subsystem: 'portal-transaccional',
  },
  signatureConfig: {
    enabled: true,
    algorithm: 'SHA256',
    privateKey: process.env.XROAD_PRIVATE_KEY!,
    certificate: process.env.XROAD_CERTIFICATE!,
  },
});

const response = await xroadClient.invoke({
  service: {
    instance: 'CO',
    memberClass: 'GOV',
    memberCode: 'REGISTRADURIA',
    subsystem: 'validacion',
    serviceCode: 'validarIdentidad',
    serviceVersion: 'v1',
  },
  parameters: {
    tipoDocumento: 'CC',
    numeroDocumento: '123456789',
  },
  userId: 'operador@entidad.gov.co',
});`,
      },
    },
  },
  {
    id: "sdk-interop-sec-4-4-text",
    type: "texto",
    order: 21,
    content: {
      text: {
        html: `<h3>4.4. Manejo Tipado de Errores y Circuit Breaker</h3>
<p>Todas las excepciones heredan de <code>InteropError</code>, lo que permite implementar degradación controlada cuando el circuito pasa a estado <code>OPEN</code> o cuando se supera un límite de tasa.</p>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-4-4-code",
    type: "codigo",
    order: 22,
    content: {
      code: {
        language: "typescript",
        filename: "Captura de errores tipados InteropError",
        code: `import {
  AuthenticationError,
  CircuitOpenError,
  ValidationError,
  TimeoutError,
  ConnectionError,
  ProtocolError,
  IdempotencyError,
  RateLimitError,
} from '@sgab-bb-interop/core';

try {
  const response = await restClient.get('/usuarios/123');
} catch (error) {
  if (error instanceof CircuitOpenError) {
    console.error(\`Servicio no disponible — circuito \${error.circuitState}\`);
  } else if (error instanceof AuthenticationError) {
    console.error('Error de autenticación:', error.message);
  } else if (error instanceof ValidationError) {
    console.error('Error de validación:', error.details);
  } else if (error instanceof TimeoutError) {
    console.error('Timeout:', error.message);
  } else if (error instanceof ConnectionError) {
    console.error('Error de conexión:', error.message);
  } else if (error instanceof ProtocolError) {
    console.error('Error de protocolo:', error.message);
  } else if (error instanceof IdempotencyError) {
    console.warn('Solicitud duplicada; usando respuesta cacheada', error.previousResponse);
  } else if (error instanceof RateLimitError) {
    console.error(\`Límite excedido; reintentar en \${error.retryAfterMs} ms\`);
  }
}`,
      },
    },
  },

  /* ======================================================================== */
  /* 5. CASOS DE USO PARA EJEMPLIFICAR LA INTEGRACIÓN                         */
  /* ======================================================================== */
  {
    id: "sdk-interop-sec-5",
    type: "texto",
    order: 23,
    content: {
      text: {
        html: `<h2>5. Casos de Uso para Ejemplificar la Integración</h2>
<p>Los tres escenarios siguientes ilustran cómo se combinan los módulos del SDK para resolver necesidades reales de las entidades distritales al servicio de la ciudadanía.</p>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-5-matrix",
    type: "matrix",
    order: 24,
    content: {
      matrix: {
        title: "Escenarios de Integración Distrital y Nacional",
        description:
          "Combinaciones de protocolos y paquetes del SDK aplicadas a trámites y servicios de Bogotá.",
        columns: [
          { key: "caso", label: "Caso de Uso" },
          { key: "protocolo", label: "Protocolo y Paquetes" },
          { key: "flujo", label: "Flujo Técnico y Aprovechamiento del SDK" },
        ],
        rows: [
          {
            id: "uc-tributaria",
            cells: {
              caso: "1. Trámite con consulta tributaria distrital",
              protocolo: "REST/HTTP + OAuth2 (@sgab-bb-interop/rest, @sgab-bb-interop/auth)",
              flujo:
                "Un trámite para la ciudadanía requiere consultar información tributaria en tiempo real. AuthClient gestiona el token client_credentials con renovación proactiva, RestClient ejecuta la consulta con validación JSON Schema, reintentos automáticos y propagación de X-Correlation-Id para trazabilidad completa.",
            },
            status: "success",
          },
          {
            id: "uc-identidad",
            cells: {
              caso: "2. Validación de identidad con entidad nacional",
              protocolo: "X-Road v6 (@sgab-bb-interop/xroad)",
              flujo:
                "Durante una autenticación reforzada se consulta la Registraduría Nacional. XRoadClient construye las cabeceras de 4 niveles (CO/GOV/...), firma el sobre SOAP con RSA-SHA256 mediante XRoadSigner, envía la petición al Security Server y registra el requestId de X-Road en las métricas.",
            },
            status: "success",
          },
          {
            id: "uc-soap",
            cells: {
              caso: "3. Modernización de sistema SOAP legado / Adaptador",
              protocolo:
                "SOAP 1.1/1.2 + Adaptador (@sgab-bb-interop/soap, @sgab-bb-interop/server)",
              flujo:
                "Una entidad opera un sistema legado que solo expone SOAP con WS-Security UsernameToken (o no cuenta con API REST). Un adaptador encapsula SoapClient con validación XSD y circuit breaker, exponiendo hacia el ecosistema una interfaz REST normalizada bajo contrato OAS 3.1 y errores RFC 9457.",
            },
            status: "warning",
          },
        ],
      },
    },
  },

  /* ======================================================================== */
  /* 6. CONFIGURACIÓN DECLARATIVA (BB_INTEROP_*) Y OBSERVABILIDAD             */
  /* ======================================================================== */
  {
    id: "sdk-interop-sec-6",
    type: "texto",
    order: 25,
    content: {
      text: {
        html: `<h2>6. Configuración Declarativa (BB_INTEROP_*) y Observabilidad</h2>
<p>El SDK lee variables de entorno con el prefijo <code>BB_INTEROP_</code> en tiempo de arranque para ajustar timeouts, reintentos, circuit breaker, rate limiting, autenticación y métricas sin modificar código fuente. La precedencia aplicada es: <strong>Valor explícito en constructor &gt; Variable de ambiente &gt; Default en código</strong>.</p>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-6-1-matrix",
    type: "matrix",
    order: 26,
    content: {
      matrix: {
        title: "6.1. Variables de Resiliencia, Timeouts, Idempotencia y Rate Limiting",
        description:
          "Parámetros declarativos para reintentos con backoff, timeouts de red, circuit breaker, caché de idempotencia y control de consumo saliente.",
        columns: [
          { key: "variable", label: "Variable de Entorno" },
          { key: "tipo", label: "Tipo" },
          { key: "defecto", label: "Default" },
          { key: "descripcion", label: "Descripción" },
        ],
        rows: [
          {
            id: "env-retry-max",
            cells: {
              variable: "BB_INTEROP_RETRY_MAX_RETRIES",
              tipo: "int >= 0",
              defecto: "3",
              descripcion: "Número máximo de reintentos por operación.",
            },
            status: "neutral",
          },
          {
            id: "env-retry-initial",
            cells: {
              variable: "BB_INTEROP_RETRY_INITIAL_DELAY",
              tipo: "int ms",
              defecto: "1000",
              descripcion: "Retraso inicial antes del primer reintento.",
            },
            status: "neutral",
          },
          {
            id: "env-retry-backoff",
            cells: {
              variable: "BB_INTEROP_RETRY_BACKOFF_MULTIPLIER",
              tipo: "float",
              defecto: "2",
              descripcion: "Factor multiplicador para backoff exponencial.",
            },
            status: "neutral",
          },
          {
            id: "env-retry-max-delay",
            cells: {
              variable: "BB_INTEROP_RETRY_MAX_DELAY",
              tipo: "int ms",
              defecto: "10000",
              descripcion: "Retraso máximo entre reintentos.",
            },
            status: "neutral",
          },
          {
            id: "env-retry-jitter",
            cells: {
              variable: "BB_INTEROP_RETRY_JITTER",
              tipo: "bool",
              defecto: "true",
              descripcion: "Añade variación aleatoria para evitar thundering herd.",
            },
            status: "success",
          },
          {
            id: "env-timeout-conn",
            cells: {
              variable: "BB_INTEROP_TIMEOUT_CONNECTION",
              tipo: "int ms",
              defecto: "5000",
              descripcion: "Timeout de establecimiento de conexión TCP.",
            },
            status: "neutral",
          },
          {
            id: "env-timeout-read",
            cells: {
              variable: "BB_INTEROP_TIMEOUT_READ",
              tipo: "int ms",
              defecto: "30000",
              descripcion: "Timeout de lectura de respuesta completa.",
            },
            status: "neutral",
          },
          {
            id: "env-cb-enabled",
            cells: {
              variable: "BB_INTEROP_CB_ENABLED",
              tipo: "bool",
              defecto: "true",
              descripcion: "Activa o desactiva el circuit breaker.",
            },
            status: "success",
          },
          {
            id: "env-cb-fail",
            cells: {
              variable: "BB_INTEROP_CB_FAILURE_THRESHOLD",
              tipo: "int",
              defecto: "3",
              descripcion: "Fallas consecutivas de API para abrir el circuito.",
            },
            status: "neutral",
          },
          {
            id: "env-cb-success",
            cells: {
              variable: "BB_INTEROP_CB_SUCCESS_THRESHOLD",
              tipo: "int",
              defecto: "1",
              descripcion: "Éxitos consecutivos en HALF_OPEN para cerrar el circuito.",
            },
            status: "neutral",
          },
          {
            id: "env-cb-half-open",
            cells: {
              variable: "BB_INTEROP_CB_HALF_OPEN_TIMEOUT",
              tipo: "int ms",
              defecto: "30000",
              descripcion: "Tiempo en estado OPEN antes de pasar a HALF_OPEN.",
            },
            status: "neutral",
          },
          {
            id: "env-idemp-max",
            cells: {
              variable: "BB_INTEROP_IDEMPOTENCY_MAX_SIZE",
              tipo: "int",
              defecto: "100",
              descripcion: "Máximo de entradas LRU en la caché de idempotencia.",
            },
            status: "neutral",
          },
          {
            id: "env-idemp-ttl",
            cells: {
              variable: "BB_INTEROP_IDEMPOTENCY_TTL",
              tipo: "int ms",
              defecto: "60000",
              descripcion: "Tiempo de vida de cada entrada en caché.",
            },
            status: "neutral",
          },
          {
            id: "env-rl-enabled",
            cells: {
              variable: "BB_INTEROP_RATE_LIMIT_ENABLED",
              tipo: "bool",
              defecto: "false",
              descripcion: "Activa el control de consumo saliente.",
            },
            status: "neutral",
          },
          {
            id: "env-rl-concurrent",
            cells: {
              variable: "BB_INTEROP_RATE_LIMIT_MAX_CONCURRENT",
              tipo: "int",
              defecto: "10",
              descripcion: "Máximo de requests HTTP simultáneos (semáforo).",
            },
            status: "neutral",
          },
          {
            id: "env-rl-window-count",
            cells: {
              variable: "BB_INTEROP_RATE_LIMIT_WINDOW_COUNT",
              tipo: "int",
              defecto: "100",
              descripcion: "Requests permitidos por ventana deslizante.",
            },
            status: "neutral",
          },
          {
            id: "env-rl-window-ms",
            cells: {
              variable: "BB_INTEROP_RATE_LIMIT_WINDOW_MS",
              tipo: "int ms",
              defecto: "60000",
              descripcion: "Duración de la ventana deslizante de rate limiting.",
            },
            status: "neutral",
          },
          {
            id: "env-rl-store",
            cells: {
              variable: "BB_INTEROP_RATE_LIMIT_STORE",
              tipo: "memory | redis",
              defecto: "memory",
              descripcion: "Almacén del contador: local (memory) o distribuido (redis).",
            },
            status: "neutral",
          },
        ],
      },
    },
  },
  {
    id: "sdk-interop-sec-6-2-matrix",
    type: "matrix",
    order: 27,
    content: {
      matrix: {
        title: "6.2. Variables de Redis, Logging, Autenticación, X-Road y Métricas",
        description:
          "Variables de entorno para respaldo distribuido en Redis, trazas internas, OAuth2/JWT, protocolo X-Road y recolección Prometheus.",
        columns: [
          { key: "variable", label: "Variable de Entorno" },
          { key: "tipo", label: "Tipo" },
          { key: "defecto", label: "Default" },
          { key: "descripcion", label: "Descripción" },
        ],
        rows: [
          {
            id: "env-redis-host",
            cells: {
              variable: "BB_INTEROP_REDIS_HOST",
              tipo: "string",
              defecto: "localhost",
              descripcion: "Host del servidor Redis (requerido si store=redis).",
            },
            status: "neutral",
          },
          {
            id: "env-redis-port",
            cells: {
              variable: "BB_INTEROP_REDIS_PORT",
              tipo: "int",
              defecto: "6379",
              descripcion: "Puerto del servidor Redis.",
            },
            status: "neutral",
          },
          {
            id: "env-redis-pass",
            cells: {
              variable: "BB_INTEROP_REDIS_PASSWORD",
              tipo: "string",
              defecto: "—",
              descripcion: "Contraseña de autenticación Redis.",
            },
            status: "neutral",
          },
          {
            id: "env-redis-db",
            cells: {
              variable: "BB_INTEROP_REDIS_DB",
              tipo: "int",
              defecto: "0",
              descripcion: "Número de base de datos Redis.",
            },
            status: "neutral",
          },
          {
            id: "env-redis-prefix",
            cells: {
              variable: "BB_INTEROP_REDIS_KEY_PREFIX",
              tipo: "string",
              defecto: "bb-interop:rl:",
              descripcion: "Prefijo de claves en Redis.",
            },
            status: "neutral",
          },
          {
            id: "env-redis-tls",
            cells: {
              variable: "BB_INTEROP_REDIS_TLS",
              tipo: "bool",
              defecto: "false",
              descripcion: "Activa conexión TLS/SSL a Redis.",
            },
            status: "neutral",
          },
          {
            id: "env-redis-timeout",
            cells: {
              variable: "BB_INTEROP_REDIS_CONNECT_TIMEOUT",
              tipo: "int ms",
              defecto: "5000",
              descripcion: "Timeout de conexión a Redis.",
            },
            status: "neutral",
          },
          {
            id: "env-log-enabled",
            cells: {
              variable: "BB_INTEROP_LOG_ENABLED",
              tipo: "bool",
              defecto: "true",
              descripcion: "Activa el logging interno del SDK.",
            },
            status: "success",
          },
          {
            id: "env-log-level",
            cells: {
              variable: "BB_INTEROP_LOG_LEVEL",
              tipo: "debug|info|warn|error",
              defecto: "info",
              descripcion: "Nivel mínimo de log emitido por el SDK.",
            },
            status: "neutral",
          },
          {
            id: "env-auth-grant",
            cells: {
              variable: "BB_INTEROP_AUTH_GRANT_TYPE",
              tipo: "enum",
              defecto: "client_credentials",
              descripcion:
                "Flujo OAuth2: client_credentials, password o authorization_code.",
            },
            status: "neutral",
          },
          {
            id: "env-auth-scopes",
            cells: {
              variable: "BB_INTEROP_AUTH_SCOPES",
              tipo: "string (CSV)",
              defecto: "—",
              descripcion: "Scopes OAuth2 separados por coma.",
            },
            status: "neutral",
          },
          {
            id: "env-auth-margin",
            cells: {
              variable: "BB_INTEROP_AUTH_RENEWAL_MARGIN",
              tipo: "int seg",
              defecto: "300",
              descripcion: "Segundos antes de expiración para renovar el token.",
            },
            status: "neutral",
          },
          {
            id: "env-auth-renew",
            cells: {
              variable: "BB_INTEROP_AUTH_AUTO_RENEW",
              tipo: "bool",
              defecto: "true",
              descripcion: "Renueva automáticamente el token antes de expirar.",
            },
            status: "success",
          },
          {
            id: "env-auth-jwks",
            cells: {
              variable: "BB_INTEROP_AUTH_JWKS_CACHE_MAX_AGE",
              tipo: "int ms",
              defecto: "600000",
              descripcion: "Tiempo de vida de la caché de claves JWKS (10 min).",
            },
            status: "neutral",
          },
          {
            id: "env-auth-clock",
            cells: {
              variable: "BB_INTEROP_AUTH_JWT_CLOCK_TOLERANCE",
              tipo: "int seg",
              defecto: "60",
              descripcion: "Tolerancia de reloj para validación de expiración JWT.",
            },
            status: "neutral",
          },
          {
            id: "env-xroad-proto",
            cells: {
              variable: "BB_INTEROP_XROAD_PROTOCOL",
              tipo: "4.0 | 6.0",
              defecto: "6.0",
              descripcion: "Versión del protocolo X-Road.",
            },
            status: "neutral",
          },
          {
            id: "env-xroad-timeout",
            cells: {
              variable: "BB_INTEROP_XROAD_REQUEST_TIMEOUT",
              tipo: "int ms",
              defecto: "30000",
              descripcion: "Timeout total de la petición X-Road.",
            },
            status: "neutral",
          },
          {
            id: "env-xroad-sign",
            cells: {
              variable: "BB_INTEROP_XROAD_SIGN_ALGORITHM",
              tipo: "SHA256 | SHA512",
              defecto: "SHA256",
              descripcion: "Algoritmo de firma digital para mensajes X-Road.",
            },
            status: "neutral",
          },
          {
            id: "env-metrics-prefix",
            cells: {
              variable: "BB_INTEROP_METRICS_PREFIX",
              tipo: "string",
              defecto: "interop_",
              descripcion: "Prefijo para los nombres de métricas Prometheus.",
            },
            status: "neutral",
          },
          {
            id: "env-metrics-default",
            cells: {
              variable: "BB_INTEROP_METRICS_DEFAULT_METRICS",
              tipo: "bool",
              defecto: "false",
              descripcion: "Recolecta métricas de proceso Node.js (CPU, memoria, GC).",
            },
            status: "neutral",
          },
          {
            id: "env-metrics-labels",
            cells: {
              variable: "BB_INTEROP_METRICS_DEFAULT_LABELS",
              tipo: "string CSV",
              defecto: "—",
              descripcion: "Labels globales en formato key=value,key2=value2.",
            },
            status: "neutral",
          },
        ],
      },
    },
  },
  {
    id: "sdk-interop-sec-6-3-text",
    type: "texto",
    order: 28,
    content: {
      text: {
        html: `<h3>6.3. Métricas Homogéneas Prometheus (PrometheusMetricsCollector)</h3>
<p>El paquete <code>@sgab-bb-interop/core</code> incluye <code>PrometheusMetricsCollector</code>, listo para producción, que implementa la interfaz <code>MetricsCollector</code> (eventos <code>request</code>, <code>retry</code>, <code>error</code> y <code>circuit_breaker</code>) y registra las seis métricas homogéneas obligatorias:</p>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-6-3-matrix",
    type: "matrix",
    order: 29,
    content: {
      matrix: {
        title: "Catálogo de Métricas Homogéneas Prometheus",
        description:
          "Las seis métricas obligatorias emitidas por PrometheusMetricsCollector para observabilidad uniforme.",
        columns: [
          { key: "metrica", label: "Métrica" },
          { key: "tipo", label: "Tipo" },
          { key: "labels", label: "Labels Clave" },
          { key: "cobertura", label: "Cobertura Operativa" },
        ],
        rows: [
          {
            id: "met-requests",
            cells: {
              metrica: "interop_requests_total",
              tipo: "Counter",
              labels: "client, endpoint, method, status",
              cobertura: "Throughput y disponibilidad por integración.",
            },
            status: "success",
          },
          {
            id: "met-duration",
            cells: {
              metrica: "interop_request_duration_seconds",
              tipo: "Histogram",
              labels: "client, endpoint, method",
              cobertura: "Latencia por percentiles (p50/p95/p99).",
            },
            status: "success",
          },
          {
            id: "met-errors",
            cells: {
              metrica: "interop_errors_total",
              tipo: "Counter",
              labels: "client, endpoint, method, error_type",
              cobertura: "Tasa de error clasificada por tipo.",
            },
            status: "success",
          },
          {
            id: "met-retries",
            cells: {
              metrica: "interop_retries_total",
              tipo: "Counter",
              labels: "client, endpoint, method, error_type",
              cobertura: "Volumen de reintentos automáticos.",
            },
            status: "success",
          },
          {
            id: "met-cb-trans",
            cells: {
              metrica: "interop_circuit_breaker_transitions_total",
              tipo: "Counter",
              labels: "client, endpoint, to_state",
              cobertura: "Historial de transiciones del circuit breaker.",
            },
            status: "success",
          },
          {
            id: "met-cb-open",
            cells: {
              metrica: "interop_circuit_breaker_open",
              tipo: "Gauge",
              labels: "client, endpoint",
              cobertura: "Estado en tiempo real (1=OPEN/HALF_OPEN, 0=CLOSED).",
            },
            status: "success",
          },
        ],
      },
    },
  },
  {
    id: "sdk-interop-sec-6-3-code",
    type: "codigo",
    order: 30,
    content: {
      code: {
        language: "typescript",
        filename: "Configuración de PrometheusMetricsCollector en un cliente del SDK",
        code: `import { PrometheusMetricsCollector } from '@sgab-bb-interop/core';
import { RestClient } from '@sgab-bb-interop/rest';

const metricsCollector = new PrometheusMetricsCollector({
  collectDefaultMetrics: true,
  defaultLabels: { service: 'mi-entidad-interop', env: 'prod' },
  prefix: 'interop_',
});

const client = new RestClient({
  baseUrl: 'https://api.example.com',
  metrics: {
    enabled: true,
    collector: metricsCollector,
  },
});`,
      },
    },
  },

  /* ======================================================================== */
  /* 7. PROCESO DE INCORPORACIÓN (ONBOARDING) Y CHECKLIST TÉCNICO             */
  /* ======================================================================== */
  {
    id: "sdk-interop-sec-7",
    type: "texto",
    order: 31,
    content: {
      text: {
        html: `<h2>7. Proceso de Incorporación (Onboarding) y Checklist Técnico</h2>
<p>La incorporación de una entidad distrital al ecosistema sigue un flujo progresivo en cinco etapas desde el levantamiento técnico hasta el paso a producción:</p>
<ol>
  <li><strong>1. Levantamiento técnico:</strong> Entregar la documentación de la API (OAS 3.1 para REST o WSDL/XSD para SOAP), definir el método de autenticación, documentar el SLA esperado y habilitar ambiente de pruebas.</li>
  <li><strong>2. Configuración del SDK:</strong> Seleccionar el cliente adecuado (<code>RestClient</code>, <code>SoapClient</code> o <code>XRoadClient</code>) y dimensionar las variables <code>BB_INTEROP_*</code> de timeouts, reintentos y circuit breaker conforme al SLA.</li>
  <li><strong>3. Implementación de la capa de acceso / adaptador:</strong> Encapsular la lógica de comunicación y mapear las respuestas o errores del sistema origen a los tipos <code>InteropError</code> y estructura RFC 9457.</li>
  <li><strong>4. Definición del contrato normalizado:</strong> Formalizar el contrato OAS 3.1 con <code>operationId</code> único, roles (<code>x-roles</code>) y convenciones de nombrado para que los consumidores interactúen con una interfaz uniforme.</li>
  <li><strong>5. Pruebas y puesta en producción:</strong> Ejecutar pruebas unitarias (cobertura &gt;= 80%), pruebas de integración en ambiente de pruebas y verificar la emisión de métricas y <code>X-Correlation-Id</code>.</li>
</ol>`,
      },
    },
  },
  {
    id: "sdk-interop-sec-7-matrix",
    type: "matrix",
    order: 32,
    content: {
      matrix: {
        title: "Criterios de Verificación de Onboarding",
        description:
          "Checklist técnico obligatorio previo al paso a producción de cualquier integración distrital.",
        columns: [
          { key: "criterio", label: "Criterio de Verificación de Onboarding" },
          { key: "estandar", label: "Estándar Esperado" },
        ],
        rows: [
          {
            id: "onb-tls",
            cells: {
              criterio: "Transporte seguro",
              estandar: "HTTPS con TLS 1.2 como mínimo (sin URLs http:// en producción).",
            },
            status: "success",
          },
          {
            id: "onb-contrato",
            cells: {
              criterio: "Documentación de contrato",
              estandar: "OAS 3.1 (REST) o WSDL/XSD (SOAP) aprobado antes de despliegue.",
            },
            status: "success",
          },
          {
            id: "onb-auth",
            cells: {
              criterio: "Autenticación y autorización",
              estandar: "OAuth 2.0 (client_credentials), WS-Security o firma X-Road verificada.",
            },
            status: "success",
          },
          {
            id: "onb-http",
            cells: {
              criterio: "Códigos HTTP y errores",
              estandar: "Códigos semánticos (2xx/4xx/5xx) y formato RFC 9457 con correlationId.",
            },
            status: "success",
          },
          {
            id: "onb-resiliencia",
            cells: {
              criterio: "Resiliencia configurada",
              estandar: "Variables BB_INTEROP_* ajustadas al SLA (timeouts, reintentos y CB).",
            },
            status: "success",
          },
          {
            id: "onb-obs",
            cells: {
              criterio: "Observabilidad y pruebas",
              estandar: "Cobertura >= 80%, X-Correlation-Id propagado y métricas /metrics activas.",
            },
            status: "success",
          },
        ],
      },
    },
  },
];

export const SDK_INTEROP_CMS_GUIDE: GuiaVinculacion = normalizeGuia({
  id: SDK_INTEROP_METADATA.guideId,
  numeroIdentificador: SDK_INTEROP_METADATA.guideNumber,
  titulo: SDK_INTEROP_METADATA.title,
  slug: SDK_INTEROP_METADATA.slug,
  resumenEjecutivo: SDK_INTEROP_METADATA.subtitle,
  estado: "Publicado",
  categoriaPrincipal: "Interoperabilidad",
  audiencias: ["Ingeniería"],
  nivelAccesibilidad: "WCAG 2.2 AA",
  bloquesContenido: SDK_INTEROP_CONTENT_BLOCKS,
  ultimaModificacion: "2026-12-08T08:45:00.000Z",
  badges: ["Interoperabilidad", "GovStack", "SDK v1.0.0"],
  relatedGuides: ["guia-bb-consent", "guia-interoperabilidad"],
  author: "Alcaldía de Bogotá",
  createdAt: "2026-12-08T08:45:00.000Z",
  updatedAt: "2026-12-08T08:45:00.000Z",
});
