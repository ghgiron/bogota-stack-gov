import CodeBlock from "@/components/guias/CodeBlock";
import { GuideTocAside, type TocItem } from "@/components/guias/GuideTocAside";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SDK_INTEROP_CMS_GUIDE, SDK_INTEROP_METADATA } from "@/data/sdk-interop-data";
import { getGuiaBySlug } from "@/lib/firebase/db";
import { type ContentBlock, normalizeContentBlockType } from "@/types/guide";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cmsRecord = await getGuiaBySlug("sdk-interop");
  const title = cmsRecord?.titulo || SDK_INTEROP_METADATA.title;
  const description = cmsRecord?.resumenEjecutivo || SDK_INTEROP_METADATA.subtitle;

  return {
    title: `${title} | Alcaldía de Bogotá`,
    description,
  };
}

function getBlockAnchor(block: ContentBlock, index: number): TocItem | null {
  const id = `sdk-interop-sec-${index + 1}`;
  const kind = normalizeContentBlockType(block.type);

  if (kind === "texto" && block.content?.text?.html) {
    const match = block.content.text.html.match(/<h2[^>]*>(.*?)<\/h2>/i);
    if (match?.[1]) {
      return { id, label: match[1].replace(/<[^>]+>/g, "").trim() };
    }
  }

  if (kind === "matrix" && block.content?.matrix?.title && index === 0) {
    return { id, label: block.content.matrix.title };
  }

  return null;
}

function isTechnicalIdentifierCell(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.startsWith("@sgab-") ||
    trimmed.startsWith("BB_INTEROP_") ||
    trimmed.startsWith("interop_") ||
    trimmed.startsWith("/v")
  );
}

