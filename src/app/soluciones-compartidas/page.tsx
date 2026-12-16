import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Soluciones Compartidas | Alcaldía de Bogotá",
  description:
    "Soluciones Compartidas de la Alcaldía de Bogotá estructuradas en tres pilares: SDK de Interoperabilidad, Building Blocks y Autenticación.",
};

const BUILDING_BLOCKS = [
  {
    code: "bb-payment",
    name: "Pagos Distritales (B-Pay)",
    description:
      "Pasarela unificada de recaudo PSE, tarjetas y conciliación contable para trámites de la Alcaldía de Bogotá.",
    href: "/soluciones-compartidas/bb-payment",
    endpoint: "POST /api/v1/pagos/iniciar",
  },
  {
    code: "bb-messaging",
    name: "Notificaciones Multicanal",
    description:
      "Despacho transaccional vía SMS, mensajería instantánea y correo certificado con acuse de recibo.",
    href: "/soluciones-compartidas/bb-messaging",
    endpoint: "POST /api/v1/notificaciones/enviar",
  },
  {
    code: "bb-consent",
    name: "Consentimiento y Datos",
    description:
      "Captura, auditoría y revocación de autorizaciones de datos personales bajo la Ley 1581 de 2012.",
    href: "/soluciones-compartidas/bb-consent",
    endpoint: "POST /api/v1/consentimientos",
  },
];

const SDK_FEATURES = [
  {
    label: "Paquetes oficiales (v1.0.0)",
    value: "@sgab-bb-interop/* (core, auth, rest, soap, xroad, server)",
  },
  {
    label: "Protocolos soportados",
    value: "REST/HTTP (OAS 3.1), SOAP 1.1/1.2 (WS-Security) y X-Road v6 (firma RSA)",
  },
  {
    label: "Seguridad y trazabilidad",
    value: "OAuth 2.0 / OIDC (JWKS), HTTPS/TLS obligatorio y X-Correlation-Id",
  },
  {
    label: "Calidad verificada",
    value: "311 pruebas aprobadas (cobertura >= 80%) · GovStack Compliant",
  },
];

const AUTH_PILLARS = [
  {
    title: "Autenticación Descentralizada (Credenciales Verificables)",
    description:
      "Emisión y verificación criptográfica de Credenciales Verificables W3C en la billetera digital del ciudadano con divulgación selectiva y privacidad por diseño.",
  },
  {
    title: "Autenticación Federada (SSO OIDC + PKCE)",
    description:
      "Inicio de sesión único para portales y servicios transaccionales de la Alcaldía de Bogotá mediante OpenID Connect, OAuth 2.0 + PKCE y niveles de aseguramiento.",
  },
];

