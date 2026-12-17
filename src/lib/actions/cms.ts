"use server";

/**
 * Server Actions CRUD para el Gestor de Contenidos (CMS) en Cloud Firestore
 * Colecciones: `guias`, `componentes_ui`, `apis_distritales`
 * Alcaldía de Bogotá — Bogotá Stack
 */

import {
  BB_CONSENT_CMS_APIS,
  BB_CONSENT_CMS_COMPONENT,
  BB_CONSENT_CMS_GUIDE,
} from "@/data/bb-consent-data";
import { AUTENTICACION_CV_CMS_GUIDE } from "@/data/autenticacion-cv-data";
import { INTEGRACION_DISTRITAL_CMS_GUIDE } from "@/data/integracion-distrital-data";
import { SDK_INTEROP_CMS_GUIDE } from "@/data/sdk-interop-data";
import {
  INITIAL_CMS_GUIDES,
  deleteCmsGuide,
  getAllCmsGuides,
  saveCmsGuide,
  toggleCmsGuideStatus,
} from "@/lib/db/guiasCmsStore";
import { firestoreAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import {
  type CmsActionResult,
  type ComponenteUI,
  type EspecificacionAPI,
  type EstadoGuia,
  type EstadoPublicacion,
  type FiltroApiCMS,
  type FiltroComponenteCMS,
  type FiltroGuiaCMS,
  type GuiaDistrital,
  type ResumenContadoresCMS,
  generarSlugLimpio,
  guiaDistritalToGuiaVinculacion,
  normalizarBloquesModulares,
  normalizarBloquesSeccionGuia,
  normalizarGuiaDistrital,
} from "@/types/cms";
import { revalidatePath } from "next/cache";

const COL_GUIAS = "guias";
const COL_COMPONENTES = "componentes_ui";
const COL_APIS = "apis_distritales";

const INITIAL_COMPONENTES_UI: ComponenteUI[] = [
  {
    id: "comp-button-bogota",
    slug: "button-bogota",
    nombre: "ButtonBogota",
    categoria: "Formularios",
    descripcion:
      "Botón institucional accesible (mínimo 44×44px) con soporte de variantes primaria (#CC0E35), borde fino y estado de carga para trámites de la ciudadanía.",
    estado: "Publicado",
    propsTabla: [
      {
        nombre: "variant",
        tipo: '"primary" | "outline" | "ghost"',
        requerido: false,
        descripcion: "Jerarquía visual del botón según los lineamientos del Kit UI Bogotá.",
      },
      {
        nombre: "size",
        tipo: '"sm" | "md" | "lg"',
        requerido: false,
        descripcion: "Escala del control conservando área táctil accesible.",
      },
      {
        nombre: "isLoading",
        tipo: "boolean",
        requerido: false,
        descripcion: "Deshabilita envíos duplicados y anuncia estado ocupado.",
      },
      {
        nombre: "children",
        tipo: "React.ReactNode",
        requerido: true,
        descripcion: "Etiqueta clara iniciada con verbo de acción directa.",
      },
    ],
    codigoTsx: `import React from "react";

export interface ButtonBogotaProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  isLoading?: boolean;
}

export function ButtonBogota({
  variant = "primary",
  isLoading = false,
  children,
  className = "",
  disabled,
  ...props
}: ButtonBogotaProps) {
  const styles =
    variant === "primary"
      ? "bg-[#CC0E35] text-white hover:bg-[#a80b2b]"
      : variant === "outline"
        ? "border border-[#E5E7EB] bg-white text-[#1E1E1E] hover:bg-[#F8F9FA]"
        : "bg-transparent text-[#1E1E1E] hover:bg-[#F8F9FA]";

  return (
    <button
      type={props.type ?? "button"}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={\`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[5px] px-5 py-2.5 font-heading text-sm font-semibold transition-colors disabled:opacity-60 \${styles} \${className}\`}
      {...props}
    >
      {children}
    </button>
  );
}`,
    codigoCssOpcional: `.btn-bogota:focus-visible {\n  outline: 2px solid #cc0e35;\n  outline-offset: 2px;\n}`,
    fechaActualizacion: "2026-11-20T14:00:00.000Z",
  },
  {
    id: "comp-input-bogota",
    slug: "input-bogota",
    nombre: "InputBogota",
    categoria: "Formularios",
    descripcion:
      "Campo de captura con etiqueta visible asociada, texto de orientación persistente y validación diferida tras interacción para servicios dirigidos a la ciudadanía.",
    estado: "Publicado",
    propsTabla: [
      {
        nombre: "id",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador único vinculado a <label htmlFor>.",
      },
      {
        nombre: "label",
        tipo: "string",
        requerido: true,
        descripcion: "Etiqueta descriptiva ubicada sobre el campo.",
      },
      {
        nombre: "hint",
        tipo: "string",
        requerido: false,
        descripcion: "Instrucción breve de formato vinculada por aria-describedby.",
      },
      {
        nombre: "errorMessage",
        tipo: "string",
        requerido: false,
        descripcion: "Mensaje accionable mostrado cuando existe error de validación.",
      },
    ],
    codigoTsx: `import React from "react";

export interface InputBogotaProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  errorMessage?: string;
}

export function InputBogota({ id, label, hint, errorMessage, required, ...props }: InputBogotaProps) {
  const hintId = hint ? \`\${id}-hint\` : undefined;
  const errorId = errorMessage ? \`\${id}-error\` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-sans text-sm font-semibold text-[#1E1E1E]">
        {label} {required && <span className="text-[#CC0E35]" aria-hidden="true">*</span>}
      </label>
      {hint && <span id={hintId} className="text-xs text-gray-600">{hint}</span>}
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={describedBy}
        className="min-h-[44px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#1E1E1E]"
        {...props}
      />
      {errorMessage && (
        <p id={errorId} className="text-xs font-medium text-[#CC0E35]">
          Error: {errorMessage}
        </p>
      )}
    </div>
  );
}`,
    fechaActualizacion: "2026-11-21T10:30:00.000Z",
  },
  {
    id: "comp-global-search-modal",
    slug: "global-search-modal",
    nombre: "GlobalSearchModal",
    categoria: "Navegación",
    descripcion:
      "Buscador modal nativo basado en <dialog> con apertura por atajo ⌘K, navegación por teclado y cierre ligero.",
    estado: "Publicado",
    propsTabla: [
      {
        nombre: "isOpen",
        tipo: "boolean",
        requerido: true,
        descripcion: "Controla la apertura imperativa mediante showModal().",
      },
      {
        nombre: "onClose",
        tipo: "() => void",
        requerido: true,
        descripcion: "Callback ejecutado al cerrar con Esc o selección.",
      },
    ],
    codigoTsx: `import React, { useEffect, useId, useRef } from "react";

export interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-[8px] border border-[#E5E7EB] bg-white p-0 text-[#1E1E1E]"
    >
      <h2 id={titleId} className="sr-only">Buscador de servicios para la ciudadanía</h2>
      <div className="border-b border-[#E5E7EB] px-4 py-3">
        <input
          type="search"
          placeholder="Buscar trámites, guías o APIs..."
          className="min-h-[40px] w-full bg-transparent text-sm text-[#1E1E1E] focus:outline-none"
        />
      </div>
    </dialog>
  );
}`,
    codigoCssOpcional: `dialog:modal {\n  overscroll-behavior: contain;\n}\ndialog::backdrop {\n  overflow: hidden;\n  overscroll-behavior: contain;\n}`,
    fechaActualizacion: "2026-11-25T16:15:00.000Z",
  },
  {
    id: "comp-tabla-editorial",
    slug: "tabla-editorial-distrital",
    nombre: "TablaEditorialDistrital",
    categoria: "Datos y Tablas",
    descripcion:
      "Tabla limpia de borde fino (1px solid #E5E7EB) con contenedor desplazable por teclado (tabIndex={0}) para especificaciones técnicas y trámites de la ciudadanía.",
    estado: "Publicado",
    propsTabla: [
      {
        nombre: "caption",
        tipo: "string",
        requerido: true,
        descripcion: "Etiqueta accesible de la región tabular.",
      },
      {
        nombre: "columns",
        tipo: "{ key: string; label: string }[]",
        requerido: true,
        descripcion: "Definición de encabezados de columna.",
      },
      {
        nombre: "rows",
        tipo: "Record<string, React.ReactNode>[]",
        requerido: true,
        descripcion: "Filas de datos alineadas con las claves de columna.",
      },
    ],
    codigoTsx: `import React from "react";

export interface TablaEditorialProps {
  caption: string;
  columns: { key: string; label: string }[];
  rows: Record<string, React.ReactNode>[];
}

export function TablaEditorialDistrital({ caption, columns, rows }: TablaEditorialProps) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={caption}
      className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white"
    >
      <table className="w-full border-collapse text-left text-sm text-[#1E1E1E]">
        <thead>
          <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold">
            {columns.map((col) => (
              <th key={col.key} scope="col" className="px-4 py-3">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E7EB]">
          {rows.map((row, idx) => (
            <tr key={idx} className="align-top hover:bg-[#F8F9FA]">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-gray-600">
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`,
    fechaActualizacion: "2026-11-24T09:00:00.000Z",
  },
  {
    id: "comp-banner-estado-tramite",
    slug: "banner-estado-tramite",
    nombre: "BannerEstadoTramite",
    categoria: "Retroalimentación",
    descripcion:
      "Aviso sobrio de confirmación o subsanación con indicador textual explícito para informar avances del trámite al ciudadano.",
    estado: "Borrador",
    propsTabla: [
      {
        nombre: "titulo",
        tipo: "string",
        requerido: true,
        descripcion: "Encabezado conciso del aviso.",
      },
      {
        nombre: "mensaje",
        tipo: "string",
        requerido: true,
        descripcion: "Explicación en lenguaje claro con acción sugerida.",
      },
    ],
    codigoTsx: `<aside role="status" className="border-l-2 border-[#CC0E35] bg-[#F8F9FA] py-3.5 pr-4 pl-5 text-sm text-[#1E1E1E]">
  <strong className="font-heading block font-semibold">Radicación recibida</strong>
  <p className="mt-1 text-gray-600">Conserva el número de seguimiento enviado a tu correo electrónico.</p>
</aside>`,
    fechaActualizacion: "2026-11-26T08:45:00.000Z",
  },
  BB_CONSENT_CMS_COMPONENT,
];

const INITIAL_APIS_DISTRITALES: EspecificacionAPI[] = [
  {
    id: "api-pagos-iniciar",
    slug: "bb-payment",
    nombreServicio: "Pasarela de Pagos Distrital (bb-payment)",
    metodo: "POST",
    endpoint: "/api/v1/pagos/iniciar",
    categoria: "Pagos",
    descripcion:
      "Crea una orden de recaudo idempotente con liquidación referenciada PSE o medios electrónicos y conciliación automática en servicios de la Alcaldía de Bogotá dirigidos a la ciudadanía.",
    estado: "Publicado",
    parametros: [
      {
        nombre: "Authorization",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion: "Token OAuth 2.0 Bearer emitido bajo canal seguro mTLS 1.3.",
      },
      {
        nombre: "Idempotency-Key",
        ubicacion: "header",
        tipo: "string (UUID v4)",
        requerido: true,
        descripcion: "Clave única por intención de pago para evitar cobros duplicados.",
      },
      {
        nombre: "referenciaTramite",
        ubicacion: "body",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador único del expediente o liquidación en la entidad.",
      },
      {
        nombre: "valorCop",
        ubicacion: "body",
        tipo: "number",
        requerido: true,
        descripcion: "Valor total en pesos colombianos (COP) mayor a cero.",
      },
      {
        nombre: "concepto",
        ubicacion: "body",
        tipo: "string",
        requerido: false,
        descripcion: "Descripción en lenguaje claro visible para el ciudadano en el resumen.",
      },
      {
        nombre: "urlRetorno",
        ubicacion: "body",
        tipo: "string (URL)",
        requerido: true,
        descripcion: "Ruta HTTPS institucional para retornar al ciudadano tras el pago.",
      },
    ],
    requestEjemploJson: JSON.stringify(
      {
        referenciaTramite: "TRAM-2026-009841",
        valorCop: 38500,
        concepto: "Certificado Técnico Distrital",
        documentoSolicitante: "1020884219",
        urlRetorno: "https://api.alcaldiabogota.gov.co/v1/tramites/confirmacion",
      },
      null,
      2,
    ),
    responseEjemploJson: JSON.stringify(
      {
        transaccionId: "BPAY-2026-774120",
        estado: "PENDIENTE",
        urlCheckout: "https://api.alcaldiabogota.gov.co/v1/pagos/checkout/BPAY-2026-774120",
        expiraEn: "2026-11-27T03:00:00.000Z",
      },
      null,
      2,
    ),
    ejemploCurl: `curl -X POST "https://api.alcaldiabogota.gov.co/api/v1/pagos/iniciar" \\
  -H "Authorization: Bearer <TOKEN_MTLS_ALCALDIA>" \\
  -H "Idempotency-Key: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d" \\
  -H "Content-Type: application/json" \\
  -d '{
    "referenciaTramite": "TRAM-2026-009841",
    "valorCop": 38500,
    "concepto": "Certificado Técnico Distrital",
    "documentoSolicitante": "1020884219",
    "urlRetorno": "https://api.alcaldiabogota.gov.co/v1/tramites/confirmacion"
  }'`,
    fechaActualizacion: "2026-11-25T15:20:00.000Z",
  },
  {
    id: "api-pagos-estado",
    slug: "pagos-consultar-estado",
    nombreServicio: "Consulta de Estado de Recaudo",
    metodo: "GET",
    endpoint: "/api/v1/pagos/{transaccionId}",
    categoria: "Pagos",
    descripcion:
      "Obtiene el estado consolidado de conciliación bancaria, sello de tiempo y comprobante verificable de una transacción iniciada por el ciudadano.",
    estado: "Publicado",
    parametros: [
      {
        nombre: "Authorization",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion: "Token Bearer de servicio de la entidad consultante.",
      },
      {
        nombre: "transaccionId",
        ubicacion: "path",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador único devuelto al crear la orden (ej. BPAY-2026-774120).",
      },
    ],
    requestEjemploJson: JSON.stringify(
      {
        nota: "Petición GET sin cuerpo JSON; enviar parámetro transaccionId en la ruta.",
      },
      null,
      2,
    ),
    responseEjemploJson: JSON.stringify(
      {
        transaccionId: "BPAY-2026-774120",
        referenciaTramite: "TRAM-2026-009841",
        estado: "APROBADO",
        valorCop: 38500,
        cusPse: "994810234",
        conciliadoEn: "2026-11-26T21:14:08.000Z",
        comprobanteUrl: "https://api.alcaldiabogota.gov.co/v1/pagos/comprobantes/BPAY-2026-774120",
      },
      null,
      2,
    ),
    ejemploCurl: `curl -X GET "https://api.alcaldiabogota.gov.co/api/v1/pagos/BPAY-2026-774120" \\
  -H "Authorization: Bearer <TOKEN_MTLS_ALCALDIA>" \\
  -H "Accept: application/json"`,
    fechaActualizacion: "2026-11-24T18:00:00.000Z",
  },
  {
    id: "api-auth-token-oidc",
    slug: "autenticacion-federada-oidc",
    nombreServicio: "Autenticación Única Distrital (OIDC + PKCE)",
    metodo: "POST",
    endpoint: "/api/v1/auth/token",
    categoria: "Autenticación",
    descripcion:
      "Intercambia el código de autorización OpenID Connect con verificador PKCE S256 por tokens firmados de sesión e identidad seudonimizada para la ciudadanía.",
    estado: "Publicado",
    parametros: [
      {
        nombre: "grant_type",
        ubicacion: "body",
        tipo: "string",
        requerido: true,
        descripcion: 'Valor fijo "authorization_code" conforme a OAuth 2.1.',
      },
      {
        nombre: "client_id",
        ubicacion: "body",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador registrado del cliente de la Alcaldía de Bogotá.",
      },
      {
        nombre: "code",
        ubicacion: "body",
        tipo: "string",
        requerido: true,
        descripcion: "Código efímero de un solo uso recibido en el callback HTTPS.",
      },
      {
        nombre: "code_verifier",
        ubicacion: "body",
        tipo: "string",
        requerido: true,
        descripcion: "Secreto criptográfico PKCE S256 generado al iniciar el flujo.",
      },
    ],
    requestEjemploJson: JSON.stringify(
      {
        grant_type: "authorization_code",
        client_id: "alcaldia-bogota-tramites-web",
        code: "auth_code_991823",
        code_verifier: "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk",
        redirect_uri: "https://api.alcaldiabogota.gov.co/v1/auth/callback",
      },
      null,
      2,
    ),
    responseEjemploJson: JSON.stringify(
      {
        access_token: "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9...",
        token_type: "Bearer",
        expires_in: 900,
        scope: "openid profile citizenship_verified",
        identity_hash: "sha256:4f91bc092a8e71d3...",
      },
      null,
      2,
    ),
    ejemploCurl: `curl -X POST "https://api.alcaldiabogota.gov.co/api/v1/auth/token" \\
  -H "Content-Type: application/json" \\
  -d '{
    "grant_type": "authorization_code",
    "client_id": "alcaldia-bogota-tramites-web",
    "code": "auth_code_991823",
    "code_verifier": "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk",
    "redirect_uri": "https://api.alcaldiabogota.gov.co/v1/auth/callback"
  }'`,
    fechaActualizacion: "2026-11-23T11:10:00.000Z",
  },
  {
    id: "api-notificaciones-enviar",
    slug: "notificaciones-multicanal",
    nombreServicio: "Despacho de Notificaciones Certificadas",
    metodo: "POST",
    endpoint: "/api/v1/notificaciones/enviar",
    categoria: "Notificaciones",
    descripcion:
      "Envía avisos transaccionales en lenguaje claro por correo electrónico certificado, SMS y carpeta digital del ciudadano con acuse criptográfico de entrega.",
    estado: "Publicado",
    parametros: [
      {
        nombre: "Authorization",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion: "Token Bearer de integración de la Alcaldía de Bogotá.",
      },
      {
        nombre: "canal",
        ubicacion: "body",
        tipo: '"EMAIL" | "SMS" | "CARPETA_DIGITAL"',
        requerido: true,
        descripcion: "Canal oficial autorizado previamente por el ciudadano.",
      },
      {
        nombre: "destinatario",
        ubicacion: "body",
        tipo: "string",
        requerido: true,
        descripcion: "Correo electrónico, número móvil E.164 o identificador seudonimizado.",
      },
      {
        nombre: "plantillaId",
        ubicacion: "body",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador de plantilla homologada en lenguaje claro.",
      },
    ],
    requestEjemploJson: JSON.stringify(
      {
        canal: "EMAIL",
        destinatario: "ciudadano@ejemplo.gov.co",
        plantillaId: "RADICADO_EXITOSO_V2",
        variables: {
          radicado: "BOG-2026-551920",
          urlSeguimiento: "https://api.alcaldiabogota.gov.co/v1/seguimiento/BOG-2026-551920",
        },
      },
      null,
      2,
    ),
    responseEjemploJson: JSON.stringify(
      {
        mensajeId: "MSG-2026-88310",
        estado: "ENCOLADO",
        estampaTiempo: "2026-11-26T22:00:00.000Z",
      },
      null,
      2,
    ),
    ejemploCurl: `curl -X POST "https://api.alcaldiabogota.gov.co/api/v1/notificaciones/enviar" \\
  -H "Authorization: Bearer <TOKEN_MTLS_ALCALDIA>" \\
  -H "Content-Type: application/json" \\
  -d '{
    "canal": "EMAIL",
    "destinatario": "ciudadano@ejemplo.gov.co",
    "plantillaId": "RADICADO_EXITOSO_V2",
    "variables": { "radicado": "BOG-2026-551920" }
  }'`,
    fechaActualizacion: "2026-11-22T17:40:00.000Z",
  },
  {
    id: "api-predial-consulta-chip",
    slug: "interoperabilidad-consulta-chip",
    nombreServicio: "Consulta Predial Once-Only por CHIP",
    metodo: "GET",
    endpoint: "/api/v1/catastro/predios/{chip}",
    categoria: "Interoperabilidad",
    descripcion:
      "Recupera nomenclatura oficial y estado predial por interoperabilidad para prellenar formularios sin solicitar certificados físicos al ciudadano.",
    estado: "Publicado",
    parametros: [
      {
        nombre: "Authorization",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion: "Token mTLS de interoperabilidad de la Alcaldía de Bogotá.",
      },
      {
        nombre: "chip",
        ubicacion: "path",
        tipo: "string",
        requerido: true,
        descripcion: "Código Homologado de Identificación Predial (ej. AAA0123BDCF).",
      },
    ],
    requestEjemploJson: JSON.stringify(
      {
        nota: "Consulta GET sin cuerpo; enviar identificador CHIP en la ruta del endpoint.",
      },
      null,
      2,
    ),
    responseEjemploJson: JSON.stringify(
      {
        chip: "AAA0123BDCF",
        direccionOficial: "CL 26 # 57 - 41",
        localidad: "Teusaquillo",
        estadoPredio: "ACTIVO",
        fuenteAutoritativa: "https://api.alcaldiabogota.gov.co/api/v1/catastro",
      },
      null,
      2,
    ),
    ejemploCurl: `curl -X GET "https://api.alcaldiabogota.gov.co/api/v1/catastro/predios/AAA0123BDCF" \\
  -H "Authorization: Bearer <TOKEN_MTLS_ALCALDIA>" \\
  -H "Accept: application/json"`,
    fechaActualizacion: "2026-11-26T12:00:00.000Z",
  },
  {
    id: "api-consentimiento-revocar",
    slug: "consentimiento-revocar-autorizacion",
    nombreServicio: "Revocatoria Auditable de Consentimiento ARCO",
    metodo: "DELETE",
    endpoint: "/api/v1/consentimientos/{autorizacionId}",
    categoria: "Interoperabilidad",
    descripcion:
      "Registra la revocatoria inmediata de una autorización de tratamiento de datos personales solicitada por el ciudadano bajo la Ley 1581 de 2012.",
    estado: "Borrador",
    parametros: [
      {
        nombre: "Authorization",
        ubicacion: "header",
        tipo: "string",
        requerido: true,
        descripcion: "Token Bearer con alcance de protección de datos.",
      },
      {
        nombre: "autorizacionId",
        ubicacion: "path",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador auditable del consentimiento registrado.",
      },
    ],
    requestEjemploJson: "{}",
    responseEjemploJson: JSON.stringify(
      {
        autorizacionId: "CONS-2026-44109",
        estado: "REVOCADO",
        procesadoEn: "2026-11-26T22:30:00.000Z",
      },
      null,
      2,
    ),
    ejemploCurl: `curl -X DELETE "https://api.alcaldiabogota.gov.co/api/v1/consentimientos/CONS-2026-44109" \\
  -H "Authorization: Bearer <TOKEN_MTLS_ALCALDIA>"`,
    fechaActualizacion: "2026-11-26T14:00:00.000Z",
  },
  ...BB_CONSENT_CMS_APIS,
];

interface BogotaCmsMemoryState {
  guias: GuiaDistrital[];
  componentes: ComponenteUI[];
  apis: EspecificacionAPI[];
  firestoreUnavailableLogged?: boolean;
  firestoreSeeded?: {
    guias?: boolean;
    componentes?: boolean;
    apis?: boolean;
  };
}

const globalForBogotaCms = globalThis as unknown as {
  __bogotaCmsState?: BogotaCmsMemoryState;
};

function getMemoryState(): BogotaCmsMemoryState {
  if (!globalForBogotaCms.__bogotaCmsState) {
    globalForBogotaCms.__bogotaCmsState = {
      guias: INITIAL_CMS_GUIDES.map((g) => normalizarGuiaDistrital(g)),
      componentes: [...INITIAL_COMPONENTES_UI],
      apis: [...INITIAL_APIS_DISTRITALES],
      firestoreSeeded: {},
    };
  }
  return globalForBogotaCms.__bogotaCmsState;
}

function logFallbackOnce(motivo: string) {
  const state = getMemoryState();
  if (!state.firestoreUnavailableLogged) {
    console.warn(
      `[CMS Alcaldía de Bogotá] Firestore no disponible (${motivo}). Operando con respaldo controlado en memoria local.`,
    );
    state.firestoreUnavailableLogged = true;
  }
}

function cleanUndefinedDeep<T>(input: T): T {
  if (Array.isArray(input)) {
    return input.map((item) => cleanUndefinedDeep(item)) as unknown as T;
  }
  if (input !== null && typeof input === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = cleanUndefinedDeep(v);
      }
    }
    return out as T;
  }
  return input;
}

