"use client";

import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Server,
  Ban,
} from "lucide-react";
import type React from "react";
import { useState } from "react";

export interface VcDiagramCustomProps {
  title?: string;
  caption?: string;
}

/* ========================================================================== */
/* ILUSTRACIÓN 1: PRINCIPIO DE INTEGRACIÓN OIDC (FRONTERA DESACOPLADA)        */
/* ========================================================================== */

interface BoundaryNode {
  id: string;
  label: string;
  zone: "entidad" | "frontera" | "interna";
  protocol: string;
  summary: string;
}

const BOUNDARY_NODES: BoundaryNode[] = [
  {
    id: "app-entidad",
    label: "Aplicación de la entidad",
    zone: "entidad",
    protocol: "OpenID Connect (OIDC)",
    summary:
      "Redirige al ciudadano al endpoint de autorización de Keycloak usando Authorization Code Flow, state, nonce y PKCE S256. Nunca invoca a Walt.id, al bridge ni al status list.",
  },
  {
    id: "keycloak",
    label: "Keycloak (Alcaldía de Bogotá)",
    zone: "frontera",
    protocol: "OIDC / IdP vp-bridge",
    summary:
      "Punto único de integración para la entidad. Gestiona el cliente registrado, mappers, discovery/JWKS y delega la verificación de credenciales al bridge interno mediante kc_idp_hint=vp-bridge.",
  },
  {
    id: "vp-bridge",
    label: "vp-oidc-bridge",
    zone: "interna",
    protocol: "Puente OIDC ↔ OID4VP",
    summary:
      "Componente interno desacoplado que traduce la solicitud OIDC (incluyendo dcql_query por defecto o explícita) hacia el verificador y retorna los claims validados a Keycloak.",
  },
  {
    id: "walt-verifier",
    label: "Walt.id Verifier",
    zone: "interna",
    protocol: "OID4VP + Status List",
    summary:
      "Ejecuta la verificación criptográfica de la presentación verificable (VP), valida emisores de confianza y consulta el estado de revocación en el status list en el servidor.",
  },
  {
    id: "wallet",
    label: "Wallet del ciudadano",
    zone: "interna",
    protocol: "OID4VP / OID4VCI",
    summary:
      "Billetera digital bajo control del ciudadano. Escanea o abre la solicitud QR y aprueba la divulgación selectiva de los atributos solicitados para el trámite.",
  },
];

