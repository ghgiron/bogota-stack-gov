import { GuideTocAside, type TocItem } from "@/components/guias/GuideTocAside";
import { GuidesSidebarNav } from "@/components/guias/GuidesSidebarNav";
import { RepositorioNormativo } from "@/components/normativa/RepositorioNormativo";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getGuias } from "@/lib/firebase/db";
import { getNormativas } from "@/lib/firebase/normativa";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "1.0 Guías de Vinculación al Portal Transaccional | Alcaldía de Bogotá",
  description:
    "Índice oficial de guías técnicas publicadas, estándares de vinculación y repositorio normativo de la Alcaldía de Bogotá para servicios digitales orientados a la ciudadanía.",
};

const TOC_ITEMS: TocItem[] = [
  { id: "catalogo-guias", label: "Índice de guías" },
  { id: "repositorio-normativo", label: "Repositorio normativo" },
];

export default async function GuiasDeVinculacionPage() {
  const [guias, normativas] = await Promise.all([
    getGuias({ status: "Publicado" }),
    getNormativas(),
  ]);

  return (
    <div className="min-h-screen w-full bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8 dark:text-gray-400">
          <Link href="/" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E] dark:text-gray-50">
            1.0 Guías de Vinculación al Portal Transaccional
          </span>
        </div>
      </div>

      {/* Layout Editorial de 3 Columnas */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          {/* Columna Izquierda: Árbol Jerárquico */}
          <GuidesSidebarNav activeGuideSlug="catalogo" guides={guias} />

          {/* Columna Central: Lectura Editorial Continua sin tarjetas contenedoras */}
          <article className="min-w-0 flex-1 space-y-12">
            <header className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                Sección 1.0 · Alcaldía de Bogotá
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
                Guías de Vinculación al Portal Transaccional
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
                Estándares técnicos, de diseño y de interoperabilidad publicados por la Alcaldía de
                Bogotá para homologar trámites y servicios digitales orientados a la ciudadanía.
              </p>
            </header>

            {/* Sección 1: Índice de Guías Publicadas */}
            <section id="catalogo-guias" tabIndex={-1} className="scroll-mt-28 space-y-4">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                  Índice oficial de guías técnicas ({guias.length})
                </h2>
                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  Recorrido consecutivo sincronizado con el Gestor de Contenidos de la Alcaldía de
                  Bogotá. Para tokens y componentes visuales, consulta directamente el{" "}
                  <Link
                    href="/kit-ui"
                    className="font-medium text-[#CC0E35] underline underline-offset-2 dark:text-[#F43F5E]"
                  >
                    Kit UI Bogotá
                  </Link>
                  .
                </p>
              </div>

              <ScrollReveal>
                <ul className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-[#111827]">
                  {guias.map((g) => (
                    <li key={g.id || g.slug}>
                      <Link
                        href={`/guias-de-vinculacion/${g.slug}`}
                        className="group flex flex-col justify-between gap-3 py-4 transition-colors hover:bg-[#F8F9FA] sm:flex-row sm:items-center sm:px-3 dark:hover:bg-gray-800"
                      >
                        <div className="flex min-w-0 items-start gap-3.5">
                          <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-[#CC0E35] tabular-nums dark:text-[#F43F5E]">
                            {g.numeroIdentificador || g.number}
                          </span>
                          <div className="min-w-0">
                            <p className="font-heading text-sm font-bold text-[#1E1E1E] group-hover:text-[#CC0E35] dark:text-gray-50 dark:group-hover:text-[#F43F5E]">
                              {g.titulo || g.title}
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                              {g.resumenEjecutivo || g.summary}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center justify-between gap-4 pl-7 sm:justify-end sm:pl-0">
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {(g.audiencias || g.audiences || ["General"]).join(", ")}
                          </span>
                          <span className="inline-flex items-center gap-1 font-heading text-xs font-semibold text-[#CC0E35] dark:text-[#F43F5E]">
                            <span>Abrir</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </section>

            {/* Sección 2: Repositorio Normativo */}
            <ScrollReveal delayMs={60}>
              <RepositorioNormativo initialNormativas={normativas} />
            </ScrollReveal>
          </article>

          {/* Columna Derecha: Índice Anclado Sticky */}
          <GuideTocAside items={TOC_ITEMS} />
        </div>
      </div>
    </div>
  );
}
