import { GuideTocAside, type TocItem } from "@/components/guias/GuideTocAside";
import { GuidesSidebarNav } from "@/components/guias/GuidesSidebarNav";
import IaiFormulaBox from "@/components/guias/IaiFormulaBox";
import MaturityMatrixTable from "@/components/guias/MaturityMatrixTable";
import { getGuiaBySlug, getGuias } from "@/lib/firebase/db";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guía 1.1: Integración Distrital al Portal Transaccional | Bogotá Stack",
  description:
    "Niveles de madurez distrital, Índice de Adopción e Integración (IAI) y momentos de experiencia en el Portal Transaccional de la Alcaldía de Bogotá.",
};

const TOC_ITEMS: TocItem[] = [
  { id: "niveles-madurez", label: "Niveles de madurez" },
  { id: "indice-iai", label: "Índice de Adopción (IAI)" },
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
    <div className="min-h-screen w-full bg-white text-[#1E1E1E]">
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-[#CC0E35]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/guias-de-vinculacion" className="hover:text-[#CC0E35]">
            Guías de Vinculación
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E]">
            1.1 {cmsGuia?.titulo || "Integración Distrital al Portal Transaccional"}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <GuidesSidebarNav activeGuideSlug="integracion-distrital" guides={allGuias} />

          <article className="min-w-0 flex-1 space-y-12">
            <header className="border-b border-[#E5E7EB] pb-8">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase">
                Guía {cmsGuia?.numeroIdentificador || "1.1"} · Alcaldía de Bogotá
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl">
                {cmsGuia?.titulo || "Guía de Integración Distrital al Portal Transaccional"}
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
                {cmsGuia?.resumenEjecutivo ||
                  "Marco de madurez técnica, criterios de evaluación del Índice de Adopción e Integración (IAI) y modelo de momentos de experiencia de la Alcaldía de Bogotá para homologar trámites orientados a la ciudadanía."}
              </p>
            </header>

            {/* Bloque 1: Niveles de Madurez Distrital (Pestañas interactivas, cero scroll horizontal) */}
            <section id="niveles-madurez" tabIndex={-1} className="scroll-mt-28 space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E]">
                1. Niveles de Madurez Distrital (Niveles 1 a 4)
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600">
                Selecciona un nivel para revisar las cinco dimensiones técnicas y operativas
                requeridas en el proceso de vinculación de cada servicio digital.
              </p>
              <MaturityMatrixTable />
            </section>

            {/* Bloque 2: Índice de Adopción e Integración (IAI) */}
            <section
              id="indice-iai"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E]">
                2. Índice de Adopción e Integración (IAI)
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600">
                Instrumento cuantitativo con el que la Alcaldía de Bogotá mide la adopción de
                capacidades compartidas, interoperabilidad y experiencia accesible por entidad.
              </p>
              <IaiFormulaBox />
            </section>

            {/* Bloque 3: Momentos de Experiencia en el Portal Transaccional */}
            <section
              id="momentos-experiencia"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E]">
                3. Momentos de Experiencia en el Portal Transaccional
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600">
                Todo servicio vinculado organiza el recorrido de la ciudadanía en cinco momentos
                consecutivos y predecibles, desde la consulta previa hasta el cierre del trámite.
              </p>

              <div
                tabIndex={0}
                role="region"
                aria-label="Momentos de experiencia en el Portal Transaccional"
                className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white"
              >
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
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
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {EXPERIENCE_MOMENTS.map((item) => (
                      <tr key={item.code} className="align-top">
                        <th scope="row" className="px-4 py-3 font-medium text-[#1E1E1E]">
                          <span className="mr-1.5 font-mono text-xs text-[#CC0E35]">
                            {item.code}.
                          </span>
                          {item.title}
                        </th>
                        <td className="px-4 py-3 text-xs text-gray-600">{item.stage}</td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-gray-600">
                          {item.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <nav
              aria-label="Navegación secuencial entre guías"
              className="grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2"
            >
              <Link
                href="/guias-de-vinculacion"
                className="flex items-center gap-3 rounded-[6px] border border-[#E5E7EB] p-4 transition-colors hover:bg-[#F8F9FA]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-[11px] text-gray-500 uppercase">Anterior</span>
                  <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E]">
                    1.0 Guías de Vinculación al Portal Transaccional
                  </span>
                </div>
              </Link>

              {nextGuide ? (
                <Link
                  href={`/guias-de-vinculacion/${nextGuide.slug}`}
                  className="flex items-center justify-between gap-3 rounded-[6px] border border-[#E5E7EB] p-4 text-right transition-colors hover:bg-[#F8F9FA]"
                >
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] text-gray-500 uppercase">Siguiente</span>
                    <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E]">
                      {nextGuide.numeroIdentificador || nextGuide.number}{" "}
                      {nextGuide.titulo || nextGuide.title}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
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
