"use client";

import {
  Check,
  ChevronRight,
  ExternalLink,
  Info,
  KeyRound,
  Layers,
  Lock,
  Network,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Users,
  X,
  Zap,
} from "lucide-react";
import React, { useState } from "react";

export interface AuthParadigmComparatorProps {
  initialTab?: "paradigmas" | "fronteras";
}

export const AuthParadigmComparator: React.FC<AuthParadigmComparatorProps> = ({
  initialTab = "paradigmas",
}) => {
  const [activeTab, setActiveTab] = useState<"paradigmas" | "fronteras">(initialTab);
  const [selectedParadigm, setSelectedParadigm] = useState<"federada" | "descentralizada">(
    "federada",
  );

  return (
    <div className="w-full max-w-full bg-surface-container-lowest rounded-[15px] border border-surface-container-high shadow-xs font-body dark:bg-[#111827] dark:border-gray-800">
      {/* Encabezado del Componente */}
      <div className="p-5 sm:p-6 bg-surface-container-low border-b border-surface-container-high flex flex-col sm:flex-row sm:items-center justify-between gap-4 dark:bg-[#0F1623] dark:border-gray-800">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-[5px] bg-primary/10 text-primary text-xs font-heading font-bold uppercase tracking-wider dark:text-[#F43F5E]">
              Identidad Distrital · Bogotá Stack
            </span>
            <span className="text-xs text-on-surface-variant font-medium dark:text-gray-400">• Guía 1.7</span>
          </div>
          <h3 className="font-heading font-bold text-lg sm:text-xl text-on-surface dark:text-gray-50">
            Comparador Arquitectónico: Autenticación Federada vs. Descentralizada
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed max-w-3xl dark:text-gray-400">
            Comprende la complementariedad entre el inicio de sesión centralizado (SSO OIDC) y
            la soberanía digital basada en Credenciales Verificables W3C en BWallet para las personas.
          </p>
        </div>

        {/* Selector de Pestañas Principales */}
        <div
          role="tablist"
          aria-label="Vistas del comparador de autenticación"
          className="flex items-center p-1 bg-surface-container-high rounded-[8px] shrink-0 dark:bg-gray-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "paradigmas"}
            onClick={() => setActiveTab("paradigmas")}
            className={`px-3 py-1.5 rounded-[6px] text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === "paradigmas"
                ? "bg-white text-primary shadow-xs dark:bg-[#111827] dark:text-[#F43F5E]"
                : "text-on-surface-variant hover:text-on-surface dark:text-gray-400 dark:hover:text-gray-50"
            }`}
          >
            Paradigmas de Autenticación
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "fronteras"}
            onClick={() => setActiveTab("fronteras")}
            className={`px-3 py-1.5 rounded-[6px] text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === "fronteras"
                ? "bg-white text-primary shadow-xs dark:bg-[#111827] dark:text-[#F43F5E]"
                : "text-on-surface-variant hover:text-on-surface dark:text-gray-400 dark:hover:text-gray-50"
            }`}
          >
            Fronteras de Arquitectura (Tabla 1 y 4)
          </button>
        </div>
      </div>

      {/* PESTAÑA 1: COMPARADOR DE PARADIGMAS */}
      {activeTab === "paradigmas" && (
        <div className="p-5 sm:p-8 space-y-6">
          {/* Selector de Paradigma */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tarjeta 1: Autenticación Federada */}
            <button
              type="button"
              onClick={() => setSelectedParadigm("federada")}
              className={`p-5 rounded-[12px] border text-left transition-all cursor-pointer flex flex-col justify-between ${
                selectedParadigm === "federada"
                  ? "bg-[#F8F9FA] border-[#3366CC] shadow-xs ring-2 ring-[#3366CC]/20 dark:bg-[#0B0F17]"
                  : "bg-surface-container-low border-surface-container-high hover:border-gray-300 dark:bg-[#0F1623] dark:hover:border-gray-700 dark:border-gray-800"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-[8px] bg-tertiary/10 text-tertiary flex items-center justify-center">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-white text-tertiary border border-tertiary/30 dark:bg-[#111827]">
                    OIDC + PKCE S256
                  </span>
                </div>
                <h4 className="font-heading font-bold text-base text-on-surface mb-1 dark:text-gray-50">
                  1. Autenticación Federada (IdP OIDC Distrital)
                </h4>
                <p className="text-xs text-on-surface-variant leading-relaxed dark:text-gray-400">
                  Inicio de sesión único corporativo (SSO). El IdP distrital autentica a la persona y
                  emite un token JWT hacia el trámite consumidor (*Relying Party*).
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200/60 flex items-center justify-between text-xs font-semibold text-tertiary dark:border-gray-800">
                <span>Sesión Web y Upstream Federation</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>

            {/* Tarjeta 2: Autenticación Descentralizada */}
            <button
              type="button"
              onClick={() => setSelectedParadigm("descentralizada")}
              className={`p-5 rounded-[12px] border text-left transition-all cursor-pointer flex flex-col justify-between ${
                selectedParadigm === "descentralizada"
                  ? "bg-[#F8F9FA] border-[#CC0E35] shadow-xs ring-2 ring-[#CC0E35]/20 dark:border-[#F43F5E] dark:bg-[#0B0F17]"
                  : "bg-surface-container-low border-surface-container-high hover:border-gray-300 dark:bg-[#0F1623] dark:hover:border-gray-700 dark:border-gray-800"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-[8px] bg-secondary-container/20 text-[#9E6900] flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-white text-[#9E6900] border border-[#FAB62D]/40 dark:bg-[#111827]">
                    OID4VCI / OID4VP
                  </span>
                </div>
                <h4 className="font-heading font-bold text-base text-on-surface mb-1 dark:text-gray-50">
                  2. Autenticación Descentralizada (W3C / BWallet)
                </h4>
                <p className="text-xs text-on-surface-variant leading-relaxed dark:text-gray-400">
                  Identidad soberana sin contraseñas. La persona custodia credenciales criptográficas
                  en su dispositivo móvil y consiente qué datos compartir por divulgación selectiva.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200/60 flex items-center justify-between text-xs font-semibold text-[#9E6900] dark:border-gray-800">
                <span>Modelo Issuer-Holder-Verifier</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          </div>

          {/* Detalle Profundo del Paradigma Seleccionado */}
          <div className="p-6 rounded-[12px] bg-surface-container-low border border-surface-container-high dark:bg-[#0F1623] dark:border-gray-800">
            {selectedParadigm === "federada" ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-surface-container-high pb-3 dark:border-gray-800">
                  <div>
                    <span className="text-xs font-bold font-heading text-tertiary uppercase">
                      Arquitectura Centralizada Distrital
                    </span>
                    <h5 className="font-heading font-bold text-lg text-on-surface dark:text-gray-50">
                      Single Sign-On Distrital con OpenID Connect (OIDC + PKCE)
                    </h5>
                  </div>
                  <span className="px-2.5 py-1 rounded-[5px] bg-[#EEF4FD] text-tertiary text-xs font-bold border border-tertiary/20 dark:bg-blue-950/35">
                    Recomendado para Sedes Web
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-[8px] bg-white border border-gray-200 space-y-1.5 dark:bg-[#111827] dark:border-gray-800">
                    <span className="font-heading font-bold text-on-surface block dark:text-gray-50">
                      ¿Cómo inicia sesión el ciudadano?
                    </span>
                    <p className="text-on-surface-variant leading-relaxed dark:text-gray-400">
                      El trámite redirige al navegador a la URL de autorización del proveedor OIDC mediante
                      Authorization Code con extensión PKCE (S256). La persona ingresa sus credenciales
                      o valida sesión activa.
                    </p>
                  </div>
                  <div className="p-4 rounded-[8px] bg-white border border-gray-200 space-y-1.5 dark:bg-[#111827] dark:border-gray-800">
                    <span className="font-heading font-bold text-on-surface block dark:text-gray-50">
                      ¿Qué recibe la entidad consumidora?
                    </span>
                    <p className="text-on-surface-variant leading-relaxed dark:text-gray-400">
                      Un `id_token` (JWT firmado) y un `access_token` con claims estándar (`sub`,
                      `document_number`, `given_name`, `email_verified`) emitidos y sellados por la
                      Alcaldía de Bogotá.
                    </p>
                  </div>
                  <div className="p-4 rounded-[8px] bg-white border border-gray-200 space-y-1.5 dark:bg-[#111827] dark:border-gray-800">
                    <span className="font-heading font-bold text-on-surface block dark:text-gray-50">
                      Upstream Federation
                    </span>
                    <p className="text-on-surface-variant leading-relaxed dark:text-gray-400">
                      Permite vincular proveedores de identidad externos (Cédula Digital RNEC,
                      Google Workspace Distrital o pasarelas financieras) sin modificar el código de los
                      trámites.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-[8px] bg-[#EEF4FD] border border-tertiary/30 text-xs text-on-surface flex items-start gap-2.5 dark:bg-blue-950/35 dark:text-gray-50">
                  <Info className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-tertiary font-bold">Puente con BWallet: </strong>
                    El IdP OIDC soporta el proveedor de identidad federado <code>vp-oidc-bridge</code>.
                    Cuando la persona selecciona "Ingresar con BWallet", el proveedor actúa como Verifier
                    intermedio y emite la sesión corporativa normal al trámite.
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-surface-container-high pb-3 dark:border-gray-800">
                  <div>
                    <span className="text-xs font-bold font-heading text-[#9E6900] uppercase">
                      Arquitectura Soberana W3C
                    </span>
                    <h5 className="font-heading font-bold text-lg text-on-surface dark:text-gray-50">
                      Triángulo de Confianza: Issuer (Emisor) · Holder (BWallet) · Verifier (Trámite)
                    </h5>
                  </div>
                  <span className="px-2.5 py-1 rounded-[5px] bg-[#FEF8EA] text-[#9E6900] text-xs font-bold border border-[#FAB62D]/40 dark:bg-amber-950/35">
                    Estándar Acuerdo 001/2026
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-[8px] bg-white border border-gray-200 space-y-1.5 dark:bg-[#111827] dark:border-gray-800">
                    <span className="font-heading font-bold text-on-surface block dark:text-gray-50">
                      1. Emisor (Issuer - Alcaldía / Planeación)
                    </span>
                    <p className="text-on-surface-variant leading-relaxed dark:text-gray-400">
                      Valida los datos contra fuentes autoritativas (RNEC, Sisbén IV, RUNT) y firma
                      criptográficamente la credencial entregándola vía <strong>OID4VCI</strong> mediante
                      código QR o enlace profundo.
                    </p>
                  </div>
                  <div className="p-4 rounded-[8px] bg-white border border-gray-200 space-y-1.5 dark:bg-[#111827] dark:border-gray-800">
                    <span className="font-heading font-bold text-on-surface block dark:text-gray-50">
                      2. Titular (Holder - BWallet en el celular)
                    </span>
                    <p className="text-on-surface-variant leading-relaxed dark:text-gray-400">
                      La persona custodia las llaves privadas en el hardware seguro del dispositivo
                      (WSCD / Secure Enclave). Ninguna entidad tiene copia de las llaves ni rastrea el uso.
                    </p>
                  </div>
                  <div className="p-4 rounded-[8px] bg-white border border-gray-200 space-y-1.5 dark:bg-[#111827] dark:border-gray-800">
                    <span className="font-heading font-bold text-on-surface block dark:text-gray-50">
                      3. Verificador (Verifier - Trámite receptor)
                    </span>
                    <p className="text-on-surface-variant leading-relaxed dark:text-gray-400">
                      Solicita una presentación demostrativa vía <strong>OID4VP</strong>. La persona
                      aprueba selectivamente qué atributos divulgar (ej. solo "Mayor de edad: Sí", sin
                      revelar la fecha de nacimiento).
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-[8px] bg-[#FEF8EA] border border-[#FAB62D]/40 text-xs text-on-surface flex items-start gap-2.5 dark:bg-amber-950/35 dark:text-gray-50">
                  <ShieldCheck className="w-4 h-4 text-[#9E6900] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#9E6900] font-bold">Privacidad por Separación: </strong>
                    Cuando el ciudadano presenta su credencial en una secretaría, el Emisor original no se
                    entera ni registra el momento de la consulta, eliminando el perfilamiento y la
                    correlación centralizada.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PESTAÑA 2: MATRIZ DE FRONTERAS DISTRITALES (TABLAS 1 Y 4) */}
      {activeTab === "fronteras" && (
        <div className="p-5 sm:p-8 space-y-6">
          {/* Explicación de Frontera */}
          <div className="p-4 rounded-[10px] bg-surface-container-low border border-surface-container-high text-xs text-on-surface leading-relaxed dark:bg-[#0F1623] dark:text-gray-50 dark:border-gray-800">
            <h4 className="font-heading font-bold text-sm text-primary mb-1 dark:text-[#F43F5E]">
              Principio Arquitectónico de Frontera de Identidad Distrital:
            </h4>
            <p className="text-on-surface-variant dark:text-gray-400">
              El componente <strong>`bb-identity-access`</strong> actúa como la{" "}
              <strong>autoridad de identidad y del ciclo de vida de credenciales</strong> de la
              Alcaldía de Bogotá No ejecuta directamente las firmas criptográficas de
              emisión ni gestiona las sesiones de usuario finales; delega estas tareas a componentes
              especializados garantizando desacoplamiento y alta cohesión.
            </p>
          </div>

          {/* Tabla de Responsabilidades */}
          <div className="overflow-x-auto border border-gray-200 rounded-[10px] shadow-2xs dark:border-gray-800">
            <table className="w-full text-left text-xs divide-y divide-gray-200 dark:divide-gray-800">
              <thead className="bg-gray-50 text-on-surface font-heading font-bold dark:bg-[#111827] dark:text-gray-50">
                <tr>
                  <th scope="col" className="px-4 py-3 min-w-[220px]">
                    Capacidad / Responsabilidad
                  </th>
                  <th scope="col" className="px-4 py-3 min-w-[240px] bg-primary/5 text-primary dark:text-[#F43F5E]">
                    bb-identity-access (Autoridad Distrital)
                  </th>
                  <th scope="col" className="px-4 py-3 min-w-[240px]">
                    Componente Externo Encargado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white font-body dark:divide-gray-800 dark:bg-[#111827]">
                {/* Fila 1: KYC */}
                <tr className="hover:bg-gray-50/70 transition-colors dark:hover:bg-gray-800">
                  <td className="px-4 py-3.5 font-semibold text-on-surface dark:text-gray-50">
                    Prueba de Identidad y Enrolamiento KYC
                  </td>
                  <td className="px-4 py-3.5 bg-primary/5 text-[#1B7A2E] font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#1B7A2E]" />
                      ✅ Sí: Orquesta captura, Azure DI/Face y consulta ANI (RNEC)
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-on-surface-variant dark:text-gray-400">
                    <span className="inline-flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                      <X className="w-4 h-4 text-red-500" />
                      ❌ ANI y Azure solo proveen APIs de verificación puntual
                    </span>
                  </td>
                </tr>

                {/* Fila 2: Emisión OID4VCI */}
                <tr className="hover:bg-gray-50/70 transition-colors dark:hover:bg-gray-800">
                  <td className="px-4 py-3.5 font-semibold text-on-surface dark:text-gray-50">
                    Emisión y Firma Criptográfica de VC
                  </td>
                  <td className="px-4 py-3.5 bg-primary/5 text-on-surface-variant dark:text-gray-400">
                    <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                      <Check className="w-4 h-4 text-[#1B7A2E]" />
                      Emite autorización previa (<code>IssuanceAuthorization</code>)
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-[#0049AE] font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-tertiary" />
                      <strong>Walt.id Issuer:</strong> Construye la VC, firma con llave distrital y
                      sirve el protocolo OID4VCI
                    </span>
                  </td>
                </tr>

                {/* Fila 3: Custodia de Llaves Móviles */}
                <tr className="hover:bg-gray-50/70 transition-colors dark:hover:bg-gray-800">
                  <td className="px-4 py-3.5 font-semibold text-on-surface dark:text-gray-50">
                    Custodia de Llaves del Titular
                  </td>
                  <td className="px-4 py-3.5 bg-primary/5 text-red-600 font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <X className="w-4 h-4 text-red-500" />
                      ❌ Cero posesión de llaves privadas de las personas
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-on-surface-variant font-semibold dark:text-gray-400">
                    <span className="inline-flex items-center gap-1.5 text-on-surface dark:text-gray-50">
                      <Smartphone className="w-4 h-4 text-[#FAB62D]" />
                      <strong>BWallet Móvil:</strong> Almacena en Secure Enclave / WSCD bajo biometría
                      del celular
                    </span>
                  </td>
                </tr>

                {/* Fila 4: Sesión SSO Web */}
                <tr className="hover:bg-gray-50/70 transition-colors dark:hover:bg-gray-800">
                  <td className="px-4 py-3.5 font-semibold text-on-surface dark:text-gray-50">
                    Gestión de Sesiones Web y Tokens JWT
                  </td>
                  <td className="px-4 py-3.5 bg-primary/5 text-on-surface-variant dark:text-gray-400">
                    <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                      <X className="w-4 h-4 text-red-500" />
                      No administra cookies de sesión de trámites
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-tertiary font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <KeyRound className="w-4 h-4 text-tertiary" />
                      <strong>IdP OIDC Distrital:</strong> Gestiona ciclo de vida de sesiones SSO y tokens
                      OIDC
                    </span>
                  </td>
                </tr>

                {/* Fila 5: Revocación */}
                <tr className="hover:bg-gray-50/70 transition-colors dark:hover:bg-gray-800">
                  <td className="px-4 py-3.5 font-semibold text-on-surface dark:text-gray-50">
                    Estado Autoritativo de Revocación
                  </td>
                  <td className="px-4 py-3.5 bg-primary/5 text-[#1B7A2E] font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#1B7A2E]" />
                      ✅ Sí: Fuente autoritativa (Bitstring / Lista pública)
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-on-surface-variant dark:text-gray-400">
                    <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                      El Verifier consulta la URL expuesta por bb-identity-access
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthParadigmComparator;
