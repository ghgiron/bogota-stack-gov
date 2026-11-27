/**
 * Tipos y modelos de datos para el CMS de Guías de Vinculación
 * Ecosistema Bogotá Stack - Alcaldía de Bogotá
 */

export type GuideStatus = "Borrador" | "Revisión" | "En Revisión" | "Publicado";

export type AudienceType = "UX / UI" | "Ingeniería" | "Directivo";

export type ContentBlockType =
  | "texto"
  | "text"
  | "codigo"
  | "code"
  | "componente"
  | "ui_component"
  | "alerta"
  | "alert"
  | "diagram"
  | "diagrama"
  | "matrix"
  | "matriz";

export type CanonicalContentBlockType =
  | "texto"
  | "codigo"
  | "componente"
  | "alerta"
  | "diagram"
  | "matrix";

export function normalizeContentBlockType(type: string | undefined): CanonicalContentBlockType {
  switch ((type || "").toLowerCase().trim()) {
    case "text":
    case "texto":
      return "texto";
    case "code":
    case "codigo":
      return "codigo";
    case "ui_component":
    case "componente":
      return "componente";
    case "alert":
    case "alerta":
      return "alerta";
    case "diagram":
    case "diagrama":
      return "diagram";
    case "matrix":
    case "matriz":
      return "matrix";
    default:
      return "texto";
  }
}

export function normalizeContentBlock(raw: ContentBlock, fallbackOrder = 1): ContentBlock {
  return {
    ...raw,
    id: raw.id || `block-${fallbackOrder}`,
    type: normalizeContentBlockType(raw.type),
    order: typeof raw.order === "number" && raw.order > 0 ? raw.order : fallbackOrder,
    content: raw.content || {},
  };
}

export interface TextBlockContent {
  html: string;
}

export interface CodeBlockContent {
  language: string;
  code: string;
  filename?: string;
}

export interface ComponentBlockContent {
  componentId: string;
  componentName: string;
  description?: string;
  props?: Record<string, unknown>;
}

export interface AlertBlockContent {
  variant: "info" | "warning" | "success" | "error";
  title?: string;
  message: string;
}

export type DiagramType =
  | "C4 Contexto / Contenedores"
  | "Diagrama de Secuencia"
  | "Flujo de Gobernanza"
  | "c4"
  | "sequence"
  | "governance";

export interface DiagramBlockContent {
  type?: DiagramType;
  diagramType?: DiagramType;
  title: string;
  boundaryDescription?: string;
  code: string;
  format?: "mermaid" | "svg";
}

export interface MatrixColumn {
  key: string;
  label: string;
}

export interface MatrixRow {
  id: string;
  cells: Record<string, string>;
  status?: "success" | "error" | "danger" | "warning" | "neutral";
  statusBadge?: "success" | "danger" | "warning" | "neutral";
  statusText?: string;
}

export interface MatrixBlockContent {
  title: string;
  description?: string;
  columns: MatrixColumn[];
  rows: MatrixRow[];
}

export interface ContentBlock {
  id: string;
  type: ContentBlockType;
  order: number;
  content: {
    text?: TextBlockContent;
    code?: CodeBlockContent;
    component?: ComponentBlockContent;
    alert?: AlertBlockContent;
    diagram?: DiagramBlockContent;
    matrix?: MatrixBlockContent;
  };
}

export interface GuiaVinculacion {
  id?: string;
  numeroIdentificador: string;
  titulo: string;
  slug: string;
  resumenEjecutivo: string;
  estado: GuideStatus;
  categoriaPrincipal: string;
  audiencias: string[];
  // Atributos Técnicos
  nivelAccesibilidad: string;
  // Bloques de Contenido (JSON estructurado)
  bloquesContenido: ContentBlock[];
  ultimaModificacion: string;

