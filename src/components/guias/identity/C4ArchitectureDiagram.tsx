"use client";

import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  Lock,
  Network,
  RefreshCw,
  Server,
  Shield,
  ShieldAlert,
  Smartphone,
  Workflow,
} from "lucide-react";
import React, { useState } from "react";

export const C4ArchitectureDiagram: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"c4" | "adr005">("c4");
  const [selectedNode, setSelectedNode] = useState<string | null>("bb-identity");

  return (
    <div className="rounded-[15px] p-6 sm:p-8 bg-surface-container-lowest border border-surface-container-high shadow-xs space-y-6 dark:bg-[#111827] dark:border-gray-800">
      {/* Header y Selector de Pestañas */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-container-high pb-4 dark:border-gray-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-[5px] bg-[#F8F9FA] border border-[#E5E7EB] text-[#3366CC] font-heading font-bold text-[11px] uppercase tracking-wider dark:bg-[#0B0F17] dark:border-gray-800 dark:text-blue-300">
              Arquitectura Técnica y Gobernanza
            </span>
            <span className="text-xs text-text-muted dark:text-gray-400">• Estándar de Identidad Distrital</span>
          </div>
          <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-text-main flex items-center gap-2 dark:text-gray-50">
            <Network className="w-5 h-5 text-[#3366CC] dark:text-blue-300" />
            Arquitectura C4, Contratos de Frontera y Ciclo de Vida
          </h3>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-[8px] bg-surface-container-low p-1 border border-gray-200 shrink-0 dark:bg-[#0F1623] dark:border-gray-800">
          <button
            type="button"
            onClick={() => setActiveTab("c4")}
            className={`px-3 py-1.5 rounded-[6px] text-xs font-heading font-bold transition-all ${
              activeTab === "c4"
                ? "bg-white text-text-main shadow-2xs dark:bg-[#111827] dark:text-gray-50"
                : "text-text-muted hover:text-text-main dark:text-gray-400"
            }`}
          >
            Diagrama C4 y Fronteras
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("adr005")}
            className={`px-3 py-1.5 rounded-[6px] text-xs font-heading font-bold transition-all ${
              activeTab === "adr005"
                ? "bg-white text-text-main shadow-2xs dark:bg-[#111827] dark:text-gray-50"
                : "text-text-muted hover:text-text-main dark:text-gray-400"
            }`}
          >
            Reglas ADR-005 (Ciclo de Vida)
          </button>
        </div>
      </div>

      {activeTab === "c4" ? (
        <div className="space-y-6">
          {/* Convención de bloques */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-heading font-bold text-text-muted text-[11px] uppercase tracking-wider dark:text-gray-400">
              Bloques de Arquitectura:
            </span>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] bg-[#F8F9FA] border border-[#E5E7EB] text-[#1E1E1E] font-semibold text-[11px] dark:bg-[#0B0F17] dark:border-gray-800 dark:text-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3366CC]"></span>
              <span>Identity BB (bb-identity-access)</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] bg-[#F8F9FA] border border-[#E5E7EB] text-[#1E1E1E] font-semibold text-[11px] dark:bg-[#0B0F17] dark:border-gray-800 dark:text-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-[#CC0E35]"></span>
              <span>Autenticador / VC (Walt.id + vp-bridge)</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] bg-[#F8F9FA] border border-[#E5E7EB] text-[#1E1E1E] font-semibold text-[11px] dark:bg-[#0B0F17] dark:border-gray-800 dark:text-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-[#475569]"></span>
              <span>Servicios Externos (RNEC / Azure) y IdP OIDC</span>
            </div>
          </div>

          {/* Grilla visual interactiva de los 4 cuadrantes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. Identity BB */}
            <div
              onClick={() => setSelectedNode("bb-identity")}
              className={`p-5 rounded-[12px] border transition-all cursor-pointer ${
                selectedNode === "bb-identity"
                  ? "bg-[#F8F9FA] border-[#3366CC] ring-2 ring-[#3366CC]/20 shadow-xs dark:bg-[#0B0F17]"
                  : "bg-white border-[#E5E7EB] hover:border-[#3366CC] dark:bg-[#111827] dark:border-gray-800"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#3366CC] text-white font-mono">
                  BLOQUE 1 • AUTORIDAD
                </span>
                <span className="text-[11px] font-bold text-[#3366CC] dark:text-blue-300">Bogotá Stack Core</span>
              </div>
              <h4 className="font-heading font-extrabold text-base text-[#1E1E1E] flex items-center gap-2 mb-2 dark:text-gray-50">
                <Shield className="w-5 h-5 text-[#3366CC]" />
                bb-identity-access (Identity BB)
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed mb-3 dark:text-gray-300">
                Autoridad de identidad y ciclo de vida de credenciales. Orquesta la verificación de
                identidad, autoriza emisiones, gestiona revocaciones y almacena identificadores
                seudónimos con <code className="font-mono font-bold">identityHash</code>.
              </p>
              <div className="text-[11px] space-y-1 text-gray-700 dark:text-gray-300">
                <div>
                  • <strong>Servicios:</strong> IdentityVerificationService,
                  IssuanceAuthorizationService, CredentialLifecycleService.
                </div>
                <div>
                  • <strong>No hace:</strong> NO emite tokens JWT de sesión ni firma credenciales
                  W3C directamente.
                </div>
              </div>
            </div>

            {/* 2. Autenticador / VC */}
            <div
              onClick={() => setSelectedNode("walt-id")}
              className={`p-5 rounded-[12px] border transition-all cursor-pointer ${
                selectedNode === "walt-id"
                  ? "bg-[#F8F9FA] border-[#CC0E35] ring-2 ring-[#CC0E35]/20 shadow-xs dark:bg-[#0B0F17]"
                  : "bg-white border-[#E5E7EB] hover:border-[#CC0E35] dark:bg-[#111827] dark:border-gray-800"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#CC0E35] text-white font-mono">
                  BLOQUE 2 • PROTOCOLOS W3C
                </span>
                <span className="text-[11px] font-bold text-[#CC0E35] dark:text-[#F43F5E]">Walt.id Ecosystem</span>
              </div>
              <h4 className="font-heading font-extrabold text-base text-[#1E1E1E] flex items-center gap-2 mb-2 dark:text-gray-50">
                <Lock className="w-5 h-5 text-[#CC0E35]" />
                Autenticador / VC &amp; vp-oidc-bridge
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed mb-3 dark:text-gray-300">
                Motor criptográfico de emisión y verificación conforme a W3C, OID4VCI y OID4VP.
                Transforma presentaciones de billetera móvil en sesiones OIDC estándar.
              </p>
              <div className="text-[11px] space-y-1 text-gray-700 dark:text-gray-300">
                <div>
                  • <strong>Componentes:</strong> Walt.id Issuer, Walt.id Verifier, vp-oidc-bridge.
                </div>
                <div>
                  • <strong>Protocolos:</strong> openid-credential-offer:// (OID4VCI), SD-JWT VC,
                  ECDSA P-256.
                </div>
              </div>
            </div>

            {/* 3. Servicios Externos de Prueba de Identidad */}
            <div
              onClick={() => setSelectedNode("external-kyc")}
              className={`p-5 rounded-[12px] border transition-all cursor-pointer ${
                selectedNode === "external-kyc"
                  ? "bg-[#F8F9FA] border-[#475569] ring-2 ring-[#475569]/20 shadow-xs dark:bg-[#0B0F17]"
                  : "bg-white border-[#E5E7EB] hover:border-[#475569] dark:bg-[#111827] dark:border-gray-800"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#475569] text-white font-mono">
                  BLOQUE 3 • FUENTES OFICIALES
                </span>
                <span className="text-[11px] font-bold text-[#475569] dark:text-gray-300">Verificación Oficial</span>
              </div>
              <h4 className="font-heading font-extrabold text-base text-[#1E1E1E] flex items-center gap-2 mb-2 dark:text-gray-50">
                <Cpu className="w-5 h-5 text-[#475569]" />
                RNEC / ANI &amp; Azure Biometrics
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed mb-3 dark:text-gray-300">
                Prueba de identidad autoritativa nacional e inteligencia artificial para validación
                documental y facial en tiempo real sin retención contractual de datos.
              </p>
              <div className="text-[11px] space-y-1 text-gray-700 dark:text-gray-300">
                <div>
                  • <strong>Registraduría (ANI):</strong> Consulta SOAP consultarCedulas
                  (estadoCedula=VIGENTE).
                </div>
                <div>
                  • <strong>Azure DI &amp; Face:</strong> OCR cédula, Liveness anti-spoofing y Face
                  Verify 1:1.
                </div>
              </div>
            </div>

            {/* 4. IdP OIDC Distrital */}
            <div
              onClick={() => setSelectedNode("oidc-idp")}
              className={`p-5 rounded-[12px] border transition-all cursor-pointer ${
                selectedNode === "oidc-idp"
                  ? "bg-[#F8F9FA] border-[#1E1E1E] ring-2 ring-[#1E1E1E]/15 shadow-xs dark:bg-[#0B0F17]"
                  : "bg-white border-[#E5E7EB] hover:border-[#1E1E1E] dark:bg-[#111827] dark:border-gray-800"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#1E1E1E] text-white font-mono">
                  BLOQUE 4 • IDP CORPORATIVO
                </span>
                <span className="text-[11px] font-bold text-[#1E1E1E] dark:text-gray-300">SSO Distrital</span>
              </div>
              <h4 className="font-heading font-extrabold text-base text-[#1E1E1E] flex items-center gap-2 mb-2 dark:text-gray-50">
                <Server className="w-5 h-5 text-[#1E1E1E] dark:text-gray-300" />
                IdP OIDC Distrital (OIDC + PKCE S256)
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed mb-3 dark:text-gray-300">
                Punto central de inicio de sesión para trámites distritales. Emite tokens JWT de
                sesión y se federa con el puente de credenciales verificables (Upstream
                Federation).
              </p>
              <div className="text-[11px] space-y-1 text-gray-700 dark:text-gray-300">
                <div>
                  • <strong>Clientes:</strong> Trámites distritales (Relying Parties).
                </div>
                <div>
                  • <strong>Federación:</strong> kc_idp_hint=vc-bridge hacia vp-oidc-bridge.
                </div>
              </div>
            </div>
          </div>

          {/* Caja explicativa del flujo C4 */}
          <div className="p-4 rounded-[10px] bg-gray-900 text-gray-100 font-mono text-xs space-y-2">
            <div className="flex items-center gap-2 text-[#FAB62D] font-bold">
              <Workflow className="w-4 h-4" />
              <span>Contrato de Integración entre Bloques (Secuencia Resumida):</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              1. <strong>Trámite</strong> inicia Auth Code + PKCE con el IdP OIDC → 2.{" "}
              <strong>IdP OIDC</strong> redirige a vp-oidc-bridge → 3. <strong>BWallet</strong>{" "}
              presenta credencial vía OID4VP → 4. <strong>vp-bridge</strong> valida contra la lista
              de revocación de bb-identity-access → 5. <strong>IdP OIDC</strong> emite JWT final al
              trámite.
            </p>
          </div>
        </div>
      ) : (
        /* Pestaña ADR-005: Reglas Invariantes del Ciclo de Vida */
        <div className="space-y-4">
          <div className="p-4 rounded-[10px] bg-[#F8F9FA] border border-[#E5E7EB] text-xs sm:text-sm text-[#1E1E1E] dark:bg-[#0B0F17] dark:border-gray-800 dark:text-gray-200">
            <h4 className="font-heading font-bold text-base text-blue-950 mb-1 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#0049AE]" />
              Decisión de Arquitectura ADR-005: CredentialLifecycleService
            </h4>
            <p className="leading-relaxed">
              Las credenciales verificables distritales se gobiernan bajo 4 reglas invariantes
              estrictas para garantizar que el ciudadano nunca quede desprotegido ni sufra bloqueos
              durante trámites o renovaciones:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-[12px] bg-white border border-gray-200 shadow-2xs space-y-2 dark:bg-[#111827] dark:border-gray-800">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#CC0E35] text-white flex items-center justify-center font-bold text-xs font-mono dark:bg-[#E11D48]">
                  1
                </span>
                <h5 className="font-heading font-bold text-sm text-text-main dark:text-gray-50">
                  Autorización antes de Oferta
                </h5>
              </div>
              <p className="text-xs text-text-muted leading-relaxed dark:text-gray-400">
                Ninguna oferta de credencial (<code className="font-mono">OID4VCI</code>) puede
                generarse en el emisor sin un registro previo y vigente de{" "}
                <code className="font-mono font-bold text-primary dark:text-[#F43F5E]">IssuanceAuthorization</code> en
                bb-identity-access. Esta autorización cuenta con un TTL de un solo uso (típicamente 5
                minutos).
              </p>
            </div>

            <div className="p-5 rounded-[12px] bg-white border border-gray-200 shadow-2xs space-y-2 dark:bg-[#111827] dark:border-gray-800">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#0049AE] text-white flex items-center justify-center font-bold text-xs font-mono">
                  2
                </span>
                <h5 className="font-heading font-bold text-sm text-text-main dark:text-gray-50">
                  Activación Post-Emisión
                </h5>
              </div>
              <p className="text-xs text-text-muted leading-relaxed dark:text-gray-400">
                La credencial nace en estado <code className="font-mono">pending</code>. Pasa a{" "}
                <code className="font-mono font-bold text-emerald-700 dark:text-emerald-300">active</code> únicamente
                cuando el Autenticador/VC confirma que la billetera móvil descargó e instaló
                exitosamente la credencial (<code className="font-mono">event: issued</code>).
              </p>
            </div>

            <div className="p-5 rounded-[12px] bg-white border border-gray-200 shadow-2xs space-y-2 dark:bg-[#111827] dark:border-gray-800">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#475569] text-white flex items-center justify-center font-bold text-xs font-mono">
                  3
                </span>
                <h5 className="font-heading font-bold text-sm text-text-main dark:text-gray-50">
                  Renovación Segura (operationType=renew)
                </h5>
              </div>
              <p className="text-xs text-text-muted leading-relaxed dark:text-gray-400">
                Durante la renovación, la credencial previa se revoca{" "}
                <strong>únicamente cuando la nueva credencial ha sido emitida y confirmada</strong>.
                Si la sesión se interrumpe o el ciudadano cierra la ventana, la credencial anterior
                sigue activa, previniendo bloqueos.
              </p>
            </div>

            <div className="p-5 rounded-[12px] bg-white border border-gray-200 shadow-2xs space-y-2 dark:bg-[#111827] dark:border-gray-800">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#1E1E1E] text-white flex items-center justify-center font-bold text-xs font-mono dark:bg-gray-100 dark:text-[#1E1E1E]">
                  4
                </span>
                <h5 className="font-heading font-bold text-sm text-text-main dark:text-gray-50">
                  Revocación y Separación en Login
                </h5>
              </div>
              <p className="text-xs text-text-muted leading-relaxed dark:text-gray-400">
                La revocación actualiza inmediatamente la lista de revocación (StatusList2021)
                consultable por el Verifier. En el flujo de login, el Emisor jamás participa: el
                verificador solo consulta la lista pública de revocación, preservando la privacidad.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default C4ArchitectureDiagram;