function revalidarRutasCms(extraPaths: string[] = []) {
  const basePaths = [
    "/admin/dashboard",
    "/admin/guias",
    "/guias-de-vinculacion",
    "/guias-de-vinculacion/integracion-distrital",
    "/kit-ui",
    "/soluciones-compartidas",
    "/soluciones-compartidas/apis",
    "/soluciones-compartidas/bb-consent",
    "/soluciones-compartidas/sdk-interop",
    "/soluciones-compartidas/autenticacion-cv",
  ];
  for (const p of [...basePaths, ...extraPaths]) {
    try {
      revalidatePath(p);
    } catch {
      // Ignorar fuera de contexto de request de Next.js
    }
  }
  try {
    revalidatePath("/guias-de-vinculacion/[slug]", "page");
    revalidatePath("/soluciones-compartidas/[slug]", "page");
  } catch {
    // Ignorar fuera de contexto de request
  }
}

function compararCodigoGuia(a: GuiaDistrital, b: GuiaDistrital): number {
  const partesA = a.codigo.split(".").map((n) => Number.parseInt(n, 10) || 0);
  const partesB = b.codigo.split(".").map((n) => Number.parseInt(n, 10) || 0);
  const maxLen = Math.max(partesA.length, partesB.length);
  for (let i = 0; i < maxLen; i++) {
    const diff = (partesA[i] ?? 0) - (partesB[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return a.titulo.localeCompare(b.titulo, "es");
}

async function ensureSeededCollection<T extends { id: string }>(
  collectionName: string,
  seedKey: "guias" | "componentes" | "apis",
  seeds: T[],
): Promise<boolean> {
  if (!isFirebaseAdminConfigured || !firestoreAdminDb) {
    logFallbackOnce("variables de entorno FIREBASE_* ausentes");
    return false;
  }

  const state = getMemoryState();
  if (state.firestoreSeeded?.[seedKey]) {
    return true;
  }

  try {
    const snapshot = await firestoreAdminDb.collection(collectionName).limit(1).get();
    if (snapshot.empty && seeds.length > 0) {
      const batch = firestoreAdminDb.batch();
      for (const item of seeds) {
        const ref = firestoreAdminDb.collection(collectionName).doc(item.id);
        batch.set(ref, cleanUndefinedDeep(item) as Record<string, unknown>);
      }
      await batch.commit();
    }
    state.firestoreSeeded = { ...state.firestoreSeeded, [seedKey]: true };
    return true;
  } catch (err) {
    const msg = err instanceof Error ? err.message.split("\n")[0] : "error de conexión";
    logFallbackOnce(msg);
    return false;
  }
}

/* ========================================================================== */
/* 1. COLECCIÓN `guias` (`GuiaDistrital`)                                     */
/* ========================================================================== */

export async function listarGuias(filtro?: FiltroGuiaCMS): Promise<GuiaDistrital[]> {
  const state = getMemoryState();
  let lista: GuiaDistrital[] = [];

  const disponible = await ensureSeededCollection(COL_GUIAS, "guias", state.guias);
  if (disponible && firestoreAdminDb) {
    try {
      const snap = await firestoreAdminDb.collection(COL_GUIAS).get();
      lista = snap.docs.map((doc) => normalizarGuiaDistrital({ id: doc.id, ...doc.data() }));
      // Garantizar versión vigente de integracion-distrital si Firestore tenía la semilla anterior
      const intIdx = lista.findIndex(
        (g) =>
          g.id === INTEGRACION_DISTRITAL_CMS_GUIDE.id ||
          g.slug === INTEGRACION_DISTRITAL_CMS_GUIDE.slug,
      );
      const intSeedTime = Date.parse(INTEGRACION_DISTRITAL_CMS_GUIDE.updatedAt || "");
      const intCurrentTime = intIdx >= 0 ? Date.parse(lista[intIdx].fechaActualizacion || "") : 0;
      if (intIdx < 0 || !Number.isFinite(intCurrentTime) || intCurrentTime < intSeedTime) {
        const integracionDoc = normalizarGuiaDistrital(INTEGRACION_DISTRITAL_CMS_GUIDE);
        try {
          await firestoreAdminDb
            .collection(COL_GUIAS)
            .doc(integracionDoc.id)
            .set(cleanUndefinedDeep(integracionDoc) as unknown as Record<string, unknown>);
        } catch {
          // Continuar con instancia en memoria si Firestore es solo lectura
        }
        if (intIdx >= 0) {
          lista[intIdx] = integracionDoc;
        } else {
          lista.push(integracionDoc);
        }
      }
      // Garantizar disponibilidad de bb-consent aunque Firestore ya tuviera semillas previas
      const hasBbConsent = lista.some(
        (g) => g.id === BB_CONSENT_CMS_GUIDE.id || g.slug === BB_CONSENT_CMS_GUIDE.slug,
      );
      if (!hasBbConsent) {
        const bbConsentDoc = normalizarGuiaDistrital(BB_CONSENT_CMS_GUIDE);
        try {
          await firestoreAdminDb
            .collection(COL_GUIAS)
            .doc(bbConsentDoc.id)
            .set(cleanUndefinedDeep(bbConsentDoc) as unknown as Record<string, unknown>);
        } catch {
          // Continuar con instancia en memoria si Firestore es solo lectura
        }
        lista.push(bbConsentDoc);
      }
      // Garantizar disponibilidad de sdk-interop aunque Firestore ya tuviera semillas previas
      const hasSdkInterop = lista.some(
        (g) => g.id === SDK_INTEROP_CMS_GUIDE.id || g.slug === SDK_INTEROP_CMS_GUIDE.slug,
      );
      if (!hasSdkInterop) {
        const sdkInteropDoc = normalizarGuiaDistrital(SDK_INTEROP_CMS_GUIDE);
        try {
          await firestoreAdminDb
            .collection(COL_GUIAS)
            .doc(sdkInteropDoc.id)
            .set(cleanUndefinedDeep(sdkInteropDoc) as unknown as Record<string, unknown>);
        } catch {
          // Continuar con instancia en memoria si Firestore es solo lectura
        }
        lista.push(sdkInteropDoc);
      }
      // Garantizar disponibilidad de autenticacion-cv aunque Firestore ya tuviera semillas previas
      const hasAuthCv = lista.some(
        (g) => g.id === AUTENTICACION_CV_CMS_GUIDE.id || g.slug === AUTENTICACION_CV_CMS_GUIDE.slug,
      );
      if (!hasAuthCv) {
        const authCvDoc = normalizarGuiaDistrital(AUTENTICACION_CV_CMS_GUIDE);
        try {
          await firestoreAdminDb
            .collection(COL_GUIAS)
            .doc(authCvDoc.id)
            .set(cleanUndefinedDeep(authCvDoc) as unknown as Record<string, unknown>);
        } catch {
          // Continuar con instancia en memoria si Firestore es solo lectura
        }
        lista.push(authCvDoc);
      }
      state.guias = [...lista];
    } catch (err) {
      const msg = err instanceof Error ? err.message.split("\n")[0] : "lectura fallida";
      logFallbackOnce(msg);
      lista = getAllCmsGuides().map((g) => normalizarGuiaDistrital(g));
    }
  } else {
    // Sincronizar con guiasCmsStore para coherencia inmediata en local
    const storeGuides = getAllCmsGuides();
    lista =
      state.guias.length >= storeGuides.length
        ? [...state.guias]
        : storeGuides.map((g) => normalizarGuiaDistrital(g));
  }

  lista.sort(compararCodigoGuia);

  if (!filtro) return lista;

  return lista.filter((g) => {
    if (filtro.estado && filtro.estado !== "Todos" && g.estado !== filtro.estado) {
      return false;
    }
    if (filtro.categoria && filtro.categoria !== "Todas" && g.categoria !== filtro.categoria) {
      return false;
    }
    if (filtro.audiencia && filtro.audiencia !== "Todas" && g.audiencia !== filtro.audiencia) {
      return false;
    }
    if (filtro.busqueda?.trim()) {
      const q = filtro.busqueda.toLowerCase().trim();
      const coincide =
        g.titulo.toLowerCase().includes(q) ||
        g.codigo.toLowerCase().includes(q) ||
        g.slug.toLowerCase().includes(q) ||
        g.resumen.toLowerCase().includes(q) ||
        g.categoria.toLowerCase().includes(q);
      if (!coincide) return false;
    }
    return true;
  });
}

export async function obtenerGuiaPorId(idOrSlug: string): Promise<GuiaDistrital | null> {
  const clave = idOrSlug.trim().toLowerCase();
  if (!clave || clave === "nueva") return null;

  const lista = await listarGuias();
  return (
    lista.find(
      (g) =>
        g.id.toLowerCase() === clave ||
        g.slug.toLowerCase() === clave ||
        `guia-${g.slug.toLowerCase()}` === clave,
    ) ?? null
  );
}

export async function guardarGuia(
  input: Partial<GuiaDistrital>,
): Promise<CmsActionResult<GuiaDistrital>> {
  try {
    const titulo = (input.titulo || "").trim();
    if (!titulo) {
      return { success: false, message: "El título de la guía es obligatorio." };
    }

    const ahora = new Date().toISOString();
    const slug = generarSlugLimpio(input.slug || titulo, "guia-distrital");
    const id = input.id?.trim() ? input.id.trim() : `guia-${slug}`;
    const bloquesModulares =
      Array.isArray(input.bloquesModulares) && input.bloquesModulares.length > 0
        ? normalizarBloquesModulares(input.bloquesModulares)
        : undefined;
    const secciones = bloquesModulares
      ? normalizarBloquesSeccionGuia(bloquesModulares)
      : normalizarBloquesSeccionGuia(input.bloquesContenido || []);

    const guiaNormalizada = normalizarGuiaDistrital({
      ...input,
      id,
      slug,
      titulo,
      codigo: (input.codigo || "1.1").trim(),
      resumen: (input.resumen || "").trim(),
      bloquesContenido: secciones,
      bloquesModulares,
      seccionesCms: secciones,
      fechaActualizacion: ahora,
      autor: "Alcaldía de Bogotá",
    });

    if (isFirebaseAdminConfigured && firestoreAdminDb) {
      try {
        await firestoreAdminDb
          .collection(COL_GUIAS)
          .doc(id)
          .set(cleanUndefinedDeep(guiaNormalizada) as unknown as Record<string, unknown>, {
            merge: true,
          });
      } catch (err) {
        const msg = err instanceof Error ? err.message.split("\n")[0] : "escritura local";
        logFallbackOnce(msg);
      }
    } else {
      logFallbackOnce("variables de entorno FIREBASE_* ausentes");
    }

    // Actualizar memoria del CMS y store compartido con vistas públicas
    const state = getMemoryState();
    const idx = state.guias.findIndex((g) => g.id === id || g.slug === slug);
    if (idx >= 0) {
      state.guias[idx] = guiaNormalizada;
    } else {
      state.guias.push(guiaNormalizada);
    }
    saveCmsGuide(guiaDistritalToGuiaVinculacion(guiaNormalizada));

    revalidarRutasCms([`/guias-de-vinculacion/${slug}`, `/admin/guias/${id}`]);

    return {
      success: true,
      message: `Guía "${guiaNormalizada.titulo}" guardada (${guiaNormalizada.estado}).`,
      data: guiaNormalizada,
    };
  } catch (error) {
    console.error("[CMS Alcaldía de Bogotá] Error en guardarGuia:", error);
    return {
      success: false,
      message: "No fue posible guardar la guía. Verifica los campos e intenta nuevamente.",
    };
  }
}

export async function cambiarEstadoGuia(
  id: string,
  nuevoEstado: EstadoGuia,
): Promise<CmsActionResult<GuiaDistrital>> {
  try {
    const actual = await obtenerGuiaPorId(id);
    if (!actual) {
      return { success: false, message: "No se encontró la guía solicitada." };
    }

    const ahora = new Date().toISOString();
    const actualizada: GuiaDistrital = {
      ...actual,
      estado: nuevoEstado,
      fechaActualizacion: ahora,
    };

    if (isFirebaseAdminConfigured && firestoreAdminDb) {
      try {
        await firestoreAdminDb.collection(COL_GUIAS).doc(actual.id).set(
          {
            estado: nuevoEstado,
            status: nuevoEstado === "En Revisión" ? "Revisión" : nuevoEstado,
            fechaActualizacion: ahora,
            ultimaModificacion: ahora,
          },
          { merge: true },
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message.split("\n")[0] : "cambio de estado local";
        logFallbackOnce(msg);
      }
    }

    const state = getMemoryState();
    state.guias = state.guias.map((g) => (g.id === actual.id ? actualizada : g));
    toggleCmsGuideStatus(
      actual.id,
      nuevoEstado === "En Revisión" ? "Revisión" : nuevoEstado,
    );

    revalidarRutasCms([`/guias-de-vinculacion/${actual.slug}`, `/admin/guias/${actual.id}`]);

    return {
      success: true,
      message: `Estado de "${actual.titulo}" actualizado a "${nuevoEstado}".`,
      data: actualizada,
    };
  } catch (error) {
    console.error("[CMS Alcaldía de Bogotá] Error en cambiarEstadoGuia:", error);
    return { success: false, message: "No fue posible cambiar el estado de la guía." };
  }
}

export async function eliminarGuia(id: string): Promise<CmsActionResult<null>> {
  try {
    const actual = await obtenerGuiaPorId(id);
    const targetId = actual?.id || id.trim();

    if (isFirebaseAdminConfigured && firestoreAdminDb) {
      try {
        await firestoreAdminDb.collection(COL_GUIAS).doc(targetId).delete();
      } catch (err) {
        const msg = err instanceof Error ? err.message.split("\n")[0] : "eliminación local";
        logFallbackOnce(msg);
      }
    }

    const state = getMemoryState();
    state.guias = state.guias.filter((g) => g.id !== targetId && g.slug !== id);
    deleteCmsGuide(targetId);

    revalidarRutasCms(actual?.slug ? [`/guias-de-vinculacion/${actual.slug}`] : []);

    return {
      success: true,
      message: "Guía eliminada correctamente del gestor de contenidos.",
      data: null,
    };
  } catch (error) {
    console.error("[CMS Alcaldía de Bogotá] Error en eliminarGuia:", error);
    return { success: false, message: "No fue posible eliminar la guía." };
  }
}

/* ========================================================================== */
/* 2. COLECCIÓN `componentes_ui` (`ComponenteUI`)                             */
/* ========================================================================== */

function normalizarComponenteUI(raw: Partial<ComponenteUI> | Record<string, unknown>): ComponenteUI {
  const r = (raw || {}) as Record<string, unknown>;
  const nombre = String(r.nombre || "ComponenteDistrital").trim();
  const slug = generarSlugLimpio(String(r.slug || nombre), "componente-ui");
  const id = String(r.id || `comp-${slug}`);
  const estado: EstadoPublicacion = r.estado === "Publicado" ? "Publicado" : "Borrador";
  const categoria = (r.categoria as ComponenteUI["categoria"]) || "Formularios";
  const propsTabla = Array.isArray(r.propsTabla)
    ? r.propsTabla.map((p: Record<string, unknown>) => ({
        nombre: String(p.nombre || "").trim(),
        tipo: String(p.tipo || "string").trim(),
        requerido: Boolean(p.requerido),
        descripcion: String(p.descripcion || "").trim(),
      }))
    : [];

  return {
    id,
    slug,
    nombre,
    categoria,
    descripcion: String(r.descripcion || "").trim(),
    estado,
    propsTabla,
    codigoTsx: String(r.codigoTsx || ""),
    codigoCssOpcional: r.codigoCssOpcional ? String(r.codigoCssOpcional) : undefined,
    fechaActualizacion: String(r.fechaActualizacion || new Date().toISOString()),
  };
}

export async function listarComponentes(filtro?: FiltroComponenteCMS): Promise<ComponenteUI[]> {
  const state = getMemoryState();
  let lista: ComponenteUI[] = [];

  const disponible = await ensureSeededCollection(
    COL_COMPONENTES,
    "componentes",
    state.componentes,
  );

  if (disponible && firestoreAdminDb) {
    try {
      const snap = await firestoreAdminDb.collection(COL_COMPONENTES).get();
      lista = snap.docs.map((doc) => normalizarComponenteUI({ id: doc.id, ...doc.data() }));
      state.componentes = [...lista];
    } catch (err) {
      const msg = err instanceof Error ? err.message.split("\n")[0] : "lectura local";
      logFallbackOnce(msg);
      lista = [...state.componentes];
    }
  } else {
    lista = [...state.componentes];
  }

  lista.sort(
    (a, b) => new Date(b.fechaActualizacion).getTime() - new Date(a.fechaActualizacion).getTime(),
  );

  if (!filtro) return lista;

  return lista.filter((c) => {
    if (filtro.estado && filtro.estado !== "Todos" && c.estado !== filtro.estado) {
      return false;
    }
    if (filtro.categoria && filtro.categoria !== "Todas" && c.categoria !== filtro.categoria) {
      return false;
    }
    if (filtro.busqueda?.trim()) {
      const q = filtro.busqueda.toLowerCase().trim();
      const coincide =
        c.nombre.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.descripcion.toLowerCase().includes(q) ||
        c.categoria.toLowerCase().includes(q);
      if (!coincide) return false;
    }
    return true;
  });
}

export async function obtenerComponentePorId(idOrSlug: string): Promise<ComponenteUI | null> {
  const clave = idOrSlug.trim().toLowerCase();
  const lista = await listarComponentes();
  return (
    lista.find((c) => c.id.toLowerCase() === clave || c.slug.toLowerCase() === clave) ?? null
  );
}

export async function guardarComponente(
  input: Partial<ComponenteUI>,
): Promise<CmsActionResult<ComponenteUI>> {
  try {
    const nombre = (input.nombre || "").trim();
    if (!nombre) {
      return { success: false, message: "El nombre del componente UI es obligatorio." };
    }
    if (!(input.codigoTsx || "").trim()) {
      return { success: false, message: "El código TSX del componente es obligatorio." };
    }

    const ahora = new Date().toISOString();
    const slug = generarSlugLimpio(input.slug || nombre, "componente-ui");
    const id = input.id?.trim() ? input.id.trim() : `comp-${slug}`;

    const componente = normalizarComponenteUI({
      ...input,
      id,
      slug,
      nombre,
      fechaActualizacion: ahora,
    });

    if (isFirebaseAdminConfigured && firestoreAdminDb) {
      try {
        await firestoreAdminDb
          .collection(COL_COMPONENTES)
          .doc(id)
          .set(cleanUndefinedDeep(componente) as unknown as Record<string, unknown>, {
            merge: true,
          });
      } catch (err) {
        const msg = err instanceof Error ? err.message.split("\n")[0] : "escritura local";
        logFallbackOnce(msg);
      }
    } else {
      logFallbackOnce("variables de entorno FIREBASE_* ausentes");
    }

    const state = getMemoryState();
    const idx = state.componentes.findIndex((c) => c.id === id);
    if (idx >= 0) {
      state.componentes[idx] = componente;
    } else {
      state.componentes.unshift(componente);
    }

    revalidarRutasCms();

    return {
      success: true,
      message: `Componente "${componente.nombre}" guardado (${componente.estado}).`,
      data: componente,
    };
  } catch (error) {
    console.error("[CMS Alcaldía de Bogotá] Error en guardarComponente:", error);
    return { success: false, message: "Error al guardar el componente UI." };
  }
}

export async function cambiarEstadoComponente(
  id: string,
  nuevoEstado: EstadoPublicacion,
): Promise<CmsActionResult<ComponenteUI>> {
  try {
    const actual = await obtenerComponentePorId(id);
    if (!actual) {
      return { success: false, message: "No se encontró el componente UI." };
    }

    const ahora = new Date().toISOString();
    const actualizado: ComponenteUI = {
      ...actual,
      estado: nuevoEstado,
      fechaActualizacion: ahora,
    };

    if (isFirebaseAdminConfigured && firestoreAdminDb) {
      try {
        await firestoreAdminDb
          .collection(COL_COMPONENTES)
          .doc(actual.id)
          .set({ estado: nuevoEstado, fechaActualizacion: ahora }, { merge: true });
      } catch (err) {
        const msg = err instanceof Error ? err.message.split("\n")[0] : "estado local";
        logFallbackOnce(msg);
      }
    }

    const state = getMemoryState();
    state.componentes = state.componentes.map((c) => (c.id === actual.id ? actualizado : c));

    revalidarRutasCms();

    return {
      success: true,
      message: `Componente "${actual.nombre}" actualizado a "${nuevoEstado}".`,
      data: actualizado,
    };
  } catch (error) {
    console.error("[CMS Alcaldía de Bogotá] Error en cambiarEstadoComponente:", error);
    return { success: false, message: "No fue posible cambiar el estado del componente." };
  }
}

export async function eliminarComponente(id: string): Promise<CmsActionResult<null>> {
  try {
    if (isFirebaseAdminConfigured && firestoreAdminDb) {
      try {
        await firestoreAdminDb.collection(COL_COMPONENTES).doc(id).delete();
      } catch (err) {
        const msg = err instanceof Error ? err.message.split("\n")[0] : "eliminación local";
        logFallbackOnce(msg);
      }
    }

    const state = getMemoryState();
    state.componentes = state.componentes.filter((c) => c.id !== id && c.slug !== id);

    revalidarRutasCms();

    return {
      success: true,
      message: "Componente eliminado del catálogo.",
      data: null,
    };
  } catch (error) {
    console.error("[CMS Alcaldía de Bogotá] Error en eliminarComponente:", error);
    return { success: false, message: "No fue posible eliminar el componente." };
  }
}

/* ========================================================================== */
/* 3. COLECCIÓN `apis_distritales` (`EspecificacionAPI`)                      */
/* ========================================================================== */

function unificarDominioApi(texto: string): string {
  if (!texto) return texto;
  return texto
    .replace(/https?:\/\/[a-z0-9.-]*bogotastack\.distrital/gi, "https://api.alcaldiabogota.gov.co")
    .replace(
      /https?:\/\/([a-z0-9-]+)\.alcaldiabogota\.co\b/gi,
      "https://api.alcaldiabogota.gov.co",
    )
    .replace(/\balcaldiabogota\.co\b/gi, "alcaldiabogota.gov.co");
}

function normalizarEspecificacionAPI(
  raw: Partial<EspecificacionAPI> | Record<string, unknown>,
): EspecificacionAPI {
  const r = (raw || {}) as Record<string, unknown>;
  const nombreServicio = String(r.nombreServicio || "Servicio Distrital").trim();
  const slugRaw = generarSlugLimpio(String(r.slug || nombreServicio), "api-distrital");
  const slug = slugRaw === "pagos-iniciar-bpay" ? "bb-payment" : slugRaw;
  const id = String(r.id || `api-${slug}`);
  const metodo = (["GET", "POST", "PUT", "DELETE"].includes(String(r.metodo))
    ? r.metodo
    : "GET") as EspecificacionAPI["metodo"];
  const endpointRaw = String(r.endpoint || "/api/v1/recurso").trim();
  const endpoint = endpointRaw.startsWith("/") ? endpointRaw : `/${endpointRaw}`;
  const categoria = (r.categoria as EspecificacionAPI["categoria"]) || "Interoperabilidad";
  const estado: EstadoPublicacion = r.estado === "Publicado" ? "Publicado" : "Borrador";
  const parametros = Array.isArray(r.parametros)
    ? r.parametros.map((p: Record<string, unknown>) => ({
        nombre: String(p.nombre || "").trim(),
        ubicacion: String(p.ubicacion || "body").trim(),
        tipo: String(p.tipo || "string").trim(),
        requerido: Boolean(p.requerido),
        descripcion: String(p.descripcion || "").trim(),
      }))
    : [];

  return {
    id,
    slug,
    nombreServicio,
    metodo,
    endpoint,
    categoria,
    descripcion: String(r.descripcion || "").trim(),
    estado,
    parametros,
    requestEjemploJson: unificarDominioApi(String(r.requestEjemploJson ?? "{}")),
    responseEjemploJson: unificarDominioApi(String(r.responseEjemploJson ?? "{}")),
    ejemploCurl: unificarDominioApi(
      String(
        r.ejemploCurl ||
          `curl -X ${metodo} "https://api.alcaldiabogota.gov.co${endpoint}" -H "Authorization: Bearer <TOKEN_MTLS_ALCALDIA>"`,
      ),
    ),
    fechaActualizacion: String(r.fechaActualizacion || new Date().toISOString()),
  };
}

export async function listarApis(filtro?: FiltroApiCMS): Promise<EspecificacionAPI[]> {
  const state = getMemoryState();
  let lista: EspecificacionAPI[] = [];

  const disponible = await ensureSeededCollection(COL_APIS, "apis", state.apis);

  if (disponible && firestoreAdminDb) {
    try {
      const snap = await firestoreAdminDb.collection(COL_APIS).get();
      lista = snap.docs.map((doc) => normalizarEspecificacionAPI({ id: doc.id, ...doc.data() }));
      state.apis = [...lista];
    } catch (err) {
      const msg = err instanceof Error ? err.message.split("\n")[0] : "lectura local";
      logFallbackOnce(msg);
      lista = [...state.apis];
    }
  } else {
    lista = [...state.apis];
  }

  lista.sort(
    (a, b) => new Date(b.fechaActualizacion).getTime() - new Date(a.fechaActualizacion).getTime(),
  );

  if (!filtro) return lista;

  return lista.filter((a) => {
    if (filtro.metodo && filtro.metodo !== "Todos" && a.metodo !== filtro.metodo) {
      return false;
    }
    if (filtro.estado && filtro.estado !== "Todos" && a.estado !== filtro.estado) {
      return false;
    }
    if (filtro.categoria && filtro.categoria !== "Todas" && a.categoria !== filtro.categoria) {
      return false;
    }
    if (filtro.busqueda?.trim()) {
      const q = filtro.busqueda.toLowerCase().trim();
      const coincide =
        a.nombreServicio.toLowerCase().includes(q) ||
        a.endpoint.toLowerCase().includes(q) ||
        a.descripcion.toLowerCase().includes(q) ||
        a.categoria.toLowerCase().includes(q);
      if (!coincide) return false;
    }
    return true;
  });
}

export async function obtenerApiPorId(idOrSlug: string): Promise<EspecificacionAPI | null> {
  const clave = idOrSlug.trim().toLowerCase();
  const aliasMap: Record<string, string> = {
    "bb-payment": "pagos-iniciar-bpay",
    "pagos-iniciar-bpay": "bb-payment",
  };
  const altClave = aliasMap[clave];
  const lista = await listarApis();
  return (
    lista.find(
      (a) =>
        a.id.toLowerCase() === clave ||
        a.slug.toLowerCase() === clave ||
        (altClave && a.slug.toLowerCase() === altClave),
    ) ?? null
  );
}

export async function obtenerApiPublicadaPorSlug(slug: string): Promise<EspecificacionAPI | null> {
  const clave = slug.trim().toLowerCase();
  if (!clave) return null;

  const aliasMap: Record<string, string> = {
    "bb-payment": "pagos-iniciar-bpay",
    "pagos-iniciar-bpay": "bb-payment",
  };
  const altClave = aliasMap[clave];
  const publicadas = await listarApis({ estado: "Publicado" });

  return (
    publicadas.find(
      (a) =>
        a.slug.toLowerCase() === clave ||
        a.id.toLowerCase() === clave ||
        (altClave && a.slug.toLowerCase() === altClave),
    ) ?? null
  );
}

export async function guardarApi(
  input: Partial<EspecificacionAPI>,
): Promise<CmsActionResult<EspecificacionAPI>> {
  try {
    const nombreServicio = (input.nombreServicio || "").trim();
    if (!nombreServicio) {
      return { success: false, message: "El nombre del servicio o API es obligatorio." };
    }
    if (!(input.endpoint || "").trim()) {
      return { success: false, message: "El endpoint HTTP es obligatorio (ej. /api/v1/recurso)." };
    }

    const ahora = new Date().toISOString();
    const slug = generarSlugLimpio(input.slug || nombreServicio, "api-distrital");
    const id = input.id?.trim() ? input.id.trim() : `api-${slug}`;

    const apiSpec = normalizarEspecificacionAPI({
      ...input,
      id,
      slug,
      nombreServicio,
      fechaActualizacion: ahora,
    });

    if (isFirebaseAdminConfigured && firestoreAdminDb) {
      try {
        await firestoreAdminDb
          .collection(COL_APIS)
          .doc(id)
          .set(cleanUndefinedDeep(apiSpec) as unknown as Record<string, unknown>, {
            merge: true,
          });
      } catch (err) {
        const msg = err instanceof Error ? err.message.split("\n")[0] : "escritura local";
        logFallbackOnce(msg);
      }
    } else {
      logFallbackOnce("variables de entorno FIREBASE_* ausentes");
    }

    const state = getMemoryState();
    const idx = state.apis.findIndex((a) => a.id === id);
    if (idx >= 0) {
      state.apis[idx] = apiSpec;
    } else {
      state.apis.unshift(apiSpec);
    }

    revalidarRutasCms();

    return {
      success: true,
      message: `Especificación "${apiSpec.nombreServicio}" guardada (${apiSpec.estado}).`,
      data: apiSpec,
    };
  } catch (error) {
    console.error("[CMS Alcaldía de Bogotá] Error en guardarApi:", error);
    return { success: false, message: "Error al guardar la especificación de API." };
  }
}

export async function cambiarEstadoApi(
  id: string,
  nuevoEstado: EstadoPublicacion,
): Promise<CmsActionResult<EspecificacionAPI>> {
  try {
    const actual = await obtenerApiPorId(id);
    if (!actual) {
      return { success: false, message: "No se encontró la especificación de API." };
    }

    const ahora = new Date().toISOString();
    const actualizada: EspecificacionAPI = {
      ...actual,
      estado: nuevoEstado,
      fechaActualizacion: ahora,
    };

    if (isFirebaseAdminConfigured && firestoreAdminDb) {
      try {
        await firestoreAdminDb
          .collection(COL_APIS)
          .doc(actual.id)
          .set({ estado: nuevoEstado, fechaActualizacion: ahora }, { merge: true });
      } catch (err) {
        const msg = err instanceof Error ? err.message.split("\n")[0] : "estado local";
        logFallbackOnce(msg);
      }
    }

    const state = getMemoryState();
    state.apis = state.apis.map((a) => (a.id === actual.id ? actualizada : a));

    revalidarRutasCms();

    return {
      success: true,
      message: `API "${actual.nombreServicio}" actualizada a "${nuevoEstado}".`,
      data: actualizada,
    };
  } catch (error) {
    console.error("[CMS Alcaldía de Bogotá] Error en cambiarEstadoApi:", error);
    return { success: false, message: "No fue posible cambiar el estado de la API." };
  }
}

export async function eliminarApi(id: string): Promise<CmsActionResult<null>> {
  try {
    if (isFirebaseAdminConfigured && firestoreAdminDb) {
      try {
        await firestoreAdminDb.collection(COL_APIS).doc(id).delete();
      } catch (err) {
        const msg = err instanceof Error ? err.message.split("\n")[0] : "eliminación local";
        logFallbackOnce(msg);
      }
    }

    const state = getMemoryState();
    state.apis = state.apis.filter((a) => a.id !== id && a.slug !== id);

    revalidarRutasCms();

    return {
      success: true,
      message: "Especificación de API eliminada correctamente.",
      data: null,
    };
  } catch (error) {
    console.error("[CMS Alcaldía de Bogotá] Error en eliminarApi:", error);
    return { success: false, message: "No fue posible eliminar la API." };
  }
}

/* ========================================================================== */
/* 4. RESUMEN CONSOLIDADO DEL CMS PARA `/admin/dashboard`                     */
/* ========================================================================== */

export async function obtenerDatosDashboardCms(): Promise<{
  guias: GuiaDistrital[];
  componentes: ComponenteUI[];
  apis: EspecificacionAPI[];
  contadores: ResumenContadoresCMS;
}> {
  const [guias, componentes, apis] = await Promise.all([
    listarGuias(),
    listarComponentes(),
    listarApis(),
  ]);

  const contadores: ResumenContadoresCMS = {
    guias: {
      total: guias.length,
      publicadas: guias.filter((g) => g.estado === "Publicado").length,
      borradores: guias.filter((g) => g.estado === "Borrador").length,
      enRevision: guias.filter((g) => g.estado === "En Revisión").length,
    },
    componentes: {
      total: componentes.length,
      publicados: componentes.filter((c) => c.estado === "Publicado").length,
      borradores: componentes.filter((c) => c.estado === "Borrador").length,
    },
    apis: {
      total: apis.length,
      publicadas: apis.filter((a) => a.estado === "Publicado").length,
      borradores: apis.filter((a) => a.estado === "Borrador").length,
    },
  };

  return { guias, componentes, apis, contadores };
}