export const DiagramaPrincipioOidc: React.FC<VcDiagramCustomProps> = ({
  title = "Principio de integración: la aplicación solo se integra con Keycloak",
  caption = "Diagrama de frontera arquitectónica entre la zona de integración de la entidad (OpenID Connect) y la infraestructura interna de verificación descentralizada. Fuente: Elaboración propia, 2026.",
}) => {
  const [activeNodeId, setActiveNodeId] = useState<string>("keycloak");
  const activeNode =
    BOUNDARY_NODES.find((node) => node.id === activeNodeId) || BOUNDARY_NODES[1];

  return (
    <figure
      aria-label={title}
      className="w-full max-w-full rounded-[8px] border border-[#E5E7EB] bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-[#111827]"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading text-base font-bold text-[#1E1E1E] sm:text-lg dark:text-gray-50">
          {title}
        </h3>
        <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
          Selecciona un nodo para ver su rol
        </span>
      </div>

      {/* Zonas visuales */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Zona 1: Integración de la entidad */}
        <div className="rounded-[8px] border border-[#3366CC]/40 bg-[#F8F9FA] p-4 lg:col-span-5 dark:border-blue-800/70 dark:bg-[#0B0F17]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-heading text-xs font-bold tracking-wide text-[#1E1E1E] uppercase dark:text-gray-200">
              Zona de integración de la entidad
            </span>
            <span className="rounded border border-[#E5E7EB] bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#3366CC] dark:border-gray-700 dark:bg-[#111827] dark:text-blue-300">
              OIDC Estándar
            </span>
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => setActiveNodeId("app-entidad")}
              aria-pressed={activeNodeId === "app-entidad"}
              className={`min-h-[64px] flex-1 rounded-[8px] border p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3366CC] ${
                activeNodeId === "app-entidad"
                  ? "border-[#3366CC] bg-white shadow-sm ring-2 ring-[#3366CC]/25 dark:bg-[#111827]"
                  : "border-[#E5E7EB] bg-white hover:border-[#3366CC] dark:border-gray-700 dark:bg-[#0B0F17]"
              }`}
            >
              <div className="flex items-center gap-2">
                <Server className="h-4 w-4 shrink-0 text-[#3366CC]" aria-hidden="true" />
                <span className="font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
                  Aplicación de la entidad
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-gray-600 dark:text-gray-400">
                Backend + Redirect OIDC
              </p>
            </button>

            <div className="flex flex-col items-center justify-center px-1 text-center">
              <span className="font-mono text-[10px] font-bold text-[#3366CC] dark:text-blue-300">
                OIDC
              </span>
              <ArrowRight
                className="h-4 w-4 rotate-90 text-[#3366CC] sm:rotate-0 dark:text-blue-300"
                aria-hidden="true"
              />
            </div>

            <button
              type="button"
              onClick={() => setActiveNodeId("keycloak")}
              aria-pressed={activeNodeId === "keycloak"}
              className={`min-h-[64px] flex-1 rounded-[8px] border p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC0E35] ${
                activeNodeId === "keycloak"
                  ? "border-[#CC0E35] bg-[#F8F9FA] shadow-sm ring-2 ring-[#CC0E35]/20 dark:border-[#F43F5E] dark:bg-[#0B0F17]"
                  : "border-[#E5E7EB] bg-white hover:border-[#CC0E35] dark:border-gray-700 dark:bg-[#0B0F17]"
              }`}
            >
              <div className="flex items-center gap-2">
                <KeyRound className="h-4 w-4 shrink-0 text-[#CC0E35]" aria-hidden="true" />
                <span className="font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
                  Keycloak
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-gray-600 dark:text-gray-400">
                Auth · Token · JWKS
              </p>
            </button>
          </div>
        </div>

        {/* Zona 2: Infraestructura interna desacoplada */}
        <div className="rounded-[10px] border-2 border-dashed border-[#CC0E35]/40 bg-[#F8F9FA] p-4 lg:col-span-7 dark:border-rose-800/60 dark:bg-[#0F1623]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-heading text-xs font-bold tracking-wide text-[#CC0E35] uppercase dark:text-[#F43F5E]">
              Zona interna desacoplada (Alcaldía de Bogotá)
            </span>
            <span className="inline-flex items-center gap-1 rounded border border-[#E5E7EB] bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#CC0E35] dark:border-gray-700 dark:bg-[#111827] dark:text-[#F43F5E]">
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Sin acceso directo desde la entidad</span>
            </span>
          </div>

          <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => setActiveNodeId("vp-bridge")}
              aria-pressed={activeNodeId === "vp-bridge"}
              className={`min-h-[64px] flex-1 rounded-[8px] border p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3366CC] ${
                activeNodeId === "vp-bridge"
                  ? "border-[#CC0E35] bg-white shadow-sm ring-2 ring-[#CC0E35]/20 dark:bg-[#111827]"
                  : "border-[#E5E7EB] bg-white hover:border-gray-400 dark:border-gray-700 dark:bg-[#111827]"
              }`}
            >
              <span className="block font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
                vp-oidc-bridge
              </span>
              <span className="mt-1 block font-mono text-[11px] text-gray-600 dark:text-gray-400">
                dcql_query + IdP
              </span>
            </button>

            <ArrowRight
              className="mx-auto h-4 w-4 shrink-0 rotate-90 text-gray-500 sm:rotate-0"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() => setActiveNodeId("walt-verifier")}
              aria-pressed={activeNodeId === "walt-verifier"}
              className={`min-h-[64px] flex-1 rounded-[8px] border p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3366CC] ${
                activeNodeId === "walt-verifier"
                  ? "border-[#CC0E35] bg-white shadow-sm ring-2 ring-[#CC0E35]/20 dark:bg-[#111827]"
                  : "border-[#E5E7EB] bg-white hover:border-gray-400 dark:border-gray-700 dark:bg-[#111827]"
              }`}
            >
              <span className="block font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
                Walt.id Verifier
              </span>
              <span className="mt-1 block font-mono text-[11px] text-gray-600 dark:text-gray-400">
                Firma + Status List
              </span>
            </button>

            <ArrowRight
              className="mx-auto h-4 w-4 shrink-0 rotate-90 rotate-180 text-gray-500 sm:rotate-180"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() => setActiveNodeId("wallet")}
              aria-pressed={activeNodeId === "wallet"}
              className={`min-h-[64px] flex-1 rounded-[8px] border p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3366CC] ${
                activeNodeId === "wallet"
                  ? "border-[#CC0E35] bg-white shadow-sm ring-2 ring-[#CC0E35]/20 dark:bg-[#111827]"
                  : "border-[#E5E7EB] bg-white hover:border-gray-400 dark:border-gray-700 dark:bg-[#111827]"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#CC0E35]" aria-hidden="true" />
                <span className="font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
                  Wallet del ciudadano
                </span>
              </div>
              <span className="mt-1 block font-mono text-[11px] text-gray-600 dark:text-gray-400">
                OID4VP · QR / Deep Link
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Detalle del nodo activo + nota de alcance sin título inventado */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div
          aria-live="polite"
          className="rounded-[8px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 md:col-span-2 dark:border-gray-800 dark:bg-[#0B0F17]"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
              {activeNode.label}
            </span>
            <span className="rounded border border-[#E5E7EB] bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#3366CC] dark:border-gray-700 dark:bg-[#111827] dark:text-blue-300">
              {activeNode.protocol}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-gray-600 sm:text-sm dark:text-gray-300">
            {activeNode.summary}
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-[8px] border border-[#E5E7EB] border-l-4 border-l-[#CC0E35] bg-[#F8F9FA] p-4 dark:border-gray-800 dark:border-l-[#F43F5E] dark:bg-[#0B0F17]">
          <Ban className="mt-0.5 h-4 w-4 shrink-0 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-[#1E1E1E] dark:text-gray-200">
            La aplicación integradora nunca llama a <code>Walt.id</code>, al{" "}
            <code>vp-oidc-bridge</code> ni al <code>status list</code> para iniciar sesión.
          </p>
        </div>
      </div>

      <figcaption className="mt-4 border-t border-[#E5E7EB] pt-3 text-xs leading-relaxed text-gray-600 dark:border-gray-800 dark:text-gray-400">
        {caption}
      </figcaption>
    </figure>
  );
};

/* ========================================================================== */
/* ILUSTRACIÓN 2: MATRIZ DE RESPONSABILIDADES Y CONTROLES VC                  */
/* ========================================================================== */

const MATRIX_COLUMNS = [
  {
    id: "app",
    title: "La aplicación define",
    badge: "Responsabilidad de la entidad",
    tone: "blue" as const,
    items: [
      "Propósito del trámite y justificación funcional de atributos mínimos.",
      "Consulta dcql_query cuando requiere atributos distintos al perfil base (por ejemplo, tipo y número de documento).",
      "Parámetros OIDC en el redirect: state, nonce, PKCE S256, redirect_uri registrado y kc_idp_hint=vp-bridge.",
      "Verificación en backend de firma JWT (JWKS), iss, aud, expiración y auth_time tras nueva presentación.",
      "Experiencia accesible en sus pantallas (alternativa textual al QR y navegación por teclado).",
    ],
  },
  {
    id: "server",
    title: "Controles del servidor (no modificables por la entidad)",
    badge: "Gobernanza Alcaldía de Bogotá",
    tone: "amber" as const,
    items: [
      "Emisores de confianza (DID y listas firmadas) autorizados en el ecosistema.",
      "Políticas de verificación criptográfica y consulta de estado (revocación en status list).",
      "Configuración aprobada del cliente Keycloak, IdP vp-bridge y Protocol Mappers del realm.",
      "Consulta dcql_query por defecto del bridge (email, given_name, family_name).",
      "Mensaje genérico centralizado en el Portal cuando una credencial es rechazada.",
    ],
  },
  {
    id: "excluded",
    title: "La entidad no recibe",
    badge: "Aislamiento de seguridad",
    tone: "red" as const,
    items: [
      "Claves privadas de firma o cifrado del verificador ni de emisores.",
      "Credenciales administrativas de Walt.id Verifier o del bridge.",
      "Acceso de escritura al status list de revocación.",
      "La presentación verificable (VP), la credencial (VC) ni capturas del código QR.",
    ],
  },
];

export const MatrizResponsabilidadesVc: React.FC<VcDiagramCustomProps> = ({
  title = "Responsabilidades de la aplicación, controles del servidor y elementos que la entidad no recibe",
  caption = "Separación de responsabilidades entre la aplicación integradora de la entidad y los controles centrales de identidad de la Alcaldía de Bogotá. Fuente: Elaboración propia, 2026.",
}) => {
  return (
    <figure
      aria-label={title}
      className="w-full max-w-full rounded-[8px] border border-[#E5E7EB] bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-[#111827]"
    >
      <div className="mb-5">
        <h3 className="font-heading text-base font-bold text-[#1E1E1E] sm:text-lg dark:text-gray-50">
          {title}
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {MATRIX_COLUMNS.map((col) => {
          const styles =
            col.tone === "blue"
              ? {
                  card: "border-[#E5E7EB] border-t-2 border-t-[#3366CC] bg-[#F8F9FA] dark:border-gray-800 dark:border-t-blue-500 dark:bg-[#0B0F17]",
                  badge:
                    "bg-white text-[#1E1E1E] border-[#E5E7EB] dark:bg-[#111827] dark:text-gray-200 dark:border-gray-700",
                  icon: <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#3366CC]" aria-hidden="true" />,
                }
              : col.tone === "amber"
                ? {
                    card: "border-[#E5E7EB] border-t-2 border-t-[#475569] bg-[#F8F9FA] dark:border-gray-800 dark:border-t-gray-500 dark:bg-[#0B0F17]",
                    badge:
                      "bg-white text-[#1E1E1E] border-[#E5E7EB] dark:bg-[#111827] dark:text-gray-200 dark:border-gray-700",
                    icon: <Lock className="h-3.5 w-3.5 shrink-0 text-[#475569] dark:text-gray-400" aria-hidden="true" />,
                  }
                : {
                    card: "border-[#E5E7EB] border-t-2 border-t-[#CC0E35] bg-[#F8F9FA] dark:border-gray-800 dark:border-t-[#F43F5E] dark:bg-[#0B0F17]",
                    badge:
                      "bg-white text-[#CC0E35] border-[#E5E7EB] dark:bg-[#111827] dark:text-[#F43F5E] dark:border-gray-700",
                    icon: <Ban className="h-3.5 w-3.5 shrink-0 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />,
                  };

          return (
            <div
              key={col.id}
              className={`flex flex-col rounded-[8px] border p-4 ${styles.card}`}
            >
              <div className="mb-3 space-y-2 border-b border-[#E5E7EB] pb-3 dark:border-gray-800">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${styles.badge}`}
                >
                  {styles.icon}
                  <span>{col.badge}</span>
                </span>
                <h4 className="font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
                  {col.title}
                </h4>
              </div>

              <ul className="space-y-2.5 text-xs leading-relaxed text-[#1E1E1E] dark:text-gray-200">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <figcaption className="mt-4 border-t border-[#E5E7EB] pt-3 text-xs leading-relaxed text-gray-600 dark:border-gray-800 dark:text-gray-400">
        {caption}
      </figcaption>
    </figure>
  );
};

