/**
 * Modelos de datos tipados para el Gestor de Contenidos (CMS) en Cloud Firestore
 * Alcaldía de Bogotá — Bogotá Stack
 */

import {
  type ContentBlock,
  type GuiaVinculacion,
  type GuideStatus,
  normalizeContentBlock,
  normalizeContentBlockType,
} from "@/types/guide";

export type CategoriaGuia =
  | "Gobernanza"
  | "Interoperabilidad"
  | "Diseño y UX"
  | "Arquitectura"
  | "Seguridad";

export type AudienciaGuia = "Directivo" | "UX / UI" | "Ingeniería";

export type EstadoGuia = "Publicado" | "Borrador" | "En Revisión";

export interface BloqueSeccionGuia {
  id?: string;
  subtitulo: string;
  cuerpoMarkdown: string;
  codigoOpcional?: string;
}

/**
 * Colección Firestore: `guias`
 */
export interface GuiaDistrital {
  id: string;
  codigo: string;
  slug: string;
  titulo: string;
  resumen: string;
  categoria: CategoriaGuia;
  audiencia: AudienciaGuia;
  estado: EstadoGuia;
  bloquesContenido: BloqueSeccionGuia[];
  /**
   * Bloques modulares estructurados (`texto`/`text`, `codigo`/`code`, `matrix`,
   * `diagram`, `alerta`/`alert`, `componente`/`ui_component`) conservados sin pérdida
   * al editar y publicar desde el Backoffice SGAB.
   */
  bloquesModulares?: ContentBlock[];
  fechaActualizacion: string;
  autor?: string;
}

export type CategoriaComponenteUI =
  | "Formularios"
  | "Navegación"
  | "Retroalimentación"
  | "Datos y Tablas"
  | "Layout";

export type EstadoPublicacion = "Publicado" | "Borrador";

export interface PropComponenteUI {
  nombre: string;
  tipo: string;
  requerido: boolean;
  descripcion: string;
}

/**
 * Colección Firestore: `componentes_ui`
 */
export interface ComponenteUI {
  id: string;
  slug: string;
  nombre: string;
  categoria: CategoriaComponenteUI;
  descripcion: string;
  estado: EstadoPublicacion;
  propsTabla: PropComponenteUI[];
  codigoTsx: string;
  codigoCssOpcional?: string;
  fechaActualizacion: string;
}

export type MetodoHttpAPI = "GET" | "POST" | "PUT" | "DELETE";

export type CategoriaAPI =
  | "Pagos"
  | "Autenticación"
  | "Notificaciones"
  | "Firma Digital"
  | "Interoperabilidad";

export type UbicacionParametroAPI = "path" | "query" | "header" | "body";

export interface ParametroAPI {
  nombre: string;
  ubicacion: UbicacionParametroAPI | string;
  tipo: string;
  requerido: boolean;
  descripcion: string;
}

/**
 * Colección Firestore: `apis_distritales`
 */
export interface EspecificacionAPI {
  id: string;
  slug: string;
  nombreServicio: string;
  metodo: MetodoHttpAPI;
  endpoint: string;
  categoria: CategoriaAPI;
  descripcion: string;
  estado: EstadoPublicacion;
  parametros: ParametroAPI[];
  requestEjemploJson: string;
  responseEjemploJson: string;
  ejemploCurl: string;
  fechaActualizacion: string;
}

export interface CmsActionResult<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export interface FiltroGuiaCMS {
  estado?: EstadoGuia | "Todos";
  categoria?: CategoriaGuia | "Todas";
  audiencia?: AudienciaGuia | "Todas";
  busqueda?: string;
}

export interface FiltroComponenteCMS {
  estado?: EstadoPublicacion | "Todos";
  categoria?: CategoriaComponenteUI | "Todas";
  busqueda?: string;
}

export interface FiltroApiCMS {
  metodo?: MetodoHttpAPI | "Todos";
  estado?: EstadoPublicacion | "Todos";
  categoria?: CategoriaAPI | "Todas";
  busqueda?: string;
}

export interface ResumenContadoresCMS {
  guias: {
    total: number;
    publicadas: number;
    borradores: number;
    enRevision: number;
  };
  componentes: {
    total: number;
    publicados: number;
    borradores: number;
  };
  apis: {
    total: number;
    publicadas: number;
    borradores: number;
  };
}

export const CATEGORIAS_GUIA: CategoriaGuia[] = [
  "Gobernanza",
  "Interoperabilidad",
  "Diseño y UX",
  "Arquitectura",
  "Seguridad",
];