export default function SolucionesCompartidasPage() {
  return (
    <div className="min-h-screen w-full max-w-full bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      {/* Breadcrumb */}
      <div className="w-full border-b border-[#E5E7EB] bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8 dark:text-gray-400">
          <Link href="/" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E] dark:text-gray-50">
            Soluciones Compartidas
          </span>
        </div>
      </div>

      {/* Hero */}
      <section className="w-full border-b border-[#E5E7EB] bg-white py-14 sm:py-16 dark:border-gray-800 dark:bg-[#0B0F17]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="break-words font-mono text-xs font-semibold tracking-wide text-[#CC0E35] uppercase dark:text-[#F43F5E]">
            OpenAPI 3.1 · https://api.alcaldiabogota.gov.co
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
            Soluciones Compartidas
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Componentes reutilizables y estándares de integración de la Alcaldía de Bogotá
            organizados en tres pilares: <strong>SDK de Interoperabilidad</strong>,{" "}
            <strong>Building Blocks</strong> y <strong>Autenticación</strong>.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#sdk"
              className="inline-flex min-h-[44px] items-center rounded-[5px] bg-[#CC0E35] px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#A60B2B] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
            >
              1. SDK de Interoperabilidad
            </a>
            <a
              href="#building-blocks"
              className="inline-flex min-h-[44px] items-center rounded-[5px] border border-[#E5E7EB] bg-white px-5 py-2.5 font-heading text-sm font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
            >
              2. Building Blocks
            </a>
            <a
              href="#autenticacion"
              className="inline-flex min-h-[44px] items-center rounded-[5px] border border-[#E5E7EB] bg-white px-5 py-2.5 font-heading text-sm font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
            >
              3. Autenticación
            </a>
          </div>
        </div>
      </section>

      {/* Pilar 1: SDK de Interoperabilidad */}
      <section
        id="sdk"
        aria-labelledby="pilar-sdk"
        className="w-full scroll-mt-24 border-b border-[#E5E7EB] bg-[#F8F9FA] py-14 dark:border-gray-800 dark:bg-[#0F1623]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-4 sm:flex-row sm:items-end dark:border-gray-800">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                Pilar 1
              </p>
              <h2
                id="pilar-sdk"
                className="mt-1 font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50"
              >
                SDK de Interoperabilidad
              </h2>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                SDK modular (@sgab-bb-interop/*) alineado con GovStack para estandarizar el
                intercambio seguro, trazable y resiliente entre entidades distritales y servicios
                nacionales en beneficio de la ciudadanía.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/soluciones-compartidas/sdk-interop"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#A60B2B] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
              >
                <span>Abrir documentación SDK</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/soluciones-compartidas/apis"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-white px-4 py-2 font-heading text-xs font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
              >
                <span>Directorio de APIs</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SDK_FEATURES.map((feat, idx) => (
              <ScrollReveal key={feat.label} delayMs={idx * 55} className="flex">
                <div className="w-full min-w-0 rounded-[8px] border border-[#E5E7EB] bg-white p-5 dark:border-gray-800 dark:bg-[#111827]">
                  <p className="font-mono text-xs font-semibold text-gray-500 uppercase dark:text-gray-400">
                    {feat.label}
                  </p>
                  <p className="mt-1.5 break-words text-sm font-medium text-[#1E1E1E] dark:text-gray-50">
                    {feat.value}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pilar 2: Building Blocks */}
      <section
        id="building-blocks"
        aria-labelledby="pilar-bb"
        className="w-full scroll-mt-24 border-b border-[#E5E7EB] bg-white py-14 dark:border-gray-800 dark:bg-[#0B0F17]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-8 border-b border-[#E5E7EB] pb-4 dark:border-gray-800">
            <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
              Pilar 2
            </p>
            <h2
              id="pilar-bb"
              className="mt-1 font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50"
            >
              Building Blocks
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Módulos transversales listos para integrar pagos, notificaciones y gestión de
              consentimiento sin desarrollos duplicados.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {BUILDING_BLOCKS.map((bb, idx) => (
              <ScrollReveal key={bb.code} delayMs={idx * 65} className="flex">
                <div className="flex w-full min-w-0 flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-6 dark:border-gray-800 dark:bg-[#111827]">
                  <div>
                    <span className="font-mono text-xs font-semibold text-gray-500 dark:text-gray-400">
                      {bb.code}
                    </span>
                    <h3 className="mt-1 font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
                      {bb.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {bb.description}
                    </p>
                    <p className="mt-4 overflow-x-auto rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1.5 font-mono text-xs text-[#1E1E1E] dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-200">
                      {bb.endpoint}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E5E7EB] pt-4 dark:border-gray-800">
                    <Link
                      href={bb.href}
                      className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#CC0E35] hover:underline dark:text-[#F43F5E]"
                    >
                      <span>Ver especificación</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pilar 3: Autenticación */}
      <section
        id="autenticacion"
        aria-labelledby="pilar-auth"
        className="w-full scroll-mt-24 bg-[#F8F9FA] py-14 dark:bg-[#0F1623]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-4 sm:flex-row sm:items-end dark:border-gray-800">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                Pilar 3
              </p>
              <h2
                id="pilar-auth"
                className="mt-1 font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50"
              >
                Autenticación
              </h2>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Esquema dual de identidad digital de la Alcaldía de Bogotá: autenticación
                descentralizada con credenciales verificables y autenticación federada.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/soluciones-compartidas/autenticacion-cv"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#A60B2B] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
              >
                <span>Guía de Credenciales Verificables</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/soluciones-compartidas/autenticacion"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-white px-4 py-2 font-heading text-xs font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
              >
                <span>Ver API de Autenticación</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/guias-de-vinculacion/autenticacion"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-white px-4 py-2 font-heading text-xs font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
              >
                <span>Guía de vinculación</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {AUTH_PILLARS.map((item, idx) => (
              <ScrollReveal key={item.title} delayMs={idx * 70} className="flex">
                <div className="w-full min-w-0 rounded-[8px] border border-[#E5E7EB] bg-white p-6 dark:border-gray-800 dark:bg-[#111827]">
                  <h3 className="font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
