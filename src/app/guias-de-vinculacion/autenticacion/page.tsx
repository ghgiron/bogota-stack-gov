import { GuideTocAside, type TocItem } from "@/components/guias/GuideTocAside";
import { GuidesSidebarNav } from "@/components/guias/GuidesSidebarNav";
import { AuthJsonViewerTabs } from "@/components/guias/identity/AuthJsonViewerTabs";
import Kyc4StepsWizard from "@/components/guias/identity/Kyc4StepsWizard";
import { WalletFlowDiagram } from "@/components/guias/identity/WalletFlowDiagram";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getGuiaBySlug, getGuias } from "@/lib/firebase/db";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guía 1.5: Vinculación de Autenticación y Credenciales Verificables | Bogotá Stack",
  description:
    "Especificación técnica de la Alcaldía de Bogotá para autenticación federada OIDC + PKCE, credenciales verificables W3C y protección de datos de la ciudadanía.",
};

const TOC_ITEMS: TocItem[] = [
  { id: "paradigmas-identidad", label: "Esquemas de identidad" },
  { id: "enrolamiento-kyc", label: "Verificación en 4 pasos" },
  { id: "billetera-digital", label: "Billetera digital" },
  { id: "integracion-codigo", label: "Integración técnica" },
  { id: "privacidad-datos", label: "Tratamiento de datos" },
];

const PARADIGM_ROWS = [
  {
    criterion: "Custodia de credenciales",
    federated: "Proveedor de identidad federado de la Alcaldía de Bogotá.",
    decentralized: "Billetera Digital en el dispositivo móvil de la ciudadanía.",
  },
  {
    criterion: "Estándar de protocolo",
    federated: "OpenID Connect 1.0 y OAuth 2.0 con PKCE (S256).",
    decentralized: "W3C Verifiable Credentials (OID4VCI y OID4VP).",
  },
  {
    criterion: "Privacidad y trazabilidad",
    federated: "Sesión única transversal para portales transaccionales.",
    decentralized: "Divulgación selectiva de atributos sin rastreo centralizado.",
  },
  {
    criterion: "Casos de uso principales",
    federated: "Trámites web de alta concurrencia y recaudo tributario.",
    decentralized: "Portación de certificados, subsidios y acreditaciones instantáneas.",
  },
];

const DATA_GOVERNANCE_ROWS = [
  {
    asset: "Imágenes de documento de identidad",
    retention: "No se almacena",
    policy: "Procesamiento efímero y purga inmediata al concluir la sesión de validación.",
  },
  {
    asset: "Prueba biométrica facial en vivo",
    retention: "No se almacena",
    policy: "Verificación en memoria volátil sin retención para entrenamiento de modelos.",
  },
  {
    asset: "Respuesta de cotejo registral",
    retention: "No se almacena",
    policy: "Validación transitoria en memoria sin persistencia en bases sectoriales.",
  },
  {
    asset: "Identificador seudonimizado (identityHash)",
    retention: "Persistente cifrado",
    policy: "Control de sesión y revocación sin posibilidad de revertir al número de documento.",
  },
];

