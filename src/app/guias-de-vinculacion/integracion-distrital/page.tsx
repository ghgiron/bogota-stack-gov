import CodeBlock from "@/components/guias/CodeBlock";
import { GuideTocAside, type TocItem } from "@/components/guias/GuideTocAside";
import { GuidesSidebarNav } from "@/components/guias/GuidesSidebarNav";
import MaturityMatrixTable from "@/components/guias/MaturityMatrixTable";
import {
  DiagramaCicloIntegracion,
  DiagramaMomentosTipologias,
  MatrizAsociacionBb,
} from "@/components/guias/integracion/IntegracionPortalDiagrams";
import { ExpandableMatrixBlock } from "@/components/guias/integracion/ExpandableMatrixBlock";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  INTEGRACION_DISTRITAL_CMS_GUIDE,
  INTEGRACION_DISTRITAL_METADATA,
} from "@/data/integracion-distrital-data";
import { getGuiaBySlug, getGuias } from "@/lib/firebase/db";
import { type ContentBlock, normalizeContentBlockType } from "@/types/guide";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cmsRecord = await getGuiaBySlug("integracion-distrital");
  const title = cmsRecord?.titulo || INTEGRACION_DISTRITAL_METADATA.title;
  const description =
    cmsRecord?.resumenEjecutivo || INTEGRACION_DISTRITAL_METADATA.subtitle;

  return {
    title: `Guía ${cmsRecord?.numeroIdentificador || "1.1"}: ${title} | Alcaldía de Bogotá`,
    description,
  };
}

function getBlockAnchor(block: ContentBlock, index: number): TocItem | null {
  const id = `integracion-sec-${index + 1}`;
  const kind = normalizeContentBlockType(block.type);

  if (kind === "texto" && block.content?.text?.html) {
    const match = block.content.text.html.match(/<h2[^>]*>(.*?)<\/h2>/i);
    if (match?.[1]) {
      return { id, label: match[1].replace(/<[^>]+>/g, "").trim() };
    }
  }

  if (kind === "matrix" && block.content?.matrix?.title) {
    const title = block.content.matrix.title;
    if (title === "Siglas y términos") {
      return { id, label: title };
    }
  }

  return null;
}

