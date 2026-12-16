/**
 * Fuente de datos estructurada para la Guía de Uso: Autenticación con Credenciales Verificables
 * Ecosistema Bogotá Stack — Alcaldía de Bogotá
 *
 * Compatible con los bloques modulares del Backoffice
 * (`texto`, `codigo`, `matrix`, `alerta`, `componente`).
 */

import { type ContentBlock, type GuiaVinculacion, normalizeGuia } from "@/types/guide";

export interface AutenticacionCvSummaryMetric {
  label: string;
  value: string;
  detail: string;
  accent: "primary" | "secondary" | "tertiary";
}

export interface AutenticacionCvMetadata {
  code: string;
  slug: string;
  guideId: string;
  guideNumber: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  version: string;
  summaryMetrics: AutenticacionCvSummaryMetric[];
}

export const AUTENTICACION_CV_METADATA: AutenticacionCvMetadata = {
  code: "autenticacion-cv",
  slug: "autenticacion-cv",
  guideId: "guia-autenticacion-cv",
  guideNumber: "1.12",
  eyebrow: "LÍNEA 2 · AUTENTICACIÓN DESCENTRALIZADA · CREDENCIALES VERIFICABLES",
  title: "Guía de uso para entidades y aplicaciones integradoras: Autenticación con Credenciales Verificables",
  subtitle:
    "Lineamiento técnico oficial de la Alcaldía de Bogotá para integrar autenticación con credenciales verificables mediante Keycloak (OpenID Connect), PKCE S256, consultas DCQL y billetera digital del ciudadano.",
  version: "1.2.0",
  summaryMetrics: [
    {
      label: "Protocolo de Integración",
      value: "OpenID Connect · PKCE S256",
      detail: "Authorization Code Flow ante Keycloak",
      accent: "primary",
    },
    {
      label: "Estándares de Credenciales",
      value: "OID4VP · OID4VCI",
      detail: "Divulgación selectiva con dcql_query",
      accent: "tertiary",
    },
    {
      label: "Componentes Internos",
      value: "vp-oidc-bridge · Walt.id Verifier",
      detail: "Desacoplados en infraestructura central",
      accent: "secondary",
    },
    {
      label: "Accesibilidad y Soporte",
      value: "WCAG 2.2 AA · Mesa de Servicios",
      detail: "Alternativa textual al QR y navegación por teclado",
      accent: "primary",
    },
  ],
};