/* ========================================================================== */
/* ILUSTRACIÓN 3: DIAGRAMA DE SECUENCIA INTERACTIVO (3 FASES, 5 ACTORES)      */
/* ========================================================================== */

type SequencePhase = "all" | "fase-1" | "fase-2" | "fase-3";

interface SequenceStep {
  id: number;
  phase: Exclude<SequencePhase, "all">;
  phaseLabel: string;
  from: string;
  to: string;
  action: string;
  params: string;
}

const SEQUENCE_ACTORS = [
  "Aplicación backend",
  "Keycloak",
  "vp-oidc-bridge",
  "Walt.id Verifier",
  "Wallet",
] as const;

const SEQUENCE_STEPS: SequenceStep[] = [
  {
    id: 1,
    phase: "fase-1",
    phaseLabel: "Fase 1 · Inicio OIDC",
    from: "Aplicación backend",
    to: "Keycloak",
    action: "Redirige al ciudadano al endpoint /authorize con Authorization Code Flow.",
    params: "state, nonce, PKCE S256, redirect_uri, kc_idp_hint=vp-bridge, dcql_query (opcional)",
  },
  {
    id: 2,
    phase: "fase-1",
    phaseLabel: "Fase 1 · Inicio OIDC",
    from: "Keycloak",
    to: "vp-oidc-bridge",
    action: "Delega la autenticación al IdP vp-bridge y reenvía la consulta DCQL si fue enviada.",
    params: "dcql_query explícita o consulta por defecto (email, given_name, family_name)",
  },
  {
    id: 3,
    phase: "fase-2",
    phaseLabel: "Fase 2 · Presentación de la credencial",
    from: "vp-oidc-bridge",
    to: "Walt.id Verifier",
    action: "Solicita la creación de una sesión de verificación OID4VP con los atributos requeridos.",
    params: "OID4VP Authorization Request + políticas de emisores de confianza",
  },
  {
    id: 4,
    phase: "fase-2",
    phaseLabel: "Fase 2 · Presentación de la credencial",
    from: "Walt.id Verifier",
    to: "Wallet",
    action: "El ciudadano escanea o abre el código QR y aprueba la presentación verificable (VP).",
    params: "Divulgación selectiva en la billetera del ciudadano",
  },
  {
    id: 5,
    phase: "fase-2",
    phaseLabel: "Fase 2 · Presentación de la credencial",
    from: "Walt.id Verifier",
    to: "vp-oidc-bridge",
    action: "Valida firma criptográfica, DID del emisor y estado en status list; retorna resultado.",
    params: "Claims verificados (o rechazo genérico centralizado en el Portal)",
  },
  {
    id: 6,
    phase: "fase-3",
    phaseLabel: "Fase 3 · Retorno a la aplicación",
    from: "vp-oidc-bridge",
    to: "Keycloak",
    action: "Entrega los atributos verificados al realm para mapear los claims del token final.",
    params: "email, given_name, family_name, vp_claims (según mappers aprobados)",
  },
  {
    id: 7,
    phase: "fase-3",
    phaseLabel: "Fase 3 · Retorno a la aplicación",
    from: "Keycloak",
    to: "Aplicación backend",
    action: "Redirige al redirect_uri registrado con authorization code; backend canjea en POST /token.",
    params: "code + code_verifier (PKCE) → ID Token / Access Token",
  },
  {
    id: 8,
    phase: "fase-3",
    phaseLabel: "Fase 3 · Retorno a la aplicación",
    from: "Aplicación backend",
    to: "Keycloak",
    action: "Valida firma JWT mediante discovery/JWKS, iss, aud, exp y auth_time (si solicitó reautenticación).",
    params: "JWKS + verificación de auth_time > timestamp de solicitud",
  },
];

