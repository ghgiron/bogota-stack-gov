import {
  BbConsentAdoptionRoutes,
  BbConsentLifecyclePhases,
  BbConsentTypedAuthorizations,
} from "@/components/building-blocks/BbConsentInteractiveBlocks";
import CodeBlock from "@/components/guias/CodeBlock";
import { GuideTocAside, type TocItem } from "@/components/guias/GuideTocAside";
import { GuidesSidebarNav } from "@/components/guias/GuidesSidebarNav";
import {
  DiagramaPrincipioOidc,
  MatrizResponsabilidadesVc,
  SecuenciaFlujoVc,
} from "@/components/guias/identity/VcAuthDiagrams";
import {
  DiagramaCicloIntegracion,
  DiagramaMomentosTipologias,
  MatrizAsociacionBb,
} from "@/components/guias/integracion/IntegracionPortalDiagrams";
import { LanguageClaroChecklist } from "@/components/guias/LanguageClaroChecklist";
import MaturityMatrixTable from "@/components/guias/MaturityMatrixTable";
import { VerticalStepperPlayground } from "@/components/guias/VerticalStepperPlayground";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getGuiaPublicadaBySlug, getGuias } from "@/lib/firebase/db";
import { type ContentBlock, normalizeContentBlockType } from "@/types/guide";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export const dynamic = "force-dynamic";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guia = await getGuiaPublicadaBySlug(params.slug);

  if (!guia) {
    return {
      title: "Guía de Vinculación no disponible | Alcaldía de Bogotá",
      description:
        "La guía solicitada no se encuentra publicada en el catálogo oficial de la Alcaldía de Bogotá.",
    };
  }

  const num = guia.numeroIdentificador || guia.number || "";
  const tit = guia.titulo || guia.title || "";
  const desc =
    guia.resumenEjecutivo ||
    guia.summary ||
    "Especificación técnica oficial de vinculación al Portal Transaccional de la Alcaldía de Bogotá.";

  return {
    title: `${num ? `Guía ${num}: ` : ""}${tit} | Alcaldía de Bogotá`,
    description: desc,
  };
}

function getBlockAnchor(block: ContentBlock, index: number): { id: string; label: string } {
  const id = `seccion-${index + 1}`;
  const kind = normalizeContentBlockType(block.type);
  if (kind === "texto" && block.content?.text?.html) {
    const match = block.content.text.html.match(/<h[23][^>]*>(.*?)<\/h[23]>/i);
    if (match?.[1]) {
      return { id, label: match[1].replace(/<[^>]+>/g, "").trim() };
    }
  }
  if (kind === "alerta" && block.content?.alert?.title) {
    return { id, label: block.content.alert.title };
  }
  if (kind === "componente" && block.content?.component?.componentName) {
    return { id, label: block.content.component.componentName };
  }
  if (kind === "diagram" && block.content?.diagram?.title) {
    return { id, label: block.content.diagram.title };
  }
  if (kind === "matrix" && block.content?.matrix?.title) {
    return { id, label: block.content.matrix.title };
  }
  if (kind === "codigo" && block.content?.code?.filename) {
    return { id, label: `Código: ${block.content.code.filename}` };
  }
  return { id, label: `Sección ${index + 1}` };
}