export default async function GuiaAutenticacionPage() {
  const [cmsGuia, allGuias] = await Promise.all([
    getGuiaBySlug("autenticacion"),
    getGuias({ status: "Publicado" }),
  ]);

  if (cmsGuia && cmsGuia.estado !== "Publicado" && cmsGuia.status !== "Publicado") {
    notFound();
  }

  const prevGuide = allGuias.find((g) => g.slug === "interoperabilidad" || g.number === "1.4");
  const nextGuide = allGuias.find((g) => g.slug === "bb-adopcion" || g.number === "1.6");

  return (
    <div className="min-h-screen w-full bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8 dark:text-gray-400">
          <Link href="/" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/guias-de-vinculacion" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Guías de Vinculación
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E] dark:text-gray-50">1.5 Vinculación de Autenticación</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <GuidesSidebarNav activeGuideSlug="autenticacion" guides={allGuias} />

          <article className="min-w-0 flex-1 space-y-10">
            <header className="border-b border-[#E5E7EB] pb-6 dark:border-gray-800">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">Guía 1.5</p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
                Vinculación de Autenticación y Credenciales Verificables
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
                Estándar técnico del bloque <code className="font-mono text-xs">bb-identity-access</code>{" "}
                de la Alcaldía de Bogotá para articular el inicio de sesión único distrital (OIDC +
                PKCE) y las credenciales verificables W3C custodiadas por la ciudadanía.
              </p>
            </header>

            <section id="paradigmas-identidad" tabIndex={-1} className="scroll-mt-28 space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                1. Esquemas complementarios de identidad distrital
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                La Alcaldía de Bogotá combina la autenticación federada para portales web con
                credenciales verificables descentralizadas para proteger la privacidad de la
                ciudadanía.
              </p>

              <div
                tabIndex={0}
                role="region"
                aria-label="Esquemas complementarios de identidad distrital"
                className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827]"
              >
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                      <th scope="col" className="w-48 px-4 py-3">
                        Criterio
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Federada (OIDC)
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Credenciales Verificables (W3C)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-[#111827]">
                    {PARADIGM_ROWS.map((row) => (
                      <tr key={row.criterion} className="align-top">
                        <th scope="row" className="px-4 py-3 font-medium text-[#1E1E1E] dark:text-gray-50">
                          {row.criterion}
                        </th>
                        <td className="px-4 py-3 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                          {row.federated}
                        </td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                          {row.decentralized}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <ScrollReveal>
            <section
              id="enrolamiento-kyc"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                2. Verificación de identidad en cuatro pasos
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Flujo estandarizado de captura documental, prueba de vida facial y cotejo registral
                con emisión de identificador seudonimizado.
              </p>
              <Kyc4StepsWizard />
            </section>
            </ScrollReveal>

            <ScrollReveal>
            <section
              id="billetera-digital"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                3. Emisión y presentación con Billetera Digital
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Flujo de extremo a extremo para emitir credenciales firmadas (OID4VCI), custodiarlas
                en la Billetera Digital de la ciudadanía y verificarlas instantáneamente en trámites
                (OID4VP).
              </p>
              <WalletFlowDiagram />
            </section>
            </ScrollReveal>

            <ScrollReveal>
            <section
              id="integracion-codigo"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                4. Integración técnica para desarrolladores
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Contratos JSON de referencia para iniciar la oferta de credenciales, solicitar
                presentaciones con divulgación selectiva y procesar el callback de verificación.
              </p>
              <AuthJsonViewerTabs />
            </section>
            </ScrollReveal>

            <ScrollReveal>
            <section
              id="privacidad-datos"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                5. Privacidad por diseño y tratamiento de datos
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Cumplimiento estricto de la Ley Estatutaria 1581 de 2012 mediante purga automática
                de insumos biométricos y seudonimización irreversible.
              </p>

              <div
                tabIndex={0}
                role="region"
                aria-label="Política de retención y tratamiento de datos"
                className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827]"
              >
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                      <th scope="col" className="w-56 px-4 py-3">
                        Activo Evaluado
                      </th>
                      <th scope="col" className="w-40 px-4 py-3">
                        Retención
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Política Técnica
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-[#111827]">
                    {DATA_GOVERNANCE_ROWS.map((row) => (
                      <tr key={row.asset} className="align-top">
                        <th scope="row" className="px-4 py-3 font-medium text-[#1E1E1E] dark:text-gray-50">
                          {row.asset}
                        </th>
                        <td className="px-4 py-3 font-mono text-xs text-gray-700 dark:text-gray-300">
                          {row.retention}
                        </td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                          {row.policy}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            </ScrollReveal>

            <nav
              aria-label="Navegación secuencial entre guías"
              className="grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2 dark:border-gray-800"
            >
              {prevGuide ? (
                <Link
                  href={`/guias-de-vinculacion/${prevGuide.slug}`}
                  className="flex items-center gap-3 rounded-[6px] border border-[#E5E7EB] p-4 transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:hover:bg-gray-800"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-gray-500 uppercase dark:text-gray-400">Anterior</span>
                    <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E] dark:text-gray-50">
                      {prevGuide.numeroIdentificador || prevGuide.number}{" "}
                      {prevGuide.titulo || prevGuide.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextGuide ? (
                <Link
                  href={`/guias-de-vinculacion/${nextGuide.slug}`}
                  className="flex items-center justify-between gap-3 rounded-[6px] border border-[#E5E7EB] p-4 text-right transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:hover:bg-gray-800"
                >
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] text-gray-500 uppercase dark:text-gray-400">Siguiente</span>
                    <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E] dark:text-gray-50">
                      {nextGuide.numeroIdentificador || nextGuide.number}{" "}
                      {nextGuide.titulo || nextGuide.title}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400" aria-hidden="true" />
                </Link>
              ) : (
                <div />
              )}
            </nav>
          </article>

          <GuideTocAside items={TOC_ITEMS} />
        </div>
      </div>
    </div>
  );
}
