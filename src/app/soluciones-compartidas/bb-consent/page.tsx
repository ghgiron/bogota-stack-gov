import {
  BbConsentAdoptionRoutes,
  BbConsentLifecyclePhases,
  BbConsentTypedAuthorizations,
} from "@/components/building-blocks/BbConsentInteractiveBlocks";
import CodeBlock from "@/components/guias/CodeBlock";
import { GuideTocAside, type TocItem } from "@/components/guias/GuideTocAside";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  BB_CONSENT_CMS_APIS,
  BB_CONSENT_CMS_GUIDE,
  BB_CONSENT_METADATA,
} from "@/data/bb-consent-data";
import { getGuiaBySlug } from "@/lib/firebase/db";
import { type ContentBlock, normalizeContentBlockType } from "@/types/guide";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "BB Consentimiento y Protección de Datos (bb-consent) | Alcaldía de Bogotá",
  description: BB_CONSENT_METADATA.subtitle,
};

function getBlockAnchor(block: ContentBlock, index: number): TocItem | null {
  const id = `bb-consent-sec-${index + 1}`;
  const kind = normalizeContentBlockType(block.type);

  if (kind === "texto" && block.content?.text?.html) {
    const match = block.content.text.html.match(/<h2[^>]*>(.*?)<\/h2>/i);
    if (match?.[1]) {
      return { id, label: match[1].replace(/<[^>]+>/g, "").trim() };
    }
  }
  return null;
}