export const AUTENTICACION_CV_CONTENT_BLOCKS: ContentBlock[] = [
  /* ======================================================================== */
  /* 0. GLOSARIO TÉCNICO                                                      */
  /* ======================================================================== */
  {
    id: "vc-glosario-matrix",
    type: "matrix",
    order: 1,
    content: {
      matrix: {
        title: "Glosario Técnico",
        description:
          "Definición operativa de parámetros y claims clave de OpenID Connect utilizados en la autenticación con credenciales verificables.",
        columns: [
          { key: "termino", label: "Término / Parámetro" },
          { key: "definicion", label: "Definición Operativa" },
        ],
        rows: [
          {
            id: "gl-prompt-login",
            cells: {
              termino: "prompt=login",
              definicion:
                "Parámetro de OpenID Connect que obliga a autenticarse de nuevo, sin reutilizar la sesión existente.",
            },
            status: "neutral",
          },
          {
            id: "gl-max-age",
            cells: {
              termino: "max_age",
              definicion:
                "Tiempo máximo, en segundos, desde la última autenticación que la aplicación acepta.",
            },
            status: "neutral",
          },
          {
            id: "gl-auth-time",
            cells: {
              termino: "auth_time",
              definicion:
                "Claim del ID Token que indica el momento en que ocurrió la autenticación.",
            },
            status: "success",
          },
          {
            id: "gl-refresh-token",
            cells: {
              termino: "refresh_token",
              definicion:
                "Token que permite renovar el acceso sin una nueva autenticación.",
            },
            status: "warning",
          },
        ],
      },
    },
  },

  /* ======================================================================== */
  /* 1. AUDIENCIA Y PRINCIPIO DE INTEGRACIÓN                                  */
  /* ======================================================================== */
  {
    id: "vc-sec-1",
    type: "texto",
    order: 2,
    content: {
      text: {
        html: `<h2>1. Audiencia y principio de integración</h2>
<p>Esta guía está dirigida a entidades y aplicaciones integradoras de la <strong>Alcaldía de Bogotá</strong> que desean habilitar autenticación con credenciales verificables en un trámite o servicio digital. La aplicación se integra exclusivamente con <strong>Keycloak</strong> por <strong>OpenID Connect</strong>; nunca llama directamente a <code>Walt.id</code>, al <code>vp-oidc-bridge</code> ni al <code>status list</code> para iniciar sesión.</p>
<p>La entidad define el propósito del trámite y los atributos mínimos requeridos. La aplicación puede indicar en la solicitud de login la consulta de credencial (<code>dcql_query</code>) con los atributos que necesita; si no la envía, se usa la consulta por defecto del bridge (correo electrónico, nombres y apellidos). El tipo y número de documento se solicitan mediante una consulta explícita del trámite; el Portal los incluye en su propia política de Identity BB.</p>
<p>Es responsabilidad de la aplicación definir su consulta y verificar en los claims recibidos que corresponden exactamente a lo solicitado. Los emisores de confianza y las políticas de verificación y estado de la credencial se aplican en el servidor.</p>`,
      },
    },
  },
  {
    id: "vc-diag-1",
    type: "componente",
    order: 3,
    content: {
      component: {
        componentId: "diagrama-principio-oidc",
        componentName: "Principio de integración: la aplicación solo se integra con Keycloak",
        description:
          "Diagrama interactivo de frontera entre la zona de integración de la entidad (OpenID Connect) y la zona interna desacoplada (vp-oidc-bridge, Walt.id Verifier y Wallet del ciudadano).",
      },
    },
  },
  {
    id: "vc-diag-2",
    type: "componente",
    order: 4,
    content: {
      component: {
        componentId: "matriz-responsabilidades-vc",
        componentName:
          "Responsabilidades de la aplicación, controles del servidor y elementos que la entidad no recibe",
        description:
          "Grilla comparativa de tres columnas con responsabilidades de la entidad, controles de servidor no modificables y elementos restringidos.",
      },
    },
  },

  /* ======================================================================== */
  /* 2. ANTES DE INTEGRAR                                                     */
  /* ======================================================================== */
  {
    id: "vc-sec-2",
    type: "texto",
    order: 5,
    content: {
      text: {
        html: `<h2>2. Antes de integrar</h2>
<p>Antes de iniciar la integración técnica en los ambientes de la <strong>Alcaldía de Bogotá</strong>, la entidad debe entregar al equipo de Identidad y Acceso los siguientes seis insumos:</p>
<ol>
  <li>Nombre y responsable del trámite.</li>
  <li>Nivel de identidad y autenticación requerido.</li>
  <li>Atributos estrictamente necesarios y su justificación funcional.</li>
  <li>Audiencia, URLs de retorno (<code>redirect_uri</code>) y clientes de la aplicación (por ejemplo, bajo el dominio <code>alcaldiabogota.gov.co</code>).</li>
  <li>Tratamiento de datos, consentimiento y retención aplicables.</li>
  <li>Ambientes requeridos y responsable técnico para pruebas.</li>
</ol>`,
      },
    },
  },
  {
    id: "vc-sec-2-alerta",
    type: "alerta",
    order: 6,
    content: {
      alert: {
        variant: "info",
        message:
          "El resultado de este alistamiento será una configuración aprobada de cliente Keycloak, IdP vp-bridge, mappers del realm y la consulta dcql_query que la aplicación usará. La entidad no recibe claves privadas, credenciales administrativas de Walt.id ni acceso de escritura al status list.",
      },
    },
  },

  /* ======================================================================== */
  /* 3. FLUJO DE UNA APLICACIÓN                                               */
  /* ======================================================================== */
  {
    id: "vc-sec-3",
    type: "texto",
    order: 7,
    content: {
      text: {
        html: `<h2>3. Flujo de una aplicación</h2>
<p>El recorrido estándar de autenticación con credenciales verificables desde una aplicación integradora comprende cinco pasos:</p>
<ol>
  <li><strong>Redirección inicial:</strong> Redirigir al ciudadano al endpoint de autorización de <code>Keycloak</code> con <code>Authorization Code Flow</code>, <code>state</code>, <code>nonce</code>, <code>PKCE S256</code> y un <code>redirect_uri</code> registrado.</li>
  <li><strong>Selección de IdP y consulta DCQL:</strong> Solicitar el IdP de credenciales verificables conforme a la configuración de <code>Keycloak</code>, por ejemplo con <code>kc_idp_hint=vp-bridge</code> o el mecanismo de selección de IdP aprobado para el realm. Si el trámite necesita atributos distintos de los de la consulta por defecto, enviar <code>dcql_query</code> (Keycloak la reenvía al bridge).</li>
  <li><strong>Presentación en billetera:</strong> Keycloak redirige al <code>vp-oidc-bridge</code>; el ciudadano escanea o abre el código QR y aprueba la presentación en su <code>Wallet</code>.</li>
  <li><strong>Canje de código en backend:</strong> Keycloak redirige a la aplicación con un código de autorización de Keycloak. El backend canjea ese código ante Keycloak; nunca lo canjea ante el bridge.</li>
  <li><strong>Validación criptográfica del token:</strong> El backend valida firma, <code>iss</code>, <code>aud</code>, expiración y demás requisitos del JWT de Keycloak usando discovery / <code>JWKS</code> de Keycloak. Cuando se solicitó una nueva presentación de la credencial, verifica además que el claim <code>auth_time</code> sea posterior a la solicitud.</li>
</ol>
<p>La aplicación no conserva la presentación verificable (VP), la credencial verificable (VC) ni el QR: trabaja únicamente con los claims del token final de Keycloak. Según la configuración de los mappers de Keycloak, el token del bridge (<code>vp_bridge_access_token</code>, JWT de 15 minutos) puede estar disponible para el cliente; si no lo necesita, no debe solicitarlo ni reenviarlo.</p>`,
      },
    },
  },
  {
    id: "vc-sec-3-code",
    type: "codigo",
    order: 8,
    content: {
      code: {
        language: "http",
        filename: "solicitud-autorizacion-oidc.http",
        code: `GET https://identidad.alcaldiabogota.gov.co/realms/bogota/protocol/openid-connect/auth?
  client_id=tramite-entidad-web&
  response_type=code&
  scope=openid%20profile%20email&
  redirect_uri=https%3A%2F%2Ftramites.alcaldiabogota.gov.co%2Fcallback&
  state=8f2a9c4d-1b7e-4a22-9d10-c31e9a4f0012&
  nonce=n-0S6_WzA2Mj&
  code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM&
  code_challenge_method=S256&
  kc_idp_hint=vp-bridge`,
      },
    },
  },
  {
    id: "vc-diag-3",
    type: "componente",
    order: 9,
    content: {
      component: {
        componentId: "secuencia-flujo-vc",
        componentName: "Flujo de autenticación de una aplicación integradora",
        description:
          "Diagrama de secuencia en tres fases (Inicio OIDC, Presentación de la credencial, Retorno a la aplicación) entre los cinco actores del ecosistema.",
      },
    },
  },

  /* ======================================================================== */
  /* 4. NUEVA PRESENTACIÓN DE LA CREDENCIAL                                   */
  /* ======================================================================== */
  {
    id: "vc-sec-4",
    type: "texto",
    order: 10,
    content: {
      text: {
        html: `<h2>4. Nueva presentación de la credencial</h2>
<p>Cuando una operación crítica o trámite requiera evidencia fresca mediante una nueva presentación de la credencial, la aplicación debe enviar al ciudadano a <code>Keycloak</code> con los parámetros <code>prompt=login</code> y <code>kc_idp_hint=vp-bridge</code>, además de los parámetros estándar del flujo de la aplicación (<code>Authorization Code</code>, <code>state</code>, <code>nonce</code>, <code>PKCE S256</code> y <code>redirect_uri</code> registrado):</p>
<ul>
  <li><code>prompt=login</code> hace que Keycloak ignore la sesión existente.</li>
  <li><code>kc_idp_hint=vp-bridge</code> hace que la nueva autenticación se realice con la billetera.</li>
  <li>Si la política del trámite admite una ventana de vigencia, puede usarse <code>max_age=&lt;segundos&gt;</code> en lugar de <code>prompt=login</code>.</li>
</ul>
<p>Al recibir la respuesta, la aplicación debe verificar obligatoriamente que el claim <code>auth_time</code> del ID Token sea posterior al momento en que se originó la solicitud. La renovación de tokens con <code>refresh_token</code> no constituye una nueva presentación.</p>`,
      },
    },
  },
  {
    id: "vc-sec-4-code",
    type: "codigo",
    order: 11,
    content: {
      code: {
        language: "typescript",
        filename: "verificacion-auth-time.ts",
        code: `// Validación obligatoria tras solicitar una nueva presentación (prompt=login o max_age)
export function validarNuevaPresentacion(
  idTokenClaims: { auth_time?: number; iss: string; aud: string },
  solicitudEnviadaMs: number,
  margenRelojSegundos = 5,
): boolean {
  if (typeof idTokenClaims.auth_time !== "number") {
    throw new Error("El ID Token no incluye el claim auth_time requerido.");
  }

  const solicitudSegundos = Math.floor(solicitudEnviadaMs / 1000) - margenRelojSegundos;
  // refresh_token mantiene el auth_time original: si no es posterior, rechazar como nueva presentación
  return idTokenClaims.auth_time >= solicitudSegundos;
}`,
      },
    },
  },

  /* ======================================================================== */
  /* 5. CREDENCIAL RECHAZADA: MENSAJE AL CIUDADANO                            */
  /* ======================================================================== */
  {
    id: "vc-sec-5",
    type: "texto",
    order: 12,
    content: {
      text: {
        html: `<h2>5. Credencial rechazada: mensaje al ciudadano</h2>
<p>Cuando la credencial del ciudadano no es aceptada (por ejemplo, porque está revocada, vencida o su firma criptográfica no es válida), el mensaje lo presenta el <strong>Portal</strong> mediante el componente que valida la credencial, de forma única y estandarizada para todas las aplicaciones integradas. El mensaje es genérico y no revela la causa técnica del rechazo; la causa queda registrada como categoría en los logs para la mesa de servicios.</p>
<p>La aplicación integradora debe cumplir las siguientes reglas:</p>
<ul>
  <li>No reemplazar ese mensaje ni mostrar mensajes propios con causas técnicas del rechazo.</li>
  <li>Si el ciudadano regresa a la aplicación sin sesión autenticada, ofrecer intentar de nuevo el inicio de sesión y orientarlo a emitir una nueva credencial en el Portal.</li>
  <li>Remitir a los canales de atención cuando el problema persista, sin solicitar capturas del código QR, tokens ni datos de la credencial.</li>
</ul>`,
      },
    },
  },
  {
    id: "vc-sec-5-alerta",
    type: "alerta",
    order: 13,
    content: {
      alert: {
        variant: "warning",
        message:
          "Nunca solicites al ciudadano capturas de pantalla del código QR, tokens JWT ni el contenido crudo de su credencial verificable. Ante rechazos persistentes, orienta hacia la emisión de una nueva credencial en el Portal o hacia los canales de atención oficiales de la Alcaldía de Bogotá.",
      },
    },
  },

  /* ======================================================================== */
  /* 6. CLAIMS Y AUTORIZACIÓN                                                 */
  /* ======================================================================== */
  {
    id: "vc-sec-6",
    type: "texto",
    order: 14,
    content: {
      text: {
        html: `<h2>6. Claims y autorización</h2>
<p><code>Keycloak</code> puede incluir atributos verificados conforme a sus IDP y Protocol Mappers configurados en el realm. Con la consulta por defecto, los claims disponibles son <code>email</code>, <code>given_name</code>, <code>family_name</code> y <code>vp_claims</code>; otros nombres de atributos se acuerdan por trámite.</p>
<p>Todos los datos personales de la credencial (incluidos el tipo y número de documento y los indicadores de edad) son de divulgación selectiva: la aplicación solo los recibe si los solicita explícitamente en su <code>dcql_query</code>. Para reducir la exposición de datos, aplica estas cinco reglas de minimización:</p>
<ol>
  <li>Solicitar únicamente los claims que el backend realmente necesita para ejecutar el trámite.</li>
  <li>Preferir atributos directos y roles de <code>Keycloak</code> para decisiones de autorización frecuentes.</li>
  <li>Evitar reenviar <code>vp_claims</code> al frontend, salvo que resulte estrictamente indispensable.</li>
  <li>No interpretar que la sola existencia de una credencial verificable (VC) asigna automáticamente un rol en la aplicación.</li>
  <li>Solicitar una nueva presentación de la credencial cuando el caso de uso requiera evidencia fresca, según la política aprobada y con los parámetros indicados en el capítulo 4.</li>
</ol>`,
      },
    },
  },

  /* ======================================================================== */
  /* 7. PRUEBAS DE INTEGRACIÓN DE LA ENTIDAD                                  */
  /* ======================================================================== */
  {
    id: "vc-sec-7",
    type: "texto",
    order: 15,
    content: {
      text: {
        html: `<h2>7. Pruebas de integración de la entidad</h2>
<p>Toda aplicación integradora debe ejecutar y evidenciar los ocho escenarios de prueba detallados en la siguiente matriz antes de solicitar su paso a producción en el ecosistema de la <strong>Alcaldía de Bogotá</strong>.</p>`,
      },
    },
  },
  {
    id: "vc-sec-7-matrix",
    type: "matrix",
    order: 16,
    content: {
      matrix: {
        title: "Tabla 1. Pruebas de integración de la entidad y resultado esperado",
        description:
          "Matriz oficial de verificación funcional y de seguridad para aplicaciones integradoras de la Alcaldía de Bogotá.",
        columns: [
          { key: "prueba", label: "Caso de Prueba" },
          { key: "resultado", label: "Resultado Esperado" },
        ],
        rows: [
          {
            id: "test-1",
            cells: {
              prueba: "Inicio OIDC",
              resultado: "Keycloak rechaza redirect_uri o PKCE inválidos y conserva state.",
            },
            status: "success",
          },
          {
            id: "test-2",
            cells: {
              prueba: "Login VC válido",
              resultado: "La aplicación recibe código/tokens de Keycloak y atributos autorizados.",
            },
            status: "success",
          },
          {
            id: "test-3",
            cells: {
              prueba: "Atributos mínimos",
              resultado:
                "La aplicación verifica que los claims recibidos corresponden a la consulta que envió.",
            },
            status: "success",
          },
          {
            id: "test-4",
            cells: {
              prueba: "VC rechazada",
              resultado:
                "El Portal muestra un mensaje genérico de credencial rechazada, sin revelar la causa; la aplicación no recibe sesión autenticada y sigue el lineamiento de «Credencial rechazada: mensaje al ciudadano».",
            },
            status: "warning",
          },
          {
            id: "test-5",
            cells: {
              prueba: "Revocación",
              resultado: "Una VC revocada no permite crear una nueva sesión VC.",
            },
            status: "error",
          },
          {
            id: "test-6",
            cells: {
              prueba: "Regresión",
              resultado: "La integración funciona después de actualizar IdP, mappers o Keycloak.",
            },
            status: "success",
          },
          {
            id: "test-7",
            cells: {
              prueba: "Nueva presentación",
              resultado:
                "Con prompt=login y kc_idp_hint=vp-bridge, Keycloak no reutiliza la sesión, el ciudadano vuelve a presentar la credencial en la billetera y auth_time es posterior a la solicitud.",
            },
            status: "success",
          },
          {
            id: "test-8",
            cells: {
              prueba: "Renovación de tokens",
              resultado:
                "Un refresh_token renueva los tokens sin cambiar auth_time; la aplicación no lo acepta como nueva presentación.",
            },
            status: "warning",
          },
        ],
      },
    },
  },

  /* ======================================================================== */
  /* 8. SOPORTE Y COMPATIBILIDAD                                              */
  /* ======================================================================== */
  {
    id: "vc-sec-8",
    type: "texto",
    order: 17,
    content: {
      text: {
        html: `<h2>8. Soporte y compatibilidad</h2>
<p>Al reportar un incidente a la mesa de servicios de la <strong>Alcaldía de Bogotá</strong>, el equipo técnico de la entidad debe incluir únicamente los datos mínimos de diagnóstico:</p>
<ul>
  <li>Ambiente afectado (pruebas, certificación o producción).</li>
  <li>Fecha y hora exacta del evento.</li>
  <li>Nombre o identificador de la aplicación integradora.</li>
  <li>Huella de correlación si existe.</li>
  <li>Descripción funcional de lo ocurrido.</li>
</ul>
<p><strong>Prohibición de adjuntos sensibles:</strong> No adjuntar capturas de códigos QR, tokens, credenciales verificables (VC), presentaciones verificables (VP), ofertas ni datos personales. La mesa de servicios enruta los incidentes hacia <code>Keycloak</code>, <code>vp-oidc-bridge</code>, <code>Walt.id</code>, <code>status list</code> o Identity BB según la señal técnica.</p>`,
      },
    },
  },
  {
    id: "vc-sec-8-alerta",
    type: "alerta",
    order: 18,
    content: {
      alert: {
        variant: "info",
        message:
          "La interoperabilidad se garantiza con el perfil y la versión de billetera aprobados. Las consultas de compatibilidad de una billetera con OID4VCI u OID4VP se escalan al equipo de identidad de la Alcaldía de Bogotá, que conserva el tratamiento estándar de tokens y proofs.",
      },
    },
  },

  /* ======================================================================== */
  /* 9. INCORPORACIÓN Y CONTRATOS DE UNA ENTIDAD                              */
  /* ======================================================================== */
  {
    id: "vc-sec-9",
    type: "texto",
    order: 19,
    content: {
      text: {
        html: `<h2>9. Incorporación y contratos de una entidad</h2>
<p>El proceso formal de vinculación de una entidad y su aplicación al esquema de credenciales verificables sigue cuatro pasos:</p>
<ol>
  <li><strong>Identificación y tratamiento de datos:</strong> Identificar el trámite, su finalidad, los atributos mínimos y quiénes pueden acceder a ellos. Para el intercambio de información aplicable, registrar base y finalidad del tratamiento, responsabilidades, retención, medidas de seguridad y canal de incidentes en el instrumento institucional correspondiente.</li>
  <li><strong>Registro de cliente Keycloak y descubrimiento OIDC:</strong> Para ingresar con una identidad del Portal, registrar el cliente de <code>Keycloak</code> mediante el administrador del ambiente. Usar el documento <code>/realms/{realm}/.well-known/openid-configuration</code> para obtener los endpoints autorizados de <code>auth</code>, <code>token</code>, <code>userinfo</code>, <code>JWKS</code> y cierre de sesión. El alcance base es <code>openid</code>; los alcances de perfil y correo se habilitan cuando el cliente los necesita y el administrador los autoriza.</li>
  <li><strong>Verificación OID4VP y emisión a iniciativa del ciudadano:</strong> Para verificar una credencial en un trámite propio, usar <code>OID4VP</code>, escoger los atributos del catálogo de la credencial y validar el <code>DID</code> y la lista firmada del emisor. El verificador solicita la presentación. Para una emisión a iniciativa del ciudadano, el trámite puede incorporar <code>bbidentityaccess-vp-login</code> de Identity BB en modo <code>issue</code>, conforme a los contratos de integración vigentes.</li>
  <li><strong>Certificación, promoción y accesibilidad:</strong> Registrar la evidencia de los casos autorizados en Certificación y aplicar el procedimiento institucional de promoción. Mantener instrucciones comprensibles para móvil y escritorio, una <strong>alternativa textual al QR</strong> y <strong>navegación por teclado</strong> en todas las pantallas administradas por el integrador.</li>
</ol>
<p><strong>Notas de protocolo sobre PAR y cierre de sesión:</strong> La integración OIDC documentada inicia con <code>GET</code> al endpoint de autorización y canjea el código con <code>POST</code> al endpoint de token. La consulta <code>dcql_query</code> forma parte de la configuración o del intercambio de autorización acordado con el consumidor. <code>PAR</code> (Pushed Authorization Requests) es una operación separada y su uso sigue el soporte y la configuración del servidor que la anuncie. La sesión del Portal se cierra mediante el endpoint OIDC de <code>Keycloak</code>, limpiando el estado del cliente.</p>`,
      },
    },
  },
  {
    id: "vc-sec-9-code",
    type: "codigo",
    order: 20,
    content: {
      code: {
        language: "bash",
        filename: "oidc-discovery-alcaldia.sh",
        code: `# Descubrimiento dinámico de endpoints autorizados de Keycloak (auth, token, userinfo, JWKS y end_session)
curl -sS "https://identidad.alcaldiabogota.gov.co/realms/bogota/.well-known/openid-configuration" | jq '{
  authorization_endpoint,
  token_endpoint,
  userinfo_endpoint,
  jwks_uri,
  end_session_endpoint,
  pushed_authorization_request_endpoint
}'`,
      },
    },
  },
  {
    id: "vc-sec-9-matrix",
    type: "matrix",
    order: 21,
    content: {
      matrix: {
        title: "Tabla 2. Resultados de autorización y tratamiento en la aplicación",
        description:
          "Acciones obligatorias que debe ejecutar la aplicación integradora según el código de error o resultado devuelto durante el flujo OIDC.",
        columns: [
          { key: "resultado", label: "Resultado" },
          { key: "tratamiento", label: "Tratamiento en la aplicación" },
        ],
        rows: [
          {
            id: "err-access-denied",
            cells: {
              resultado: "access_denied o sesión de presentación fallida",
              tratamiento:
                "Informar que la persona usuaria puede volver a iniciar el recorrido con una solicitud vigente.",
            },
            status: "warning",
          },
          {
            id: "err-invalid-grant",
            cells: {
              resultado: "invalid_grant",
              tratamiento: "Descartar el código usado o vencido y reiniciar la autorización.",
            },
            status: "warning",
          },
          {
            id: "err-invalid-request",
            cells: {
              resultado: "invalid_request o respuesta con correlación inválida",
              tratamiento:
                "Cancelar el intento y revisar parámetros y configuración, sin incluir datos personales en el ticket.",
            },
            status: "error",
          },
          {
            id: "err-server-error",
            cells: {
              resultado: "server_error o servicio no disponible",
              tratamiento:
                "Registrar ambiente, fecha y categoría y aplicar el procedimiento de escalamiento.",
            },
            status: "error",
          },
        ],
      },
    },
  },
];

