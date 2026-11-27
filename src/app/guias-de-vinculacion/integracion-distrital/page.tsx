import { GuideTocAside, type TocItem } from "@/components/guias/GuideTocAside";
import { GuidesSidebarNav } from "@/components/guias/GuidesSidebarNav";
import MaturityMatrixTable from "@/components/guias/MaturityMatrixTable";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getGuiaBySlug, getGuias } from "@/lib/firebase/db";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guía 1.1: Integración Distrital al Portal Transaccional | Bogotá Stack",
  description:
    "Niveles de madurez distrital y momentos de experiencia en el Portal Transaccional de la Alcaldía de Bogotá.",
};

const TOC_ITEMS: TocItem[] = [
  { id: "niveles-madurez", label: "Niveles de madurez" },
  { id: "momentos-experiencia", label: "Momentos de experiencia" },
];

const EXPERIENCE_MOMENTS = [
  {
    code: "0",
    title: "Conozco",
    stage: "Acceso público sin registro",
    description:
      "La ciudadanía consulta requisitos, tarifas, plazos reales y canales disponibles antes de iniciar el trámite.",
  },
  {
    code: "1",
    title: "Preparo",
    stage: "Alistamiento y sesión única",
    description:
      "Validación automática de prerrequisitos mediante interoperabilidad e inicio de sesión federado distrital.",
  },
  {
    code: "2",
    title: "Hago mi solicitud",
    stage: "Flujo transaccional",
    description:
      "Captura únicamente de datos nuevos bajo el principio de una sola vez, paso a paso y con pago en línea si aplica.",
  },
  {
    code: "3",
    title: "Gestiono",
    stage: "Seguimiento y avisos",
    description:
      "Consulta del avance por número de radicado, subsanación de observaciones y notificaciones multicanal.",
  },
  {
    code: "4",
    title: "Respuesta",
    stage: "Entrega y cierre",
    description:
      "Descarga del acto o certificado firmado digitalmente, depósito en Carpeta de la Ciudadanía y evaluación del servicio.",
  },
];

export default async function GuiaIntegracionDistritalPage() {
  const [cmsGuia, allGuias] = await Promise.all([
    getGuiaBySlug("integracion-distrital"),
    getGuias({ status: "Publicado" }),
  ]);

  if (cmsGuia && cmsGuia.estado !== "Publicado" && cmsGuia.status !== "Publicado") {
    notFound();
  }

  const nextGuide = allGuias.find((g) => g.slug === "diseno-y-usabilidad" || g.number === "1.2");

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
          <span className="font-medium text-[#1E1E1E] dark:text-gray-50">
            1.1 {cmsGuia?.titulo || "Integración Distrital al Portal Transaccional"}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <GuidesSidebarNav activeGuideSlug="integracion-distrital" guides={allGuias} />

          <article className="min-w-0 flex-1 space-y-12">
            <header className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                Guía {cmsGuia?.numeroIdentificador || "1.1"} · Alcaldía de Bogotá
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
                {cmsGuia?.titulo || "Guía de Integración Distrital al Portal Transaccional"}
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
                {cmsGuia?.resumenEjecutivo ||
                  "Marco de madurez técnica y modelo de momentos de experiencia de la Alcaldía de Bogotá para homologar trámites orientados a la ciudadanía."}
              </p>
            </header>

            {/* Bloque 1: Niveles de Madurez Distrital (Pestañas interactivas, cero scroll horizontal) */}
            <section id="niveles-madurez" tabIndex={-1} className="scroll-mt-28 space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                1. Niveles de Madurez Distrital (Niveles 1 a 4)
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Selecciona un nivel para revisar las cinco dimensiones técnicas y operativas
                requeridas en el proceso de vinculación de cada servicio digital.
              </p>
              <ScrollReveal>
                <MaturityMatrixTable />
              </ScrollReveal>
            </section>

            {/* Bloque 2: Momentos de Experiencia en el Portal Transaccional */}
            <ScrollReveal>
              <section
                id="momentos-experiencia"
                tabIndex={-1}
                className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
              >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                2. Momentos de Experiencia en el Portal Transaccional
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Todo servicio vinculado organiza el recorrido de la ciudadanía en cinco momentos
                consecutivos y predecibles, desde la consulta previa hasta el cierre del trámite.
              </p>

              <div
                tabIndex={0}
                role="region"
                aria-label="Momentos de experiencia en el Portal Transaccional"
                className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827]"
              >
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                      <th scope="col" className="w-40 px-4 py-3">
                        Momento
                      </th>
                      <th scope="col" className="w-48 px-4 py-3">
                        Etapa
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Alcance para la ciudadanía
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-[#111827]">
                    {EXPERIENCE_MOMENTS.map((item) => (
                      <tr key={item.code} className="align-top">
                        <th scope="row" className="px-4 py-3 font-medium text-[#1E1E1E] dark:text-gray-50">
                          <span className="mr-1.5 font-mono text-xs text-[#CC0E35] dark:text-[#F43F5E]">
                            {item.code}.
                          </span>
                          {item.title}
                        </th>
                        <td className="px-4 py-3 text-xs text-gray-600 dark:text-gray-400">{item.stage}</td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                          {item.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            </ScrollReveal>

            <ScrollReveal delayMs={50}>
              <nav
              aria-label="Navegación secuencial entre guías"
              className="grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2 dark:border-gray-800"
            >
              <Link
                href="/guias-de-vinculacion"
                className="flex items-center gap-3 rounded-[6px] border border-[#E5E7EB] p-4 transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:hover:bg-gray-800"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-[11px] text-gray-500 uppercase dark:text-gray-400">Anterior</span>
                  <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E] dark:text-gray-50">
                    1.0 Guías de Vinculación al Portal Transaccional
                  </span>
                </div>
              </Link>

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
            </ScrollReveal>
          </article>

          <GuideTocAside items={TOC_ITEMS} />
        </div>
      </div>
    </div>
  );
}