function renderModularBlock(block: ContentBlock, index: number) {
  const anchorId = `bb-consent-sec-${index + 1}`;
  const kind = normalizeContentBlockType(block.type);

  if (kind === "texto" && block.content?.text?.html) {
    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `bbc-text-${index}`}
        className="scroll-mt-32 border-t border-[#E5E7EB] pt-10 first:border-t-0 first:pt-0 dark:border-gray-800"
      >
        <div
          className="prose prose-slate max-w-none text-sm leading-relaxed text-[#1E1E1E] sm:text-base prose-headings:font-heading prose-headings:font-bold prose-headings:text-[#1E1E1E] prose-h2:mb-5 prose-h2:mt-0 prose-h2:text-xl sm:prose-h2:text-2xl prose-h3:mb-3.5 prose-h3:mt-8 prose-h3:text-base sm:prose-h3:text-lg prose-h4:mb-2.5 prose-h4:mt-6 prose-p:mb-4 prose-p:leading-relaxed prose-p:text-gray-600 prose-strong:font-semibold prose-strong:text-[#1E1E1E] prose-ul:mb-5 prose-ul:list-disc prose-ul:space-y-2 prose-ul:pl-5 prose-ol:mb-5 prose-ol:list-decimal prose-ol:space-y-2 prose-ol:pl-5 prose-li:leading-relaxed prose-li:text-gray-600 prose-code:rounded prose-code:bg-[#F8F9FA] prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-xs prose-code:text-[#1E1E1E] dark:text-gray-50 dark:prose-headings:text-gray-50 dark:prose-p:text-gray-300 dark:prose-strong:text-gray-50 dark:prose-li:text-gray-300 dark:prose-code:bg-[#111827] dark:prose-code:text-gray-100"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Contenido técnico administrado desde el Backoffice SGAB
          dangerouslySetInnerHTML={{ __html: block.content.text.html }}
        />
      </section>
    );
  }

  if (kind === "alerta" && block.content?.alert) {
    const alert = block.content.alert;
    const borderClass =
      alert.variant === "error"
        ? "border-l-[#CC0E35] bg-[#F8F9FA]"
        : alert.variant === "warning"
          ? "border-l-[#475569] bg-[#F8F9FA]"
          : alert.variant === "success"
            ? "border-l-[#3366CC] bg-[#F8F9FA]"
            : "border-l-[#CC0E35] bg-[#F8F9FA]";

    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `bbc-alert-${index}`}
        role="note"
        className={`scroll-mt-32 rounded-r-[6px] border border-[#E5E7EB] border-l-4 px-5 py-4 dark:border-gray-800 dark:bg-[#111827] ${borderClass}`}
      >
        {alert.title && (
          <h3 className="mb-2 font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
            {alert.title}
          </h3>
        )}
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{alert.message}</p>
      </section>
    );
  }

  if (kind === "codigo" && block.content?.code) {
    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `bbc-code-${index}`}
        className="scroll-mt-32 w-full"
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
        key={block.id || `bbc-diag-${index}`}
        className="scroll-mt-32 space-y-3"
      >
        <div className="space-y-2">
          <span className="inline-block rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#CC0E35] uppercase dark:border-gray-800 dark:bg-[#111827] dark:text-[#F43F5E]">
            Diagrama · {diag.type || "arquitectura"}
          </span>
          <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
            {diag.title || "Diagrama de Arquitectura"}
          </h3>
          {diag.boundaryDescription && (
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{diag.boundaryDescription}</p>
          )}
        </div>
        <CodeBlock
          code={diag.code}
          language={diag.format || "mermaid"}
          title={`${diag.title || "diagrama"}.mmd`}
          fullHeight
        />
      </section>
    );
  }

  if (kind === "matrix" && block.content?.matrix) {
    const matrix = block.content.matrix;
    const visibleColumns = (matrix.columns || []).slice(0, 4);

    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `bbc-matrix-${index}`}
        className="scroll-mt-32 space-y-3.5"
      >
        <div>
          <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
            {matrix.title || "Referencia Técnica"}
          </h3>
          {matrix.description && (
            <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{matrix.description}</p>
          )}
        </div>

        <div
          role="region"
          aria-label={matrix.title || "Tabla técnica de bb-consent"}
          className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]"
        >
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                {visibleColumns.map((col) => (
                  <th key={col.key} scope="col" className="px-4 py-3.5">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] bg-white dark:divide-gray-800 dark:bg-[#111827]">
              {matrix.rows?.map((row, rIdx) => (
                <tr key={row.id || rIdx} className="align-top hover:bg-[#F8F9FA]/60 dark:hover:bg-gray-800">
                  {visibleColumns.map((col, cIdx) =>
                    cIdx === 0 ? (
                      <th
                        key={col.key}
                        scope="row"
                        className="px-4 py-3.5 font-mono text-xs font-semibold text-[#1E1E1E] dark:text-gray-50"
                      >
                        {row.cells[col.key] || "—"}
                      </th>
                    ) : (
                      <td
                        key={col.key}
                        className="px-4 py-3.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400"
                      >
                        {row.cells[col.key] || "—"}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (kind === "componente" && block.content?.component) {
    const compId = (block.content.component.componentId || "").toLowerCase();
    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `bbc-comp-${index}`}
        className="scroll-mt-32"
      >
        {compId === "bb-consent-lifecycle-phases" ? (
          <BbConsentLifecyclePhases />
        ) : compId === "bb-consent-adoption-routes" ? (
          <BbConsentAdoptionRoutes />
        ) : compId === "bb-consent-capture-widget" ? (
          <BbConsentTypedAuthorizations />
        ) : (
          <div className="rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-5 dark:border-gray-800 dark:bg-[#111827]">
            <h3 className="font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">
              {block.content.component.componentName}
            </h3>
            {block.content.component.description && (
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {block.content.component.description}
              </p>
            )}
          </div>
        )}
      </section>
    );
  }

  return null;
}

export default async function BbConsentPage() {
  const cmsRecord = await getGuiaBySlug("bb-consent");
  const cmsTime = Date.parse(cmsRecord?.updatedAt || "");
  const seedTime = Date.parse(BB_CONSENT_CMS_GUIDE.updatedAt || "");
  const activeGuide =
    cmsRecord && Number.isFinite(cmsTime) && cmsTime >= seedTime ? cmsRecord : BB_CONSENT_CMS_GUIDE;
  const blocks = (
    activeGuide.bloquesContenido && activeGuide.bloquesContenido.length > 0
      ? activeGuide.bloquesContenido
      : BB_CONSENT_CMS_GUIDE.bloquesContenido
  )
    .slice()
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const tocItems: TocItem[] = blocks
    .map((block, idx) => getBlockAnchor(block, idx))
    .filter((item): item is TocItem => item !== null);

  return (
    <div className="min-h-screen w-full bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      {/* Migas de pan institucionales */}
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/soluciones-compartidas" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
              Soluciones Compartidas
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#1E1E1E] dark:text-gray-50">Consentimiento (bb-consent)</span>
          </div>

          <Link
            href="/guias-de-vinculacion"
            className="hidden font-heading text-[11px] font-semibold text-gray-600 hover:text-[#CC0E35] sm:inline-flex dark:text-gray-400 dark:hover:text-[#F43F5E]"
          >
            Ver Guías de Vinculación →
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
                className="shrink-0 rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 text-xs font-medium text-[#1E1E1E] transition-colors hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Layout editorial coherente con /guias-de-vinculacion */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start">
          <div className="min-w-0 flex-1 space-y-12">
            {/* Hero y Ficha Técnica Rápida */}
            <header className="space-y-6 border-b border-[#E5E7EB] pb-10 dark:border-gray-800">
              <p className="font-mono text-xs font-semibold tracking-wide text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                {BB_CONSENT_METADATA.eyebrow}
              </p>

              <h1 className="font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
                {activeGuide.titulo || BB_CONSENT_METADATA.title}
              </h1>

              <p className="max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
                {activeGuide.resumenEjecutivo || BB_CONSENT_METADATA.subtitle}
              </p>

              <dl className="grid grid-cols-1 gap-x-6 gap-y-4 border-t border-[#E5E7EB] pt-5 sm:grid-cols-2 lg:grid-cols-4 dark:border-gray-800">
                {BB_CONSENT_METADATA.summaryMetrics.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <dt className="font-mono text-[11px] font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
                      {metric.label}
                    </dt>
                    <dd className="mt-1 font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
                      {metric.value}
                    </dd>
                    <dd className="mt-0.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                      {metric.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </header>

            {/* Secciones técnicas modulares */}
            <div className="space-y-10">
              {blocks.map((block, index) => (
                <ScrollReveal key={block.id || `bbc-sr-${index}`} delayMs={index === 0 ? 0 : 40}>
                  {renderModularBlock(block, index)}
                </ScrollReveal>
              ))}
            </div>

            {/* Accesos rápidos a las especificaciones OpenAPI interactivas */}
            <ScrollReveal>
            <section
              aria-labelledby="bb-consent-apis-links"
              className="space-y-5 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
            >
              <div>
                <h2
                  id="bb-consent-apis-links"
                  className="font-heading text-xl font-bold text-[#1E1E1E] dark:text-gray-50"
                >
                  Especificaciones OpenAPI en el catálogo de APIs
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  Explora parámetros, respuestas JSON y ejemplos cURL listos para integrar cada
                  operación de captura y retiro.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {BB_CONSENT_CMS_APIS.map((api) => (
                  <Link
                    key={api.id}
                    href={`/soluciones-compartidas/${api.slug}`}
                    className="group flex flex-col justify-between rounded-[6px] border border-[#E5E7EB] bg-white p-5 transition-colors hover:border-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:hover:border-[#F43F5E]"
                  >
                    <div>
                      <span className="inline-block rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-bold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                        {api.metodo}
                      </span>
                      <h3 className="mt-2.5 font-heading text-sm font-bold text-[#1E1E1E] group-hover:text-[#CC0E35] dark:text-gray-50 dark:group-hover:text-[#F43F5E]">
                        {api.nombreServicio}
                      </h3>
                      <p className="mt-1.5 break-all font-mono text-[11px] text-gray-500 dark:text-gray-400">
                        {api.endpoint}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-heading text-xs font-semibold text-[#CC0E35] dark:text-[#F43F5E]">
                      <span>Ver contrato</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
            </ScrollReveal>
          </div>

          <GuideTocAside items={tocItems} title="En esta página" />
        </div>
      </div>
    </div>
  );
}