export const AUTENTICACION_CV_CMS_GUIDE: GuiaVinculacion = normalizeGuia({
  id: AUTENTICACION_CV_METADATA.guideId,
  numeroIdentificador: AUTENTICACION_CV_METADATA.guideNumber,
  number: AUTENTICACION_CV_METADATA.guideNumber,
  titulo: AUTENTICACION_CV_METADATA.title,
  title: AUTENTICACION_CV_METADATA.title,
  slug: AUTENTICACION_CV_METADATA.slug,
  resumenEjecutivo: AUTENTICACION_CV_METADATA.subtitle,
  summary: AUTENTICACION_CV_METADATA.subtitle,
  estado: "Publicado",
  status: "Publicado",
  categoriaPrincipal: "Identidad y Acceso",
  category: "Identidad y Acceso",
  audiencias: ["Ingeniería", "Directivo", "UX / UI"],
  audiences: ["Ingeniería", "Directivo", "UX / UI"],
  accessibilityLevel: "WCAG 2.2 AA",
  badges: [
    "Keycloak",
    "OpenID Connect",
    "OID4VP",
    "Credenciales Verificables",
    "PKCE S256",
  ],
  repoUrl: "https://github.com/alcaldia-bogota/bogota-stack-identity-vc",
  relatedGuides: ["guia-autenticacion", "guia-sdk-interop"],
  author: "Alcaldía de Bogotá",
  createdAt: "2026-12-09T09:00:00.000Z",
  updatedAt: "2026-12-15T20:15:00.000Z",
  bloquesContenido: AUTENTICACION_CV_CONTENT_BLOCKS,
  blocks: AUTENTICACION_CV_CONTENT_BLOCKS,
});