export const AUDIENCIAS_GUIA: AudienciaGuia[] = ["Directivo", "UX / UI", "Ingeniería"];

export const ESTADOS_GUIA: EstadoGuia[] = ["Publicado", "Borrador", "En Revisión"];

export const CATEGORIAS_COMPONENTE_UI: CategoriaComponenteUI[] = [
  "Formularios",
  "Navegación",
  "Retroalimentación",
  "Datos y Tablas",
  "Layout",
];

export const METODOS_HTTP_API: MetodoHttpAPI[] = ["GET", "POST", "PUT", "DELETE"];

export const CATEGORIAS_API: CategoriaAPI[] = [
  "Pagos",
  "Autenticación",
  "Notificaciones",
  "Firma Digital",
  "Interoperabilidad",
];

export function generarSlugLimpio(texto: string, fallback = "recurso-distrital"): string {
  const limpio = (texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
  return limpio || fallback;
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<h[1-6][^>]*>.*?<\/h[1-6]>/gi, "")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li>/gi, "- ")
    .replace(/<\/li>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .trim();
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function markdownToSimpleHtml(subtitulo: string, markdown: string): string {
  const heading = subtitulo.trim() ? `<h2>${escapeHtml(subtitulo.trim())}</h2>` : "";
  const paragraphs = markdown
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      if (chunk.startsWith("- ")) {
        const items = chunk
          .split("\n")
          .map((line) => line.replace(/^-\s*/, "").trim())
          .filter(Boolean)
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join("");
        return `<ul>${items}</ul>`;
      }
      return `<p>${escapeHtml(chunk).replace(/\n/g, "<br />")}</p>`;
    })
    .join("");
  return `${heading}${paragraphs}`;
}

/**
 * Convierte bloques heredados (`ContentBlock[]`) o secciones nativas en `BloqueSeccionGuia[]`
 */
export function normalizarBloquesSeccionGuia(rawBlocks: unknown): BloqueSeccionGuia[] {
  if (!Array.isArray(rawBlocks) || rawBlocks.length === 0) {
    return [];
  }

  const secciones: BloqueSeccionGuia[] = [];

  for (let i = 0; i < rawBlocks.length; i++) {
    const item = rawBlocks[i] as Record<string, unknown>;
    if (!item || typeof item !== "object") continue;

    // Caso 1: Ya tiene estructura BloqueSeccionGuia ({ subtitulo, cuerpoMarkdown, codigoOpcional })
    if ("subtitulo" in item || "cuerpoMarkdown" in item) {
      secciones.push({
        id: (item.id as string) || `sec-${i + 1}`,
        subtitulo: String(item.subtitulo || `Sección ${i + 1}`),
        cuerpoMarkdown: String(item.cuerpoMarkdown || ""),
        codigoOpcional: item.codigoOpcional ? String(item.codigoOpcional) : undefined,
      });
      continue;
    }

    // Caso 2: Estructura ContentBlock previa ({ type, content })
    const rawBlock = item as unknown as ContentBlock;
    const block = normalizeContentBlock(rawBlock, i + 1);
    const canonicalType = normalizeContentBlockType(block.type);
    if (canonicalType === "texto" && block.content?.text?.html) {
      const html = block.content.text.html;
      const headingMatch = html.match(/<h[1-6][^>]*>(.*?)<\/h[1-6]>/i);
      const subtitulo = headingMatch?.[1]
        ? headingMatch[1].replace(/<[^>]+>/g, "").trim()
        : `Sección ${secciones.length + 1}`;
      const cuerpo = stripHtmlTags(html);
      secciones.push({
        id: block.id || `sec-${i + 1}`,
        subtitulo,
        cuerpoMarkdown: cuerpo,
      });
    } else if (canonicalType === "alerta" && block.content?.alert) {
      secciones.push({
        id: block.id || `sec-${i + 1}`,
        subtitulo: block.content.alert.title || "Nota Técnica",
        cuerpoMarkdown: block.content.alert.message || "",
      });
    } else if (canonicalType === "codigo" && block.content?.code) {
      // Si hay una sección previa sin código opcional, adjuntarlo o crear nueva sección
      const prev = secciones[secciones.length - 1];
      if (prev && !prev.codigoOpcional) {
        prev.codigoOpcional = block.content.code.code;
      } else {
        secciones.push({
          id: block.id || `sec-${i + 1}`,
          subtitulo: block.content.code.filename
            ? `Ejemplo técnico (${block.content.code.filename})`
            : `Fragmento de código ${secciones.length + 1}`,
          cuerpoMarkdown: "Implementación de referencia para equipos de las entidades distritales.",
          codigoOpcional: block.content.code.code,
        });
      }
    } else if (canonicalType === "componente" && block.content?.component) {
      secciones.push({
        id: block.id || `sec-${i + 1}`,
        subtitulo: block.content.component.componentName || "Componente Interactivo",
        cuerpoMarkdown: block.content.component.description || "",
      });
    } else if (canonicalType === "diagram" && block.content?.diagram) {
      secciones.push({
        id: block.id || `sec-${i + 1}`,
        subtitulo: block.content.diagram.title || "Diagrama de Arquitectura",
        cuerpoMarkdown: block.content.diagram.boundaryDescription || "",
        codigoOpcional: block.content.diagram.code,
      });
    } else if (canonicalType === "matrix" && block.content?.matrix) {
      const m = block.content.matrix;
      const summaryLines = (m.rows || [])
        .slice(0, 6)
        .map((row) =>
          (m.columns || []).map((col) => `${col.label}: ${row.cells[col.key] || "—"}`).join(" | "),
        )
        .map((line) => `- ${line}`)
        .join("\n");
      secciones.push({
        id: block.id || `sec-${i + 1}`,
        subtitulo: m.title || "Matriz Técnica",
        cuerpoMarkdown: [m.description || "", summaryLines].filter(Boolean).join("\n\n"),
      });
    }
  }

  return secciones;
}

