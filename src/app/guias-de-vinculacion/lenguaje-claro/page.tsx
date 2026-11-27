import { GuideTocAside, type TocItem } from "@/components/guias/GuideTocAside";
import { GuidesSidebarNav } from "@/components/guias/GuidesSidebarNav";
import { LanguageClaroChecklist } from "@/components/guias/LanguageClaroChecklist";
import { getGuiaBySlug, getGuias } from "@/lib/firebase/db";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guía 1.3: Contenido y Lenguaje Claro | Bogotá Stack",
  description:
    "Pautas oficiales de redacción clara, lenguaje incluyente accesible y verificación editorial para servicios digitales dirigidos a la ciudadanía.",
};

const TOC_ITEMS: TocItem[] = [
  { id: "voz-tono", label: "Voz y tono distrital" },
  { id: "pautas-pantalla", label: "Escribir para pantalla" },
  { id: "regla-ciudadania", label: "Uso de «ciudadanía»" },
  { id: "comparativa-lenguaje", label: "Qué evitar y qué hacer" },
  { id: "verificacion", label: "Lista de verificación" },
];

const SCREEN_RULES = [
  {
    rule: "Títulos cortos y directos",
    detail: "Sin punto final y orientados a la tarea concreta que realiza la ciudadanía.",
  },
  {
    rule: "Pirámide invertida",
    detail: "Presentar lo esencial en la primera oración; limitar cada párrafo a un máximo de tres líneas.",
  },
  {
    rule: "Enlaces descriptivos",
    detail: "Indicar explícitamente el destino o acción (nunca usar «clic aquí» ni «ver más»).",
  },
  {
    rule: "Negritas selectivas",
    detail: "Destacar únicamente plazos, valores en pesos o requisitos indispensables.",
  },
];

const LANGUAGE_COMPARISONS = [
  {
    aspect: "Voz activa vs. pasiva",
    avoid: "Los formularios de liquidación serán diligenciados a través de la sede electrónica.",
    apply: "Diligencia el formulario en línea para calcular el valor de tu trámite.",
  },
  {
    aspect: "Precisión sin rodeos",
    avoid: "La ciudadanía ha venido solicitando que se proceda a dar trámite oportuno a sus peticiones.",
    apply: "La ciudadanía solicitó respuesta oportuna a sus peticiones.",
  },
  {
    aspect: "Botones y autorizaciones",
    avoid: "Aceptar y convenir en las disposiciones de la Ley Estatutaria 1581 de 2012.",
    apply: "Autorizo el tratamiento de mis datos personales",
  },
  {
    aspect: "Mensajes de error",
    avoid: "Operación fallida (código 0x80040154). Intente nuevamente más tarde.",
    apply: "No pudimos cargar tu archivo porque supera 10 MB. Sube una versión más liviana en PDF.",
  },
];

export default async function GuiaLenguajeClaroPage() {
  const [cmsGuia, allGuias] = await Promise.all([
    getGuiaBySlug("lenguaje-claro"),
    getGuias({ status: "Publicado" }),
  ]);

  if (cmsGuia && cmsGuia.estado !== "Publicado" && cmsGuia.status !== "Publicado") {
    notFound();
  }

  const prevGuide = allGuias.find((g) => g.slug === "diseno-y-usabilidad" || g.number === "1.2");
  const nextGuide = allGuias.find((g) => g.slug === "interoperabilidad" || g.number === "1.4");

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
          <span className="font-medium text-[#1E1E1E]">1.3 Contenido y Lenguaje Claro</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <GuidesSidebarNav activeGuideSlug="lenguaje-claro" guides={allGuias} />

          <article className="min-w-0 flex-1 space-y-12">
            <header className="border-b border-[#E5E7EB] pb-8">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase">Guía 1.3</p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl">
                Contenido y Lenguaje Claro
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
                Estándar editorial de la Alcaldía de Bogotá para transformar textos administrativos
                complejos en instrucciones claras, empáticas y accesibles para la ciudadanía desde la
                primera lectura.
              </p>
            </header>

            <section id="voz-tono" tabIndex={-1} className="scroll-mt-28 space-y-3">
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E]">
                1. Voz y tono institucional
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600">
                La voz del Distrito es transparente, cercana y respetuosa del tiempo de las
                personas. En flujos transaccionales se redacta siempre en segunda persona («tú») con
                verbos de acción concretos.
              </p>
            </section>

            <section
              id="pautas-pantalla"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E]">
                2. Pautas para escribir en pantalla
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600">
                Las personas escanean las interfaces buscando señales claras de acción. Aplica estas
                cuatro reglas en cada vista.
              </p>

              <div
                tabIndex={0}
                role="region"
                aria-label="Reglas de escritura en pantalla"
                className="overflow-x-auto rounded-[6px] border border-[#E5E7EB]"
              >
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
                      <th scope="col" className="w-56 px-4 py-3">
                        Criterio
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Estándar obligatorio
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] bg-white">
                    {SCREEN_RULES.map((item) => (
                      <tr key={item.rule} className="align-top">
                        <td className="px-4 py-3 font-medium text-[#1E1E1E]">{item.rule}</td>
                        <td className="px-4 py-3 text-gray-600">{item.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section
              id="regla-ciudadania"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E]">
                3. Lenguaje incluyente accesible y uso de «ciudadanía»
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600">
                Sustituye sistemáticamente el masculino genérico individual por el sustantivo
                colectivo <strong>la ciudadanía</strong> o por formas directas sin sujeto explícito.
              </p>
              <div className="border-l-2 border-[#CC0E35] bg-[#F8F9FA] py-4 pr-4 pl-5 text-sm text-gray-700">
                <strong className="font-semibold text-[#1E1E1E]">
                  Compatibilidad con lectores de pantalla:
                </strong>{" "}
                No utilices signos como «@» o «x» para marcar género, ya que interrumpen la lectura
                fonética en tecnologías de asistencia como NVDA, JAWS y VoiceOver.
              </div>
            </section>

            <section
              id="comparativa-lenguaje"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E]">
                4. Qué evitar y qué hacer en textos transaccionales
              </h2>

              <div
                tabIndex={0}
                role="region"
                aria-label="Tabla comparativa de lenguaje claro"
                className="overflow-x-auto rounded-[6px] border border-[#E5E7EB]"
              >
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
                      <th scope="col" className="w-44 px-4 py-3">
                        Aspecto
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Qué evitar
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Qué hacer
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] bg-white">
                    {LANGUAGE_COMPARISONS.map((row) => (
                      <tr key={row.aspect} className="align-top">
                        <td className="px-4 py-3 font-medium text-[#1E1E1E]">{row.aspect}</td>
                        <td className="px-4 py-3 text-gray-600">{row.avoid}</td>
                        <td className="px-4 py-3 text-[#1E1E1E]">{row.apply}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section
              id="verificacion"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E]">
                5. Lista de verificación editorial
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600">
                Valida cada pantalla con esta lista de control antes de solicitar homologación en el
                Portal Transaccional.
              </p>
              <LanguageClaroChecklist />
            </section>

            <nav
              aria-label="Navegación secuencial entre guías"
              className="grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2"
            >
              {prevGuide ? (
                <Link
                  href={`/guias-de-vinculacion/${prevGuide.slug}`}
                  className="flex items-center gap-3 rounded-[6px] border border-[#E5E7EB] p-4 transition-colors hover:bg-[#F8F9FA]"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-gray-500 uppercase">Anterior</span>
                    <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E]">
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