function renderModularBlock(block: ContentBlock, index: number) {
  const anchorId = `integracion-sec-${index + 1}`;
  const kind = normalizeContentBlockType(block.type);

  if (kind === "texto" && block.content?.text?.html) {
    const html = block.content.text.html;
    const hasMainHeading = /<h2[\s>]/i.test(html);
    const isLongSubSection = !hasMainHeading && html.length > 1600;
    const subHeadingMatch = html.match(/<h3[^>]*>(.*?)<\/h3>/i);
    const subHeadingLabel = subHeadingMatch?.[1]
      ? subHeadingMatch[1].replace(/<[^>]+>/g, "").trim()
      : "Detalle técnico adicional";

    if (isLongSubSection) {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `int-text-${index}`}
          className="scroll-mt-32"
        >
          <details className="group rounded-[6px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-heading text-base font-bold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:text-gray-50 dark:hover:bg-gray-800/50 [&::-webkit-details-marker]:hidden">
              <span>{subHeadingLabel}</span>
              <span className="shrink-0 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 text-xs font-semibold text-[#CC0E35] group-open:hidden dark:border-gray-700 dark:bg-[#0B0F17] dark:text-[#F43F5E]">
                Desplegar
              </span>
              <span className="hidden shrink-0 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 text-xs font-semibold text-gray-600 group-open:inline-block dark:border-gray-700 dark:bg-[#0B0F17] dark:text-gray-300">
                Contraer
              </span>
            </summary>
            <div className="border-t border-[#E5E7EB] px-5 py-5 dark:border-gray-800">
              <div
                className="prose prose-slate dark:prose-invert max-w-none text-sm leading-relaxed text-[#1E1E1E] sm:text-base prose-headings:font-heading prose-headings:font-bold prose-headings:text-[#1E1E1E] prose-h2:mb-5 prose-h2:mt-0 prose-h2:text-xl sm:prose-h2:text-2xl prose-h3:mb-4 prose-h3:mt-8 first:prose-h3:mt-0 prose-h3:text-base sm:prose-h3:text-lg prose-h3:text-[#1E1E1E] dark:prose-h3:text-gray-100 prose-h4:mb-3 prose-h4:mt-6 prose-p:mb-4 prose-p:leading-relaxed prose-p:text-gray-600 prose-strong:font-semibold prose-strong:text-[#1E1E1E] prose-ul:mb-5 prose-ul:list-disc prose-ul:space-y-2 prose-ul:pl-5 prose-ol:mb-5 prose-ol:list-decimal prose-ol:space-y-2.5 prose-ol:pl-5 prose-li:leading-relaxed prose-li:text-gray-600 prose-code:rounded-[5px] prose-code:bg-[#F8F9FA] prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-xs prose-code:font-medium prose-code:text-[#1E1E1E] dark:text-gray-50 dark:prose-headings:text-gray-50 dark:prose-p:text-gray-300 dark:prose-strong:text-gray-50 dark:prose-li:text-gray-300 dark:prose-code:bg-[#111827] dark:prose-code:text-gray-100"
                // biome-ignore lint/security/noDangerouslySetInnerHtml: Contenido técnico administrado desde el Backoffice SGAB
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          </details>
        </section>
      );
    }

    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `int-text-${index}`}
        className={`scroll-mt-32 ${
          hasMainHeading
            ? "border-t border-[#E5E7EB] pt-10 first:border-t-0 first:pt-0 dark:border-gray-800"
            : ""
        }`}
      >
        <div
          className="prose prose-slate dark:prose-invert max-w-none text-sm leading-relaxed text-[#1E1E1E] sm:text-base prose-headings:font-heading prose-headings:font-bold prose-headings:text-[#1E1E1E] prose-h2:mb-5 prose-h2:mt-0 prose-h2:text-xl sm:prose-h2:text-2xl prose-h3:mb-4 prose-h3:mt-8 prose-h3:text-base sm:prose-h3:text-lg prose-h3:text-[#1E1E1E] dark:prose-h3:text-gray-100 prose-h4:mb-3 prose-h4:mt-6 prose-p:mb-4 prose-p:leading-relaxed prose-p:text-gray-600 prose-strong:font-semibold prose-strong:text-[#1E1E1E] prose-ul:mb-5 prose-ul:list-disc prose-ul:space-y-2 prose-ul:pl-5 prose-ol:mb-5 prose-ol:list-decimal prose-ol:space-y-2.5 prose-ol:pl-5 prose-li:leading-relaxed prose-li:text-gray-600 prose-code:rounded-[5px] prose-code:bg-[#F8F9FA] prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-xs prose-code:font-medium prose-code:text-[#1E1E1E] dark:text-gray-50 dark:prose-headings:text-gray-50 dark:prose-p:text-gray-300 dark:prose-strong:text-gray-50 dark:prose-li:text-gray-300 dark:prose-code:bg-[#111827] dark:prose-code:text-gray-100"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Contenido técnico administrado desde el Backoffice SGAB
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </section>
    );
  }

  if (kind === "alerta" && block.content?.alert) {
    const alert = block.content.alert;

    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `int-alert-${index}`}
        role="note"
        className="scroll-mt-32 rounded-[6px] border border-gray-200 border-l-4 border-l-[#CC0E35] bg-[#F8F9FA] px-5 py-4 dark:border-gray-800 dark:border-l-[#F43F5E] dark:bg-[#111827]"
      >
        {alert.title && (
          <h3 className="mb-2 font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
            {alert.title}
          </h3>
        )}
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          {alert.message}
        </p>
      </section>
    );
  }

  if (kind === "codigo" && block.content?.code) {
    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `int-code-${index}`}
        className="scroll-mt-32 w-full rounded-[6px]"
      >
        <CodeBlock
          code={block.content.code.code}
          language={block.content.code.language}
          title={block.content.code.filename}
        />
      </section>
    );
  }

  if (kind === "diagram" && block.content?.diagram) {
    const diag = block.content.diagram;

    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `int-diag-${index}`}
        className="scroll-mt-32 space-y-3"
      >
        <div className="space-y-2">
          <span className="inline-block rounded-[4px] border border-gray-200 bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-semibold text-gray-600 uppercase dark:border-gray-800 dark:bg-[#111827] dark:text-gray-300">
            Diagrama · {diag.type || "arquitectura"}
          </span>
          <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
            {diag.title || "Diagrama de Arquitectura"}
          </h3>
          {diag.boundaryDescription && (
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {diag.boundaryDescription}
            </p>
          )}
        </div>
        <div className="w-full max-w-full rounded-[6px]">
          <CodeBlock
            code={diag.code}
            language={diag.format || "mermaid"}
            title={`${diag.title || "diagrama"}.mmd`}
            fullHeight
          />
        </div>
      </section>
    );
  }

  if (kind === "matrix" && block.content?.matrix) {
    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `int-matrix-${index}`}
        className="scroll-mt-32"
      >
        <ExpandableMatrixBlock matrix={block.content.matrix} />
      </section>
    );
  }

  if (kind === "componente" && block.content?.component) {
    const comp = block.content.component;
    const cId = (comp.componentId || "").toLowerCase();
    const customTitle =
      typeof comp.props?.title === "string" && comp.props.title.trim()
        ? comp.props.title
        : comp.componentName;
    const customCaption =
      typeof comp.props?.caption === "string" && comp.props.caption.trim()
        ? comp.props.caption
        : undefined;

    if (cId === "diagrama-ciclo-integracion") {
      return (
        <section id={anchorId} tabIndex={-1} key={block.id || `int-comp-${index}`} className="scroll-mt-32">
          <DiagramaCicloIntegracion title={customTitle} caption={customCaption} />
        </section>
      );
    }

    if (cId === "diagrama-momentos-tipologias") {
      return (
        <section id={anchorId} tabIndex={-1} key={block.id || `int-comp-${index}`} className="scroll-mt-32">
          <DiagramaMomentosTipologias title={customTitle} caption={customCaption} />
        </section>
      );
    }

    if (cId === "matriz-asociacion-bb") {
      return (
        <section id={anchorId} tabIndex={-1} key={block.id || `int-comp-${index}`} className="scroll-mt-32">
          <MatrizAsociacionBb title={customTitle} caption={customCaption} />
        </section>
      );
    }

    if (cId === "maturity-matrix") {
      return (
        <section id={anchorId} tabIndex={-1} key={block.id || `int-comp-${index}`} className="scroll-mt-32">
          <MaturityMatrixTable />
        </section>
      );
    }

    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `int-comp-${index}`}
        className="scroll-mt-32 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-5 dark:border-gray-800 dark:bg-[#111827]"
      >
        <h3 className="font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">
          {comp.componentName}
        </h3>
        {comp.description && (
          <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {comp.description}
          </p>
        )}
      </section>
    );
  }

  return null;
}