/**
 * Extrae y normaliza bloques modulares (`ContentBlock[]`) preservando intactos
 * todos los tipos (`texto`, `codigo`, `matrix`, `diagram`, `alerta`, `componente`).
 */
export function normalizarBloquesModulares(rawBlocks: unknown): ContentBlock[] {
  if (!Array.isArray(rawBlocks) || rawBlocks.length === 0) {
    return [];
  }

  const out: ContentBlock[] = [];
  for (let i = 0; i < rawBlocks.length; i++) {
    const item = rawBlocks[i] as Record<string, unknown>;
    if (!item || typeof item !== "object") continue;

    if ("type" in item && "content" in item) {
      out.push(normalizeContentBlock(item as unknown as ContentBlock, out.length + 1));
    } else if ("subtitulo" in item || "cuerpoMarkdown" in item) {
      const converted = seccionesGuiaToContentBlocks([
        {
          id: (item.id as string) || `sec-${i + 1}`,
          subtitulo: String(item.subtitulo || ""),
          cuerpoMarkdown: String(item.cuerpoMarkdown || ""),
          codigoOpcional: item.codigoOpcional ? String(item.codigoOpcional) : undefined,
        },
      ]);
      for (const b of converted) {
        out.push({ ...b, order: out.length + 1 });
      }
    }
  }

  return out
    .slice()
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .map((b, idx) => ({ ...b, order: idx + 1 }));
}

/**
 * Convierte `BloqueSeccionGuia[]` en `ContentBlock[]` para renderizado público en `/guias-de-vinculacion/[slug]`
 */
export function seccionesGuiaToContentBlocks(secciones: BloqueSeccionGuia[]): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  let order = 1;

  for (let i = 0; i < secciones.length; i++) {
    const sec = secciones[i];
    if (sec.subtitulo?.trim() || sec.cuerpoMarkdown?.trim()) {
      blocks.push({
        id: sec.id || `b-sec-${i + 1}`,
        type: "texto",
        order: order++,
        content: {
          text: {
            html: markdownToSimpleHtml(sec.subtitulo || "", sec.cuerpoMarkdown || ""),
          },
        },
      });
    }
    if (sec.codigoOpcional?.trim()) {
      blocks.push({
        id: `${sec.id || `b-sec-${i + 1}`}-code`,
        type: "codigo",
        order: order++,
        content: {
          code: {
            language: "typescript",
            filename: sec.subtitulo
              ? `${generarSlugLimpio(sec.subtitulo, "snippet")}.ts`
              : "ejemplo.ts",
            code: sec.codigoOpcional.trim(),
          },
        },
      });
    }
  }

  return blocks;
}

/**
 * Normaliza un documento crudo de Firestore o `GuiaVinculacion` hacia `GuiaDistrital`
 */