  // Propiedades opcionales de compatibilidad para interoperabilidad de componentes existentes
  number?: string;
  title?: string;
  summary?: string;
  category?: string;
  status?: GuideStatus;
  audiences?: AudienceType[];
  accessibilityLevel?: string;
  badges?: string[];
  blocks?: ContentBlock[];
  repoUrl?: string;
  relatedGuides?: string[];
  author?: string;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Función normalizadora que garantiza la coherencia bidireccional entre la interfaz
 * estricta en español (GuiaVinculacion) y los aliases heredados de vistas previas.
 */
export function normalizeGuia(
  raw: Partial<GuiaVinculacion> | Record<string, unknown>,
): GuiaVinculacion {
  const r = (raw || {}) as Record<string, unknown>;
  const numeroIdentificador = (r.numeroIdentificador as string) || (r.number as string) || "1.X";
  const titulo = (r.titulo as string) || (r.title as string) || "Nueva Guía";
  const slug =
    (r.slug as string) ||
    titulo
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "") ||
    "guia-sin-slug";
  const resumenEjecutivo = (r.resumenEjecutivo as string) || (r.summary as string) || "";
  const estado: GuideStatus = (r.estado as GuideStatus) || (r.status as GuideStatus) || "Borrador";
  const categoriaPrincipal =
    (r.categoriaPrincipal as string) || (r.category as string) || "General";
  const audiencias: string[] = (r.audiencias as string[]) ||
    (r.audiences as string[]) || ["UX / UI"];
  const nivelAccesibilidad =
    (r.nivelAccesibilidad as string) || (r.accessibilityLevel as string) || "WCAG 2.2 AA";
  const rawBlocks =
    (r.bloquesModulares as unknown[]) ||
    (r.bloquesContenido as unknown[]) ||
    (r.blocks as unknown[]) ||
    [];
  const bloquesContenido: ContentBlock[] = rawBlocks.flatMap((item, idx) => {
    const obj = (item || {}) as Record<string, unknown>;
    if ("subtitulo" in obj || "cuerpoMarkdown" in obj) {
      const sub = String(obj.subtitulo || "").trim();
      const body = String(obj.cuerpoMarkdown || "").trim();
      const codeOpt = obj.codigoOpcional ? String(obj.codigoOpcional).trim() : "";
      const out: ContentBlock[] = [];
      if (sub || body) {
        const safeSub = sub.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const safeBody = body
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean)
          .map((p) => {
            if (p.startsWith("- ")) {
              const items = p
                .split("\n")
                .map((line) => line.replace(/^-\s*/, "").trim())
                .filter(Boolean)
                .map(
                  (li) =>
                    `<li>${li.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</li>`,
                )
                .join("");
              return `<ul>${items}</ul>`;
            }
            return `<p>${p.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br />")}</p>`;
          })
          .join("");
        out.push({
          id: (obj.id as string) || `cms-sec-${idx + 1}`,
          type: "texto",
          order: idx * 2 + 1,
          content: {
            text: {
              html: `${safeSub ? `<h2>${safeSub}</h2>` : ""}${safeBody}`,
            },
          },
        });
      }
      if (codeOpt) {
        out.push({
          id: `${(obj.id as string) || `cms-sec-${idx + 1}`}-code`,
          type: "codigo",
          order: idx * 2 + 2,
          content: {
            code: {
              language: "typescript",
              code: codeOpt,
            },
          },
        });
      }
      return out;
    }
    return [normalizeContentBlock(item as ContentBlock, idx + 1)];
  });
  const now = new Date().toISOString();
  const ultimaModificacion =
    (r.ultimaModificacion as string) ||
    (r.fechaActualizacion as string) ||
    (r.updatedAt as string) ||
    now;

  return {
    id: r.id as string | undefined,
    numeroIdentificador: (r.codigo as string) || numeroIdentificador,
    titulo,
    slug,
    resumenEjecutivo: (r.resumen as string) || resumenEjecutivo,
    estado,
    categoriaPrincipal: (r.categoria as string) || categoriaPrincipal,
    audiencias: r.audiencia ? [String(r.audiencia)] : audiencias,
    nivelAccesibilidad,
    bloquesContenido,
    ultimaModificacion,

    // Aliases para máxima compatibilidad
    number: (r.codigo as string) || numeroIdentificador,
    title: titulo,
    summary: (r.resumen as string) || resumenEjecutivo,
    status: estado,
    category: (r.categoria as string) || categoriaPrincipal,
    audiences: (r.audiencia ? [r.audiencia] : audiencias) as AudienceType[],
    accessibilityLevel: nivelAccesibilidad,
    badges: (r.badges as string[]) || [(r.categoria as string) || categoriaPrincipal],
    blocks: bloquesContenido,
    repoUrl: (r.repoUrl as string) || "",
    relatedGuides: (r.relatedGuides as string[]) || [],
    author: "Alcaldía de Bogotá",
    createdAt: (r.createdAt as string) || now,
    updatedAt: ultimaModificacion,
  };
}

/**
 * Modelo de compatibilidad con repositorios heredados y APIs existentes
 */
export interface Guide {
  id: string;
  title: string;
  content: string; // Formato Markdown
  status: GuideStatus;
  updatedAt: string; // Fecha ISO
  createdAt: string; // Fecha ISO
  slug?: string;
  category?: string;
  author?: string;
  summary?: string;
  number?: string;
  audiences?: AudienceType[];
  accessibilityLevel?: string;
  badges?: string[];
  blocks?: ContentBlock[];
  repoUrl?: string;
  relatedGuides?: string[];
}

export type CreateGuideDTO = Omit<Guide, "id" | "updatedAt" | "createdAt"> & {
  slug?: string;
  category?: string;
  author?: string;
  summary?: string;
  number?: string;
  audiences?: AudienceType[];
  blocks?: ContentBlock[];
};

export type UpdateGuideDTO = Partial<CreateGuideDTO> & {
  status?: GuideStatus;
};

export interface GuideFilter {
  status?: GuideStatus | string;
  category?: string;
  search?: string;
  audience?: string;
}