function renderContentBlock(block: ContentBlock, index: number) {
  const anchorId = `seccion-${index + 1}`;
  const kind = normalizeContentBlockType(block.type);

  if (kind === "texto" && block.content?.text?.html) {
    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `b-text-${index}`}
        className="scroll-mt-28 border-t border-[#E5E7EB] pt-10 first:border-t-0 first:pt-0 dark:border-gray-800"
      >
        <div
          className="prose prose-slate dark:prose-invert max-w-none text-sm leading-relaxed text-[#1E1E1E] sm:text-base dark:text-gray-100 prose-headings:font-heading prose-headings:font-bold prose-headings:text-[#1E1E1E] prose-h2:mb-5 prose-h2:mt-0 prose-h2:text-xl sm:prose-h2:text-2xl prose-h3:mb-3.5 prose-h3:mt-8 prose-h3:text-base sm:prose-h3:text-lg prose-h4:mb-2.5 prose-h4:mt-6 prose-p:mb-4 prose-p:leading-relaxed prose-p:text-gray-600 prose-strong:font-semibold prose-strong:text-[#1E1E1E] prose-ul:mb-5 prose-ul:list-disc prose-ul:space-y-2 prose-ul:pl-5 prose-ol:mb-5 prose-ol:list-decimal prose-ol:space-y-2 prose-ol:pl-5 prose-li:leading-relaxed prose-li:text-gray-600 prose-code:rounded prose-code:bg-[#F8F9FA] prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-xs prose-code:text-[#1E1E1E] dark:text-gray-50 dark:prose-headings:text-gray-50 dark:prose-p:text-gray-300 dark:prose-strong:text-gray-50 dark:prose-li:text-gray-300 dark:prose-code:bg-[#111827] dark:prose-code:text-gray-100"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Contenido administrado desde el CMS institucional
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
        key={block.id || `b-alert-${index}`}
        role="note"
        className="scroll-mt-28 border-l-2 border-[#CC0E35] bg-[#F8F9FA] py-4 pr-4 pl-5 dark:border-[#F43F5E] dark:bg-[#111827]"
      >
        {alert.title && (
          <h3 className="mb-2 font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">{alert.title}</h3>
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
        key={block.id || `b-code-${index}`}
        className="scroll-mt-28 w-full"
      >
        <CodeBlock
          code={block.content.code.code}
          language={block.content.code.language}
          title={block.content.code.filename}
        />
      </section>
    );
  }

  if (kind === "componente" && block.content?.component) {
    const comp = block.content.component;
    const cId = (comp.componentId || "").toLowerCase();

    if (cId === "checklist" || cId === "language-claro-checklist") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <LanguageClaroChecklist />
        </section>
      );
    }

    if (cId === "stepper" || cId === "vertical-stepper") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <VerticalStepperPlayground />
        </section>
      );
    }

    if (cId === "maturity-matrix") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <MaturityMatrixTable />
        </section>
      );
    }

    if (cId === "bb-consent-lifecycle-phases") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <BbConsentLifecyclePhases />
        </section>
      );
    }

    if (cId === "bb-consent-adoption-routes") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <BbConsentAdoptionRoutes />
        </section>
      );
    }

    if (cId === "bb-consent-capture-widget") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <BbConsentTypedAuthorizations />
        </section>
      );
    }

    if (cId === "diagrama-principio-oidc") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <DiagramaPrincipioOidc
            title={typeof comp.props?.title === "string" ? comp.props.title : comp.componentName}
            caption={typeof comp.props?.caption === "string" ? comp.props.caption : undefined}
          />
        </section>
      );
    }

    if (cId === "matriz-responsabilidades-vc") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <MatrizResponsabilidadesVc
            title={typeof comp.props?.title === "string" ? comp.props.title : comp.componentName}
            caption={typeof comp.props?.caption === "string" ? comp.props.caption : undefined}
          />
        </section>
      );
    }

    if (cId === "secuencia-flujo-vc") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <SecuenciaFlujoVc
            title={typeof comp.props?.title === "string" ? comp.props.title : comp.componentName}
            caption={typeof comp.props?.caption === "string" ? comp.props.caption : undefined}
          />
        </section>
      );
    }

    if (cId === "diagrama-ciclo-integracion") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <DiagramaCicloIntegracion
            title={typeof comp.props?.title === "string" ? comp.props.title : comp.componentName}
            caption={typeof comp.props?.caption === "string" ? comp.props.caption : undefined}
          />
        </section>
      );
    }

    if (cId === "diagrama-momentos-tipologias") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <DiagramaMomentosTipologias
            title={typeof comp.props?.title === "string" ? comp.props.title : comp.componentName}
            caption={typeof comp.props?.caption === "string" ? comp.props.caption : undefined}
          />
        </section>
      );
    }

    if (cId === "matriz-asociacion-bb") {
      return (
        <section
          id={anchorId}
          tabIndex={-1}
          key={block.id || `b-comp-${index}`}
          className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
        >
          <MatrizAsociacionBb
            title={typeof comp.props?.title === "string" ? comp.props.title : comp.componentName}
            caption={typeof comp.props?.caption === "string" ? comp.props.caption : undefined}
          />
        </section>
      );
    }

    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `b-comp-${index}`}
        className="scroll-mt-28 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
      >
        <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">{comp.componentName}</h3>
        {comp.description && (
          <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{comp.description}</p>
        )}
      </section>
    );
  }

  if (kind === "diagram" && block.content?.diagram) {
    const diag = block.content.diagram;
    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `b-diag-${index}`}
        className="scroll-mt-28 space-y-3 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
      >
        <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
          {diag.title || "Diagrama de Arquitectura"}
        </h3>
        {diag.boundaryDescription && (
          <p className="text-sm text-gray-600 dark:text-gray-400">{diag.boundaryDescription}</p>
        )}
        <div className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 font-mono text-xs text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
          <pre className="whitespace-pre-wrap">{diag.code}</pre>
        </div>
      </section>
    );
  }

  if (kind === "matrix" && block.content?.matrix) {
    const m = block.content.matrix;
    return (
      <section
        id={anchorId}
        tabIndex={-1}
        key={block.id || `b-matrix-${index}`}
        className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
      >
        <div>
          <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
            {m.title || "Matriz Técnica"}
          </h3>
          {m.description && <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{m.description}</p>}
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label={m.title || "Matriz técnica"}
          className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827]"
        >
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
              <tr>
                {m.columns?.map((col) => (
                  <th key={col.key} scope="col" className="px-4 py-3.5">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-[#111827]">
              {m.rows?.map((row, rIdx) => (
                <tr key={row.id || rIdx} className="align-top hover:bg-[#F8F9FA]/60 dark:hover:bg-gray-800">
                  {m.columns?.map((col) => (
                    <td key={col.key} className="px-4 py-3.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                      {row.cells[col.key] || "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  return null;
}

export default async function GuiaDetallePage({ params }: PageProps) {
  if (params.slug === "kit-ui-bogota" || params.slug === "kit-ui") {
    redirect("/kit-ui");
  }

  const [guia, allGuias] = await Promise.all([
    getGuiaPublicadaBySlug(params.slug),
    getGuias({ status: "Publicado" }),
  ]);

  if (!guia) {
    notFound();
  }

  const currentIndex = allGuias.findIndex(
    (g) =>
      g.slug === guia.slug ||
      g.id === guia.id ||
      g.numeroIdentificador === guia.numeroIdentificador,
  );
  const prevGuide = currentIndex > 0 ? allGuias[currentIndex - 1] : null;
  const nextGuide =
    currentIndex >= 0 && currentIndex < allGuias.length - 1 ? allGuias[currentIndex + 1] : null;

  const sortedBlocks = (
    guia.bloquesContenido && guia.bloquesContenido.length > 0
      ? guia.bloquesContenido
      : guia.blocks || []
  )
    .slice()
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const tocItems: TocItem[] = sortedBlocks.map((b, i) => getBlockAnchor(b, i));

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
          <span className="truncate font-medium text-[#1E1E1E] dark:text-gray-50">
            {guia.numeroIdentificador || guia.number} {guia.titulo || guia.title}
          </span>
        </div>
      </div>

      {/* Layout de 3 Columnas: Índice Izquierdo · Lectura Editorial Continua · En esta página */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <GuidesSidebarNav activeGuideSlug={guia.slug} guides={allGuias} />

          <article className="min-w-0 flex-1 space-y-10">
            <header className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                Guía {guia.numeroIdentificador || guia.number || "1.X"} · Alcaldía de Bogotá
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
                {guia.titulo || guia.title}
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
                {guia.resumenEjecutivo || guia.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-6 text-xs text-gray-500 dark:text-gray-400">
                <span>
                  Audiencia:{" "}
                  <strong className="font-medium text-[#1E1E1E] dark:text-gray-50">
                    {(guia.audiencias || guia.audiences || ["General"]).join(", ")}
                  </strong>
                </span>
                <span>
                  Accesibilidad:{" "}
                  <strong className="font-medium text-[#1E1E1E] dark:text-gray-50">
                    {guia.nivelAccesibilidad || guia.accessibilityLevel || "WCAG 2.2 AA"}
                  </strong>
                </span>
              </div>
            </header>

            <div className="space-y-10">
              {sortedBlocks.length > 0 ? (
                sortedBlocks.map((block, idx) => (
                  <ScrollReveal key={block.id || `sr-block-${idx}`} delayMs={idx === 0 ? 0 : 40}>
                    {renderContentBlock(block, idx)}
                  </ScrollReveal>
                ))
              ) : (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Esta guía se encuentra en actualización editorial dentro del repositorio de la
                  Alcaldía de Bogotá.
                </p>
              )}
            </div>

            <nav
              aria-label="Navegación secuencial entre guías"
              className="grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2 dark:border-gray-800"
            >
              {prevGuide ? (
                <Link
                  href={`/guias-de-vinculacion/${prevGuide.slug}`}
                  className="group flex items-center gap-3 py-2 transition-colors"
                >
                  <ArrowLeft
                    className="h-4 w-4 shrink-0 text-gray-500 group-hover:text-[#CC0E35] dark:text-gray-400 dark:group-hover:text-[#F43F5E]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-gray-500 uppercase dark:text-gray-400">Anterior</span>
                    <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E] group-hover:text-[#CC0E35] dark:text-gray-50 dark:group-hover:text-[#F43F5E]">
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
                  className="group flex items-center justify-between gap-3 py-2 text-right transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] text-gray-500 uppercase dark:text-gray-400">Siguiente</span>
                    <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E] group-hover:text-[#CC0E35] dark:text-gray-50 dark:group-hover:text-[#F43F5E]">
                      {nextGuide.numeroIdentificador || nextGuide.number}{" "}
                      {nextGuide.titulo || nextGuide.title}
                    </span>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-gray-500 group-hover:text-[#CC0E35] dark:text-gray-400 dark:group-hover:text-[#F43F5E]"
                    aria-hidden="true"
                  />
                </Link>
              ) : (
                <div />
              )}
            </nav>
          </article>

          <GuideTocAside items={tocItems} />
        </div>
      </div>
    </div>
  );
}