export function normalizarGuiaDistrital(
  raw: Partial<GuiaDistrital> | Partial<GuiaVinculacion> | Record<string, unknown>,
): GuiaDistrital {
  const r = (raw || {}) as Record<string, unknown>;
  const titulo = String(r.titulo || r.title || "Nueva Guía Distrital").trim();
  const slug = String(r.slug || generarSlugLimpio(titulo, "guia-distrital")).trim();
  const codigo = String(r.codigo || r.numeroIdentificador || r.number || "1.1").trim();
  const resumen = String(r.resumen || r.resumenEjecutivo || r.summary || "").trim();

  const rawCat = String(r.categoria || r.categoriaPrincipal || r.category || "Gobernanza");
  const categoria: CategoriaGuia = (CATEGORIAS_GUIA as string[]).includes(rawCat)
    ? (rawCat as CategoriaGuia)
    : "Gobernanza";

  const rawAud =
    (r.audiencia as string) ||
    (Array.isArray(r.audiencias) ? (r.audiencias[0] as string) : undefined) ||
    (Array.isArray(r.audiences) ? (r.audiences[0] as string) : undefined) ||
    "Ingeniería";
  const audiencia: AudienciaGuia = (AUDIENCIAS_GUIA as string[]).includes(rawAud)
    ? (rawAud as AudienciaGuia)
    : "Ingeniería";

  const rawEstado = String(r.estado || r.status || "Borrador");
  const estado: EstadoGuia =
    rawEstado === "Revisión" || rawEstado === "En Revisión"
      ? "En Revisión"
      : rawEstado === "Publicado"
        ? "Publicado"
        : "Borrador";

  const modularSource =
    (Array.isArray(r.bloquesModulares) && r.bloquesModulares.length > 0
      ? r.bloquesModulares
      : null) ??
    (Array.isArray(r.bloquesContenido) &&
    r.bloquesContenido.some((b) => b && typeof b === "object" && "type" in b && "content" in b)
      ? r.bloquesContenido
      : null) ??
    (Array.isArray(r.blocks) && r.blocks.length > 0 ? r.blocks : null);

  const sourceBlocks = r.seccionesCms || r.bloquesContenido || r.blocks || [];
  const bloquesModulares = modularSource
    ? normalizarBloquesModulares(modularSource)
    : normalizarBloquesModulares(sourceBlocks);
  const bloquesContenido = normalizarBloquesSeccionGuia(
    modularSource ? bloquesModulares : sourceBlocks,
  );

  const fechaActualizacion = String(
    r.fechaActualizacion || r.ultimaModificacion || r.updatedAt || new Date().toISOString(),
  );

  const id = String(r.id || `guia-${slug}`);

  return {
    id,
    codigo,
    slug,
    titulo,
    resumen,
    categoria,
    audiencia,
    estado,
    bloquesContenido,
    bloquesModulares,
    fechaActualizacion,
    autor: "Alcaldía de Bogotá",
  };
}

/**
 * Sincroniza un `GuiaDistrital` hacia el contrato `GuiaVinculacion` consumido por las vistas públicas
 */
export function guiaDistritalToGuiaVinculacion(guia: GuiaDistrital): GuiaVinculacion {
  const legacyStatus: GuideStatus =
    guia.estado === "En Revisión"
      ? "Revisión"
      : guia.estado === "Publicado"
        ? "Publicado"
        : "Borrador";
  const contentBlocks =
    guia.bloquesModulares && guia.bloquesModulares.length > 0
      ? normalizarBloquesModulares(guia.bloquesModulares)
      : seccionesGuiaToContentBlocks(guia.bloquesContenido);

  return {
    id: guia.id,
    numeroIdentificador: guia.codigo,
    titulo: guia.titulo,
    slug: guia.slug,
    resumenEjecutivo: guia.resumen,
    estado: legacyStatus,
    categoriaPrincipal: guia.categoria,
    audiencias: [guia.audiencia],
    nivelAccesibilidad: "WCAG 2.2 AA",
    bloquesContenido: contentBlocks,
    ultimaModificacion: guia.fechaActualizacion,
    number: guia.codigo,
    title: guia.titulo,
    summary: guia.resumen,
    category: guia.categoria,
    status: legacyStatus,
    audiences: [guia.audiencia],
    accessibilityLevel: "WCAG 2.2 AA",
    badges: [guia.categoria],
    blocks: contentBlocks,
    author: "Alcaldía de Bogotá",
    updatedAt: guia.fechaActualizacion,
  };
}