export const SecuenciaFlujoVc: React.FC<VcDiagramCustomProps> = ({
  title = "Flujo de autenticación de una aplicación integradora",
  caption = "Fuente: Elaboración propia, 2026.",
}) => {
  const actors = [
    { x: 100, line1: "Aplicación", line2: "(backend)", stroke: "#475569", fill: "#F8F9FA" },
    { x: 290, line1: "Keycloak", line2: "", stroke: "#CC0E35", fill: "#FFFFFF" },
    { x: 480, line1: "vp-oidc-bridge", line2: "", stroke: "#3366CC", fill: "#F8F9FA" },
    { x: 670, line1: "Walt.id Verifier", line2: "", stroke: "#3366CC", fill: "#F8F9FA" },
    { x: 860, line1: "Wallet", line2: "", stroke: "#1E1E1E", fill: "#FFFFFF" },
  ];

  return (
    <figure
      aria-label={title}
      className="w-full max-w-full rounded-[8px] border border-[#E5E7EB] bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-[#111827]"
    >
      <div className="mb-4">
        <h3 className="font-heading text-base font-bold text-[#1E1E1E] sm:text-lg dark:text-gray-50">
          {title}
        </h3>
      </div>

      <div className="w-full max-w-full">
        <svg
          viewBox="0 0 960 610"
          role="img"
          aria-label="Diagrama de secuencia del flujo de autenticación entre Aplicación (backend), Keycloak, vp-oidc-bridge, Walt.id Verifier y Wallet"
          className="h-auto w-full max-w-full select-none"
        >
          <defs>
            <marker
              id="seq-arrow-solid"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E1E1E" />
            </marker>
            <marker
              id="seq-arrow-accent"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#CC0E35" />
            </marker>
          </defs>

          {/* Fondo limpio */}
          <rect x="0" y="0" width="960" height="610" rx="8" fill="#FFFFFF" />

          {/* Líneas de vida verticales */}
          {actors.map((a) => (
            <line
              key={`lifeline-${a.line1}`}
              x1={a.x}
              y1="56"
              x2={a.x}
              y2="554"
              stroke="#CBD5E1"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
          ))}

          {/* Actores superiores */}
          {actors.map((a) => (
            <g key={`top-${a.line1}`}>
              <rect
                x={a.x - 76}
                y="12"
                width="152"
                height="44"
                rx="6"
                fill={a.fill}
                stroke={a.stroke}
                strokeWidth="1.5"
              />
              <text
                x={a.x}
                y={a.line2 ? "30" : "38"}
                textAnchor="middle"
                fill="#1E1E1E"
                fontSize="12.5"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                {a.line1}
              </text>
              {a.line2 && (
                <text
                  x={a.x}
                  y="45"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="11"
                  fontFamily="system-ui, sans-serif"
                >
                  {a.line2}
                </text>
              )}
            </g>
          ))}

          {/* Fase 1: Inicio OIDC */}
          <rect x="20" y="72" width="920" height="24" rx="4" fill="#F8F9FA" stroke="#E5E7EB" />
          <text
            x="32"
            y="88"
            fill="#1E1E1E"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            Inicio OIDC
          </text>

          {/* Paso 1 */}
          <text
            x="195"
            y="112"
            textAnchor="middle"
            fill="#1E1E1E"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            1. Authorization Code Flow
          </text>
          <text
            x="195"
            y="126"
            textAnchor="middle"
            fill="#475569"
            fontSize="10.5"
            fontFamily="ui-monospace, monospace"
          >
            state · nonce · PKCE S256 · redirect_uri
          </text>
          <line
            x1="100"
            y1="134"
            x2="288"
            y2="134"
            stroke="#1E1E1E"
            strokeWidth="1.75"
            markerEnd="url(#seq-arrow-solid)"
          />

          {/* Paso 2 */}
          <text
            x="195"
            y="156"
            textAnchor="middle"
            fill="#1E1E1E"
            fontSize="11"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            2. kc_idp_hint=vp-bridge (o mecanismo aprobado)
          </text>
          <text
            x="195"
            y="170"
            textAnchor="middle"
            fill="#475569"
            fontSize="10.5"
            fontFamily="ui-monospace, monospace"
          >
            dcql_query opcional
          </text>
          <line
            x1="100"
            y1="178"
            x2="288"
            y2="178"
            stroke="#1E1E1E"
            strokeWidth="1.75"
            markerEnd="url(#seq-arrow-solid)"
          />

          {/* Fase 2: Presentación de la credencial */}
          <rect x="20" y="196" width="920" height="24" rx="4" fill="#F8F9FA" stroke="#E5E7EB" />
          <text
            x="32"
            y="212"
            fill="#1E1E1E"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            Presentación de la credencial
          </text>

          {/* Paso 3 */}
          <text
            x="385"
            y="236"
            textAnchor="middle"
            fill="#1E1E1E"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            3. Redirige al bridge
          </text>
          <text
            x="385"
            y="250"
            textAnchor="middle"
            fill="#475569"
            fontSize="10.5"
            fontFamily="system-ui, sans-serif"
          >
            (reenvía la dcql_query)
          </text>
          <line
            x1="290"
            y1="258"
            x2="478"
            y2="258"
            stroke="#1E1E1E"
            strokeWidth="1.75"
            markerEnd="url(#seq-arrow-solid)"
          />

          {/* QR / deep link */}
          <text
            x="670"
            y="282"
            textAnchor="middle"
            fill="#1E1E1E"
            fontSize="11"
            fontWeight="600"
            fontFamily="ui-monospace, monospace"
          >
            QR / deep link
          </text>
          <line
            x1="480"
            y1="290"
            x2="858"
            y2="290"
            stroke="#1E1E1E"
            strokeWidth="1.75"
            markerEnd="url(#seq-arrow-solid)"
          />

          {/* El ciudadano aprueba la presentación */}
          <text
            x="765"
            y="314"
            textAnchor="middle"
            fill="#1E1E1E"
            fontSize="11"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            el ciudadano aprueba la presentación
          </text>
          <line
            x1="860"
            y1="322"
            x2="672"
            y2="322"
            stroke="#1E1E1E"
            strokeWidth="1.75"
            markerEnd="url(#seq-arrow-solid)"
          />

          {/* Retorno de la federación */}
          <text
            x="385"
            y="346"
            textAnchor="middle"
            fill="#475569"
            fontSize="11"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
          >
            retorno de la federación
          </text>
          <line
            x1="480"
            y1="354"
            x2="292"
            y2="354"
            stroke="#475569"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            markerEnd="url(#seq-arrow-solid)"
          />

          {/* Fase 3: Retorno a la aplicación */}
          <rect x="20" y="372" width="920" height="24" rx="4" fill="#F8F9FA" stroke="#E5E7EB" />
          <text
            x="32"
            y="388"
            fill="#CC0E35"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            Retorno a la aplicación
          </text>

          {/* Paso 4 */}
          <text
            x="195"
            y="412"
            textAnchor="middle"
            fill="#1E1E1E"
            fontSize="11.5"
            fontWeight="600"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
          >
            4. Código de Keycloak
          </text>
          <line
            x1="290"
            y1="420"
            x2="102"
            y2="420"
            stroke="#475569"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            markerEnd="url(#seq-arrow-solid)"
          />

          {/* Canje del código */}
          <text
            x="195"
            y="444"
            textAnchor="middle"
            fill="#1E1E1E"
            fontSize="11"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            canje del código ante Keycloak (no ante el bridge)
          </text>
          <line
            x1="100"
            y1="452"
            x2="288"
            y2="452"
            stroke="#1E1E1E"
            strokeWidth="1.75"
            markerEnd="url(#seq-arrow-solid)"
          />

          {/* Tokens de Keycloak */}
          <text
            x="195"
            y="476"
            textAnchor="middle"
            fill="#475569"
            fontSize="11"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
          >
            tokens de Keycloak
          </text>
          <line
            x1="290"
            y1="484"
            x2="102"
            y2="484"
            stroke="#475569"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            markerEnd="url(#seq-arrow-solid)"
          />

          {/* Paso 5: Self-loop de validación */}
          <path
            d="M 100 502 L 132 502 L 132 532 L 103 532"
            fill="none"
            stroke="#CC0E35"
            strokeWidth="1.75"
            markerEnd="url(#seq-arrow-accent)"
          />
          <rect
            x="140"
            y="497"
            width="284"
            height="42"
            rx="5"
            fill="#F8F9FA"
            stroke="#CC0E35"
            strokeWidth="1.25"
          />
          <text
            x="150"
            y="514"
            fill="#1E1E1E"
            fontSize="11"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            5. Valida firma, iss, aud, expiración
          </text>
          <text
            x="150"
            y="530"
            fill="#475569"
            fontSize="10.5"
            fontFamily="system-ui, sans-serif"
          >
            con discovery / JWKS de Keycloak
          </text>

          {/* Actores inferiores */}
          {actors.map((a) => (
            <g key={`bot-${a.line1}`}>
              <rect
                x={a.x - 76}
                y="554"
                width="152"
                height="44"
                rx="6"
                fill={a.fill}
                stroke={a.stroke}
                strokeWidth="1.5"
              />
              <text
                x={a.x}
                y={a.line2 ? "572" : "580"}
                textAnchor="middle"
                fill="#1E1E1E"
                fontSize="12.5"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                {a.line1}
              </text>
              {a.line2 && (
                <text
                  x={a.x}
                  y="587"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="11"
                  fontFamily="system-ui, sans-serif"
                >
                  {a.line2}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>

      <figcaption className="mt-4 border-t border-[#E5E7EB] pt-3 text-center text-xs leading-relaxed text-gray-600 dark:border-gray-800 dark:text-gray-400">
        <span className="block font-heading font-semibold text-[#1E1E1E] dark:text-gray-200">
          {title}
        </span>
        <span className="mt-0.5 block">{caption}</span>
      </figcaption>
    </figure>
  );
};
