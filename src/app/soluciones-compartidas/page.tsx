import { ApiReferenceSidebar } from "@/components/api-reference/ApiReferenceSidebar";
import { CromaApiCodePanel } from "@/components/api-reference/CromaApiCodePanel";
import { listarApis } from "@/lib/actions/cms";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Soluciones Compartidas y Referencia de APIs | Alcaldía de Bogotá",
  description:
    "Catálogo de capacidades técnicas compartidas y referencia de APIs REST bajo OpenAPI 3.1 de la Alcaldía de Bogotá para servicios dirigidos a la ciudadanía.",
};

const COMPLEMENTARY_CAPABILITIES = [
  {
    code: "bb-payment",
    name: "Pagos Distritales",
    scope:
      "Recaudo electrónico unificado con soporte PSE, medios digitales y conciliación automática.",
    href: "/soluciones-compartidas/bb-payment",
  },
  {
    code: "bb-messaging",
    name: "Notificaciones Multicanal",
    scope:
      "Envío transaccional de SMS, mensajería verificada y correo electrónico certificado para avisos a la ciudadanía.",
    href: "/soluciones-compartidas/bb-messaging",
  },
  {
    code: "bb-pki",
    name: "Firma Digital y Estampado",
    scope:
      "Firma electrónica X.509 PAdES y sellado cronológico RFC 3161 para certificados y actos oficiales.",
    href: "/soluciones-compartidas/bb-pki",
  },
  {
    code: "bb-consent",
    name: "Consentimiento de Datos",
    scope:
      "Registro auditable de autorizaciones de tratamiento de datos personales y derechos ARCO bajo la Ley 1581.",
    href: "/soluciones-compartidas/bb-consent",
  },
  {
    code: "bb-identity-access",
    name: "Autenticación Federada y Credenciales W3C",
    scope:
      "Inicio de sesión único OIDC + PKCE y credenciales verificables custodiadas por la ciudadanía.",
    href: "/soluciones-compartidas/autenticacion",
  },
  {
    code: "@bogota/interop-sdk",
    name: "SDK Distrital de Interoperabilidad",
    scope:
      "Cliente tipado oficial con gestión estandarizada de certificados mTLS y cabeceras de idempotencia.",
    href: "/soluciones-compartidas/sdk-interop",
  },
];

export default async function SolucionesCompartidasPage() {
  const apisPublicadas = await listarApis({ estado: "Publicado" });
  const featuredApi =
    apisPublicadas.find((a) => a.slug === "bb-payment") ?? apisPublicadas[0] ?? null;

  return (
    <div className="min-h-screen w-full bg-white text-[#1E1E1E]">
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA]">
        <div className="mx-auto flex max-w-[1380px] items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-[#CC0E35]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E]">Soluciones Compartidas</span>
        </div>
      </div>

      {/* Layout de 3 Columnas sincronizado con apis_distritales */}
      <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          {/* Columna Izquierda: Árbol de endpoints por categoría */}
          <ApiReferenceSidebar apis={apisPublicadas} activeSlug="catalogo" />

          {/* Columna Central: Catálogo de APIs en vivo + Capacidades Transversales */}
          <article className="min-w-0 flex-1 space-y-12">
            <header className="border-b border-[#E5E7EB] pb-8">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase">
                OpenAPI 3.1 · https://api.alcaldiabogota.co
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl">
                Soluciones Compartidas y Referencia de APIs
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
                Capacidades técnicas reutilizables y contratos REST publicados por la Alcaldía de
                Bogotá para integrar pagos, identidad, notificaciones, firma digital e
                interoperabilidad en servicios dirigidos a la ciudadanía.
              </p>
            </header>

            {/* 1. Referencia de APIs publicadas desde Firestore */}
            <section aria-labelledby="heading-apis-cms" className="space-y-4">
              <div>
                <h2
                  id="heading-apis-cms"
                  className="font-heading text-2xl font-bold text-[#1E1E1E]"
                >
                  1. Endpoints publicados ({apisPublicadas.length})
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Selecciona cualquier servicio para inspeccionar parámetros del request, códigos de
                  respuesta HTTP y ejemplos interactivos en cURL y JSON.
                </p>
              </div>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="heading-apis-cms"
                className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white"
              >
                <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
                      <th scope="col" className="px-4 py-3">
                        Servicio
                      </th>
                      <th scope="col" className="w-36 px-4 py-3">
                        Categoría
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Endpoint
                      </th>
                      <th scope="col" className="w-28 px-4 py-3 text-right">
                        Referencia
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {apisPublicadas.map((api) => (
                      <tr key={api.id} className="align-top hover:bg-[#F8F9FA]">
                        <th scope="row" className="px-4 py-3.5 font-medium text-[#1E1E1E]">
                          <span className="block">{api.nombreServicio}</span>
                          <span className="mt-0.5 block font-normal text-xs text-gray-600">
                            {api.descripcion}
                          </span>
                        </th>
                        <td className="px-4 py-3.5 text-xs text-gray-600 whitespace-nowrap">
                          {api.categoria}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-[#1E1E1E] whitespace-nowrap">
                          <span className="mr-1.5 rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-1.5 py-0.5 font-bold uppercase">
                            {api.metodo}
                          </span>
                          {api.endpoint}
                        </td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          <Link
                            href={`/soluciones-compartidas/${api.slug}`}
                            className="inline-flex items-center gap-1 font-heading text-xs font-semibold text-[#CC0E35] hover:underline"
                          >
                            <span>Explorar</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 2. Fichas de Capacidades Transversales */}
            <section
              aria-labelledby="heading-capacidades"
              className="space-y-4 border-t border-[#E5E7EB] pt-10"
            >
              <div>
                <h2
                  id="heading-capacidades"
                  className="font-heading text-2xl font-bold text-[#1E1E1E]"
                >
                  2. Fichas de capacidades y herramientas transversales
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Documentación funcional, acuerdos de servicio y clientes oficiales mantenidos por
                  la Alcaldía de Bogotá.
                </p>
              </div>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="heading-capacidades"
                className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white"
              >
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
                      <th scope="col" className="w-44 px-4 py-3">
                        Módulo
                      </th>
                      <th scope="col" className="w-56 px-4 py-3">
                        Capacidad
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Alcance
                      </th>
                      <th scope="col" className="w-24 px-4 py-3 text-right">
                        Guía
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {COMPLEMENTARY_CAPABILITIES.map((cap) => (
                      <tr key={cap.code} className="align-top hover:bg-[#F8F9FA]">
                        <td className="px-4 py-3.5 font-mono text-xs text-gray-600">{cap.code}</td>
                        <th scope="row" className="px-4 py-3.5 font-medium text-[#1E1E1E]">
                          {cap.name}
                        </th>
                        <td className="px-4 py-3.5 text-xs leading-relaxed text-gray-600">
                          {cap.scope}
                        </td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          <Link
                            href={cap.href}
                            className="font-heading text-xs font-semibold text-[#CC0E35] hover:underline"
                          >
                            Abrir →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </article>

          {/* Columna Derecha: Vista Rápida de Código Estilo Croma */}
          {featuredApi && <CromaApiCodePanel api={featuredApi} showDetailLink />}
        </div>
      </div>
    </div>
  );
}