function renderModularBlock(block: ContentBlock, index: number) {
  const anchorId = `sdk-interop-sec-${index + 1}`;
  const kind = normalizeContentBlockType(block.type);

  if (kind === "texto" && block.content?.text?.html) {
    const hasMainHeading = /<h2[\s>]/i.test(block.content.text.html);

    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `sdk-text-${index}`}
        className={`scroll-mt-32 ${
          hasMainHeading
            ? "border-t border-[#E5E7EB] pt-10 first:border-t-0 first:pt-0 dark:border-gray-800"
            : ""
        }`}
      >
        <div
          className="prose prose-slate dark:prose-invert max-w-none text-sm leading-relaxed text-[#1E1E1E] sm:text-base prose-headings:font-heading prose-headings:font-bold prose-headings:text-[#1E1E1E] prose-h2:mb-5 prose-h2:mt-0 prose-h2:text-xl sm:prose-h2:text-2xl prose-h3:mb-3.5 prose-h3:mt-8 prose-h3:text-base sm:prose-h3:text-lg prose-h3:text-[#1E1E1E] dark:prose-h3:text-gray-100 prose-h4:mb-2.5 prose-h4:mt-6 prose-p:mb-4 prose-p:leading-relaxed prose-p:text-gray-600 prose-strong:font-semibold prose-strong:text-[#1E1E1E] prose-ul:mb-5 prose-ul:list-disc prose-ul:space-y-2 prose-ul:pl-5 prose-ol:mb-5 prose-ol:list-decimal prose-ol:space-y-2.5 prose-ol:pl-5 prose-li:leading-relaxed prose-li:text-gray-600 prose-code:rounded-[5px] prose-code:bg-[#F8F9FA] prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-xs prose-code:font-medium prose-code:text-[#1E1E1E] dark:text-gray-50 dark:prose-headings:text-gray-50 dark:prose-p:text-gray-300 dark:prose-strong:text-gray-50 dark:prose-li:text-gray-300 dark:prose-code:bg-[#111827] dark:prose-code:text-gray-100"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Contenido técnico administrado desde el Backoffice SGAB
          dangerouslySetInnerHTML={{ __html: block.content.text.html }}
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
        key={block.id || `sdk-alert-${index}`}
        role="note"
        className="scroll-mt-32 rounded-[6px] border border-gray-200 border-l-2 border-l-gray-400 bg-[#F8F9FA] px-5 py-4 dark:border-gray-800 dark:border-l-gray-600 dark:bg-[#111827]"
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
        key={block.id || `sdk-code-${index}`}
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
        key={block.id || `sdk-diag-${index}`}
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
    const matrix = block.content.matrix;
    const columns = matrix.columns || [];

    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `sdk-matrix-${index}`}
        className="scroll-mt-32 space-y-4"
      >
        <div>
          <h3 className="font-heading text-lg font-bold text-[#1E1E1E] sm:text-xl dark:text-gray-50">
            {matrix.title || "Referencia Técnica"}
          </h3>
          {matrix.description && (
            <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {matrix.description}
            </p>
          )}
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label={matrix.title || "Tabla técnica del SDK de Interoperabilidad"}
          className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC0E35] dark:border-gray-800 dark:bg-[#111827]"
        >
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold tracking-wide text-[#1E1E1E] uppercase dark:border-gray-800 dark:bg-[#0F1623] dark:text-gray-100">
                {columns.map((col) => (
                  <th key={col.key} scope="col" className="px-4 py-3.5 sm:px-5">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] bg-white dark:divide-gray-800 dark:bg-[#111827]">
              {matrix.rows?.map((row, rIdx) => (
                <tr
                  key={row.id || rIdx}
                  className="align-top transition-colors hover:bg-[#F8F9FA]/70 dark:hover:bg-gray-800/60"
                >
                  {columns.map((col, cIdx) => {
                    const cellValue = row.cells[col.key] || "—";
                    const useMono = cIdx === 0 && isTechnicalIdentifierCell(cellValue);

                    return cIdx === 0 ? (
                      <th
                        key={col.key}
                        scope="row"
                        className={`px-4 py-3.5 text-xs font-semibold text-[#1E1E1E] sm:px-5 dark:text-gray-50 ${
                          useMono ? "font-mono break-all sm:break-normal" : "font-heading"
                        }`}
                      >
                        {cellValue}
                      </th>
                    ) : (
                      <td
                        key={col.key}
                        className="px-4 py-3.5 text-xs leading-relaxed text-gray-600 sm:px-5 sm:text-[13px] dark:text-gray-300"
                      >
                        {cellValue}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (kind === "componente" && block.content?.component) {
    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `sdk-comp-${index}`}
        className="scroll-mt-32 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-5 dark:border-gray-800 dark:bg-[#111827]"
      >
        <h3 className="font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">
          {block.content.component.componentName}
        </h3>
        {block.content.component.description && (
          <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {block.content.component.description}
          </p>
        )}
      </section>
    );
  }

  return null;
}

export default async function SdkInteropPage() {
  const cmsRecord = await getGuiaBySlug("sdk-interop");
  const activeGuide = cmsRecord ?? SDK_INTEROP_CMS_GUIDE;
  const blocks = (
    activeGuide.bloquesContenido && activeGuide.bloquesContenido.length > 0
      ? activeGuide.bloquesContenido
      : SDK_INTEROP_CMS_GUIDE.bloquesContenido
  )
    .slice()
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const tocItems: TocItem[] = blocks
    .map((block, idx) => getBlockAnchor(block, idx))
    .filter((item): item is TocItem => item !== null);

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
              href="/soluciones-compartidas"
              className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]"
            >
              Soluciones Compartidas
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#1E1E1E] dark:text-gray-50">
              SDK de Interoperabilidad
            </span>
          </nav>

          <Link
            href="/soluciones-compartidas/apis"
            className="hidden font-heading text-[11px] font-semibold text-[#CC0E35] hover:underline sm:inline-flex dark:text-[#F43F5E]"
          >
            Directorio de APIs →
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

      {/* Contenido principal + Tabla de contenido lateral */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-12 xl:flex-row xl:items-start">
          <div className="min-w-0 flex-1 space-y-12">
            {/* Hero editorial sobrio + fila tipográfica de metadatos */}
            <header className="space-y-5 border-b border-[#E5E7EB] pb-10 dark:border-gray-800">
              <p className="font-mono text-xs font-semibold tracking-wide text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                {SDK_INTEROP_METADATA.eyebrow} · Edición Pública
              </p>

              <h1 className="font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
                {activeGuide.titulo || SDK_INTEROP_METADATA.title}
              </h1>

              <p className="max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
                {activeGuide.resumenEjecutivo || SDK_INTEROP_METADATA.subtitle}
              </p>

              {/* Fila sobria de metadatos técnicos (sin cajas coloreadas ni bordes llamativos) */}
              <dl className="grid grid-cols-1 gap-x-6 gap-y-4 border-t border-[#E5E7EB] pt-5 sm:grid-cols-2 lg:grid-cols-4 dark:border-gray-800">
                {SDK_INTEROP_METADATA.summaryMetrics.map((metric) => (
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

            {/* Secciones técnicas modulares administrables desde el Backoffice */}
            <div className="space-y-10">
              {blocks.map((block, index) => (
                <ScrollReveal key={block.id || `sdk-sr-${index}`} delayMs={index === 0 ? 0 : 35}>
                  {renderModularBlock(block, index)}
                </ScrollReveal>
              ))}
            </div>

            {/* Siguientes pasos en el ecosistema Bogotá Stack */}
            <ScrollReveal>
              <section
                aria-labelledby="sdk-interop-next-steps"
                className="rounded-[8px] border border-[#E5E7EB] bg-[#F8F9FA] p-6 sm:p-8 dark:border-gray-800 dark:bg-[#111827]"
              >
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div className="space-y-2">
                    <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                      Alcaldía de Bogotá · Ecosistema Bogotá Stack
                    </p>
                    <h2
                      id="sdk-interop-next-steps"
                      className="font-heading text-xl font-bold text-[#1E1E1E] dark:text-gray-50"
                    >
                      Continúa la integración de tu entidad distrital
                    </h2>
                    <p className="max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      Complementa el uso del SDK modular con las especificaciones OpenAPI del
                      catálogo de APIs y las guías oficiales de vinculación para ofrecer servicios
                      ágiles a la ciudadanía.
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-3">
                    <Link
                      href="/soluciones-compartidas/apis"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[5px] bg-[#CC0E35] px-5 py-2.5 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#A60B2B] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
                    >
                      <span>Explorar APIs</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/guias-de-vinculacion"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[5px] border border-[#E5E7EB] bg-white px-5 py-2.5 font-heading text-xs font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-700 dark:bg-[#0B0F17] dark:text-gray-50 dark:hover:bg-gray-800"
                    >
                      <span>Ver Guías de Vinculación</span>
                    </Link>
                  </div>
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