export default async function GuiaIntegracionDistritalPage() {
  const [cmsRecord, allGuias] = await Promise.all([
    getGuiaBySlug("integracion-distrital"),
    getGuias({ status: "Publicado" }),
  ]);

  if (
    cmsRecord &&
    cmsRecord.estado !== "Publicado" &&
    cmsRecord.status !== "Publicado"
  ) {
    notFound();
  }

  const cmsTime = Date.parse(cmsRecord?.updatedAt || "");
  const seedTime = Date.parse(INTEGRACION_DISTRITAL_CMS_GUIDE.updatedAt || "");
  const activeGuide =
    cmsRecord && Number.isFinite(cmsTime) && cmsTime >= seedTime
      ? cmsRecord
      : INTEGRACION_DISTRITAL_CMS_GUIDE;

  const blocks = (
    activeGuide.bloquesContenido && activeGuide.bloquesContenido.length > 0
      ? activeGuide.bloquesContenido
      : INTEGRACION_DISTRITAL_CMS_GUIDE.bloquesContenido
  )
    .slice()
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const tocItems: TocItem[] = blocks
    .map((block, idx) => getBlockAnchor(block, idx))
    .filter((item): item is TocItem => item !== null);

  const nextGuide = allGuias.find(
    (g) => g.slug === "diseno-y-usabilidad" || g.number === "1.2",
  );

  return (
    <div className="min-h-screen w-full max-w-full bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      {/* Migas de pan institucionales */}
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8 dark:text-gray-400">
          <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/guias-de-vinculacion"
              className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]"
            >
              Guías de Vinculación
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#1E1E1E] dark:text-gray-50">
              {activeGuide.numeroIdentificador || "1.1"}{" "}
              {activeGuide.titulo || INTEGRACION_DISTRITAL_METADATA.title}
            </span>
          </nav>

          <Link
            href="/kit-ui"
            className="hidden font-heading text-[11px] font-semibold text-[#CC0E35] hover:underline sm:inline-flex dark:text-[#F43F5E]"
          >
            Ir al KIT UI →
          </Link>
        </div>
      </div>

      {/* Navegación interna sticky para móvil y tablet */}
      {tocItems.length > 0 && (
        <div className="sticky top-0 z-20 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm xl:hidden dark:border-gray-800 dark:bg-[#111827]/95">
          <nav
            aria-label="Navegación rápida de secciones"
            className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8"
          >
            <span className="shrink-0 font-heading text-[11px] font-bold tracking-wider text-gray-500 uppercase dark:text-gray-400">
              Secciones:
            </span>
            {tocItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1.5 text-xs font-medium text-[#1E1E1E] transition-colors hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Layout de 3 Columnas: Índice Izquierdo · Lectura Editorial Continua · En esta página */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <GuidesSidebarNav activeGuideSlug="integracion-distrital" guides={allGuias} />

          <article className="min-w-0 flex-1 space-y-10">
            <header className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                Guía {activeGuide.numeroIdentificador || "1.1"} ·{" "}
                {INTEGRACION_DISTRITAL_METADATA.eyebrow}
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
                {activeGuide.titulo || INTEGRACION_DISTRITAL_METADATA.title}
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
                {activeGuide.resumenEjecutivo || INTEGRACION_DISTRITAL_METADATA.subtitle}
              </p>
            </header>

            <div className="space-y-10">
              {blocks.map((block, idx) => (
                <ScrollReveal key={block.id || `sr-int-${idx}`} delayMs={idx === 0 ? 0 : 30}>
                  {renderModularBlock(block, idx)}
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delayMs={40}>
              <nav
                aria-label="Navegación secuencial entre guías"
                className="grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2 dark:border-gray-800"
              >
                <Link
                  href="/guias-de-vinculacion"
                  className="flex items-center gap-3 rounded-[6px] border border-[#E5E7EB] p-4 transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:hover:bg-gray-800"
                >
                  <ArrowLeft
                    className="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-gray-500 uppercase dark:text-gray-400">
                      Anterior
                    </span>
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
                      <span className="block text-[11px] text-gray-500 uppercase dark:text-gray-400">
                        Siguiente
                      </span>
                      <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E] dark:text-gray-50">
                        {nextGuide.numeroIdentificador || nextGuide.number}{" "}
                        {nextGuide.titulo || nextGuide.title}
                      </span>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400"
                      aria-hidden="true"
                    />
                  </Link>
                ) : (
                  <div />
                )}
              </nav>
            </ScrollReveal>
          </article>

          <GuideTocAside items={tocItems} />
        </div>
      </div>
    </div>
  );
}
