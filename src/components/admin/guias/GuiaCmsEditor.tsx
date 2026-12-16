"use client";

import { BlockEditor } from "@/components/admin/guias/BlockEditor";
import { guardarGuia } from "@/lib/actions/cms";
import {
  AUDIENCIAS_GUIA,
  type AudienciaGuia,
  type BloqueSeccionGuia,
  CATEGORIAS_GUIA,
  type CategoriaGuia,
  ESTADOS_GUIA,
  type EstadoGuia,
  type GuiaDistrital,
  generarSlugLimpio,
  normalizarBloquesModulares,
  seccionesGuiaToContentBlocks,
} from "@/types/cms";
import { type ContentBlock, normalizeContentBlockType } from "@/types/guide";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Code2,
  ExternalLink,
  Layers,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type React from "react";
import { useId, useRef, useState } from "react";

interface GuiaCmsEditorProps {
  initialGuia: GuiaDistrital | null;
}

interface SeccionDraft extends BloqueSeccionGuia {
  rowKey: string;
  mostrarCodigo: boolean;
}

export const GuiaCmsEditor: React.FC<GuiaCmsEditorProps> = ({ initialGuia }) => {
  const router = useRouter();
  const baseId = useId();
  const tituloInputRef = useRef<HTMLInputElement>(null);

  const [codigo, setCodigo] = useState(initialGuia?.codigo || "1.12");
  const [titulo, setTitulo] = useState(initialGuia?.titulo || "");
  const [slug, setSlug] = useState(initialGuia?.slug || "");
  const [resumen, setResumen] = useState(initialGuia?.resumen || "");
  const [categoria, setCategoria] = useState<CategoriaGuia>(
    initialGuia?.categoria || "Interoperabilidad",
  );
  const [audiencia, setAudiencia] = useState<AudienciaGuia>(
    initialGuia?.audiencia || "Ingeniería",
  );
  const [estado, setEstado] = useState<EstadoGuia>(initialGuia?.estado || "Borrador");

  const initialModularBlocks = initialGuia?.bloquesModulares
    ? normalizarBloquesModulares(initialGuia.bloquesModulares)
    : [];
  const hasRichModularBlocks = initialModularBlocks.some((b) => {
    const kind = normalizeContentBlockType(b.type);
    return kind === "matrix" || kind === "diagram" || kind === "alerta" || kind === "componente";
  });

  const [editorMode, setEditorMode] = useState<"modular" | "secciones">(
    hasRichModularBlocks ? "modular" : "secciones",
  );
  const [bloquesModulares, setBloquesModulares] = useState<ContentBlock[]>(() => {
    if (initialModularBlocks.length > 0) {
      return initialModularBlocks;
    }
    if (initialGuia && initialGuia.bloquesContenido.length > 0) {
      return seccionesGuiaToContentBlocks(initialGuia.bloquesContenido);
    }
    return [
      {
        id: "block-init-1",
        type: "texto",
        order: 1,
        content: {
          text: {
            html: "<h2>1. Propósito y alcance distrital</h2><p>Describe de manera clara y concisa cómo esta guía mejora los servicios digitales orientados a la ciudadanía.</p>",
          },
        },
      },
    ];
  });

  const [secciones, setSecciones] = useState<SeccionDraft[]>(() => {
    if (initialGuia && initialGuia.bloquesContenido.length > 0) {
      return initialGuia.bloquesContenido.map((sec, idx) => ({
        id: sec.id || `sec-${idx + 1}`,
        rowKey: sec.id || `sec-key-${idx + 1}`,
        subtitulo: sec.subtitulo,
        cuerpoMarkdown: sec.cuerpoMarkdown,
        codigoOpcional: sec.codigoOpcional || "",
        mostrarCodigo: Boolean(sec.codigoOpcional?.trim()),
      }));
    }
    return [
      {
        id: "sec-1",
        rowKey: `sec-init-${Date.now()}`,
        subtitulo: "1. Propósito y alcance distrital",
        cuerpoMarkdown:
          "Describe de manera clara y concisa cómo esta guía mejora los servicios digitales orientados a la ciudadanía.",
        codigoOpcional: "",
        mostrarCodigo: false,
      },
    ];
  });

  const [errors, setErrors] = useState<{ titulo?: string; form?: string }>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleTituloChange = (val: string) => {
    setTitulo(val);
    if (errors.titulo && val.trim()) {
      setErrors((prev) => ({ ...prev, titulo: undefined }));
    }
    if (!initialGuia?.id) {
      setSlug(generarSlugLimpio(val, "guia-distrital"));
    }
  };

  const handleAddSection = () => {
    setSecciones((prev) => [
      ...prev,
      {
        id: `sec-${Date.now()}`,
        rowKey: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        subtitulo: `${prev.length + 1}. Nueva sección técnica`,
        cuerpoMarkdown: "",
        codigoOpcional: "",
        mostrarCodigo: false,
      },
    ]);
  };

  const handleMoveSection = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= secciones.length) return;
    setSecciones((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  const handleRemoveSection = (rowKey: string) => {
    setSecciones((prev) => prev.filter((s) => s.rowKey !== rowKey));
  };

  const handleUpdateSection = (
    rowKey: string,
    field: "subtitulo" | "cuerpoMarkdown" | "codigoOpcional" | "mostrarCodigo",
    value: string | boolean,
  ) => {
    setSecciones((prev) =>
      prev.map((s) => (s.rowKey === rowKey ? { ...s, [field]: value } : s)),
    );
  };

  const persistGuia = async (estadoDestino: EstadoGuia) => {
    if (!titulo.trim()) {
      setErrors({ titulo: "El título de la guía es obligatorio." });
      tituloInputRef.current?.focus();
      return;
    }

    try {
      setSaving(true);
      setErrors({});
      setNotice(null);

      const bloquesLimpiados: BloqueSeccionGuia[] = secciones
        .filter((s) => s.subtitulo.trim() || s.cuerpoMarkdown.trim() || s.codigoOpcional?.trim())
        .map((s, idx) => ({
          id: s.id || `sec-${idx + 1}`,
          subtitulo: s.subtitulo.trim() || `Sección ${idx + 1}`,
          cuerpoMarkdown: s.cuerpoMarkdown.trim(),
          codigoOpcional:
            s.mostrarCodigo && s.codigoOpcional?.trim() ? s.codigoOpcional.trim() : undefined,
        }));

      const modularesParaGuardar: ContentBlock[] | undefined =
        editorMode === "modular"
          ? normalizarBloquesModulares(bloquesModulares)
          : hasRichModularBlocks
            ? normalizarBloquesModulares(bloquesModulares)
            : seccionesGuiaToContentBlocks(bloquesLimpiados);

      const res = await guardarGuia({
        id: initialGuia?.id,
        codigo: codigo.trim() || "1.1",
        slug: slug.trim() || generarSlugLimpio(titulo, "guia-distrital"),
        titulo: titulo.trim(),
        resumen: resumen.trim(),
        categoria,
        audiencia,
        estado: estadoDestino,
        bloquesContenido: bloquesLimpiados,
        bloquesModulares: modularesParaGuardar,
      });

      if (res.success && res.data) {
        setEstado(estadoDestino);
        setNotice(res.message);
        if (!initialGuia?.id) {
          router.push(`/admin/guias/${res.data.id}`);
        } else {
          router.refresh();
        }
      } else {
        setErrors({ form: res.message });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await persistGuia(estado);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6 pb-16">
      {/* Barra superior de acciones rápidas y estado */}
      <div className="flex flex-col gap-4 rounded-[8px] border border-[#E5E7EB] bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/guias"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Volver al listado</span>
          </Link>

          {initialGuia?.slug && (
            <Link
              href={
                (slug || initialGuia.slug) === "bb-consent"
                  ? "/soluciones-compartidas/bb-consent"
                  : (slug || initialGuia.slug) === "sdk-interop"
                    ? "/soluciones-compartidas/sdk-interop"
                    : (slug || initialGuia.slug) === "autenticacion-cv"
                      ? "/soluciones-compartidas/autenticacion-cv"
                      : `/guias-de-vinculacion/${slug || initialGuia.slug}`
              }
              target="_blank"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1.5 text-xs font-medium text-[#1E1E1E] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:text-[#F43F5E]"
            >
              <span>Ver en portal público</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor={`${baseId}-estado`} className="text-xs font-semibold text-gray-600 dark:text-gray-400">
            Estado:
          </label>
          <select
            id={`${baseId}-estado`}
            name="estado"
            value={estado}
            onChange={(e) => setEstado(e.target.value as EstadoGuia)}
            className="min-h-[40px] rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
          >
            {ESTADOS_GUIA.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={saving}
            onClick={() => persistGuia("Borrador")}
            className="inline-flex min-h-[40px] items-center justify-center rounded-[5px] border border-[#E5E7EB] bg-white px-4 py-2 font-heading text-xs font-semibold text-[#1E1E1E] hover:bg-[#F8F9FA] disabled:opacity-60 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
          >
            Guardar Borrador
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-4 py-2 font-heading text-xs font-semibold text-white hover:bg-[#a80b2b] disabled:opacity-60 dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
          >
            {saving && <RefreshCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
            <span>{estado === "Publicado" ? "Guardar y Publicar" : "Guardar cambios"}</span>
          </button>
        </div>
      </div>

      {notice && (
        <div
          role="status"
          className="rounded-[6px] border border-[#E5E7EB] border-l-2 border-l-[#CC0E35] bg-white px-4 py-3 text-xs font-medium text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
        >
          {notice}
        </div>
      )}

      {errors.form && (
        <div
          role="status"
          className="rounded-[6px] border border-[#E5E7EB] border-l-2 border-l-[#CC0E35] bg-white px-4 py-3 text-xs font-medium text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-[#F43F5E]"
        >
          Error: {errors.form}
        </div>
      )}

      {/* Bloque 1: Metadatos de la Guía */}
      <fieldset className="space-y-4 rounded-[8px] border border-[#E5E7EB] bg-white p-6 dark:border-gray-800 dark:bg-[#111827]">
        <legend className="px-1 font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
          1. Identificación y clasificación editorial
        </legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="flex flex-col gap-1 sm:col-span-2">
            <label htmlFor={`${baseId}-codigo`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
              Código
            </label>
            <input
              id={`${baseId}-codigo`}
              name="codigo"
              type="text"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              autoCorrect="off"
              spellCheck={false}
              placeholder="1.1"
              className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 font-mono text-sm font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
            />
          </div>

          <div className="flex flex-col gap-1 sm:col-span-6">
            <label htmlFor={`${baseId}-titulo`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
              Título de la Guía <span className="text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true">*</span>
            </label>
            <input
              ref={tituloInputRef}
              id={`${baseId}-titulo`}
              name="titulo"
              type="text"
              required
              value={titulo}
              onChange={(e) => handleTituloChange(e.target.value)}
              onBlur={() => {
                if (!titulo.trim()) {
                  setErrors((prev) => ({
                    ...prev,
                    titulo: "El título de la guía es obligatorio.",
                  }));
                }
              }}
              aria-invalid={Boolean(errors.titulo)}
              aria-describedby={errors.titulo ? `${baseId}-titulo-err` : undefined}
              placeholder="Ej. Lineamiento de Interoperabilidad para Trámites"
              className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
            />
            {errors.titulo && (
              <p id={`${baseId}-titulo-err`} className="text-xs font-medium text-[#CC0E35] dark:text-[#F43F5E]">
                Error: {errors.titulo}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1 sm:col-span-4">
            <label htmlFor={`${baseId}-slug`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
              Ruta amigable (slug)
            </label>
            <input
              id={`${baseId}-slug`}
              name="slug"
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="lineamiento-interoperabilidad"
              className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-2 font-mono text-xs text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label htmlFor={`${baseId}-cat`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
              Categoría Temática
            </label>
            <select
              id={`${baseId}-cat`}
              name="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value as CategoriaGuia)}
              className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
            >
              {CATEGORIAS_GUIA.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="flex flex-col gap-1.5">
            <legend className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">Audiencia Principal</legend>
            <div className="flex flex-wrap items-center gap-4 pt-1.5">
              {AUDIENCIAS_GUIA.map((aud) => (
                <div key={aud} className="flex items-center gap-2">
                  <input
                    id={`${baseId}-aud-${aud}`}
                    type="radio"
                    name="audiencia"
                    value={aud}
                    checked={audiencia === aud}
                    onChange={() => setAudiencia(aud)}
                    className="h-4 w-4 accent-[#CC0E35]"
                  />
                  <label htmlFor={`${baseId}-aud-${aud}`} className="text-sm text-[#1E1E1E] dark:text-gray-50">
                    {aud}
                  </label>
                </div>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`${baseId}-resumen`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
            Resumen Ejecutivo (máximo 3 líneas)
          </label>
          <textarea
            id={`${baseId}-resumen`}
            name="resumen"
            rows={2}
            value={resumen}
            onChange={(e) => setResumen(e.target.value)}
            placeholder="Síntesis clara del alcance de la guía para los equipos de las entidades y beneficio para la ciudadanía..."
            className="rounded-[5px] border border-[#E5E7EB] bg-white p-3 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
          />
        </div>
      </fieldset>

      {/* Bloque 2: Contenido Modular SGAB (sin pérdida) o Secciones Markdown */}
      <fieldset className="space-y-4 rounded-[8px] border border-[#E5E7EB] bg-white p-6 dark:border-gray-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <legend className="px-1 font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
            {editorMode === "modular"
              ? `2. Bloques modulares SGAB (${bloquesModulares.length})`
              : `2. Secciones de contenido (${secciones.length})`}
          </legend>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] p-0.5 dark:border-gray-800 dark:bg-[#111827]">
              <button
                type="button"
                onClick={() => {
                  if (editorMode === "secciones" && !hasRichModularBlocks) {
                    setBloquesModulares(seccionesGuiaToContentBlocks(secciones));
                  }
                  setEditorMode("modular");
                }}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[4px] px-3 py-1 text-xs font-heading font-semibold transition-colors ${
                  editorMode === "modular"
                    ? "bg-[#CC0E35] text-white dark:bg-[#E11D48]"
                    : "text-gray-600 hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bloques modulares</span>
              </button>
              <button
                type="button"
                disabled={hasRichModularBlocks}
                title={
                  hasRichModularBlocks
                    ? "Esta guía contiene matrices, diagramas, alertas o componentes UI. Usa el editor modular para conservarlos intactos."
                    : "Cambiar a vista simplificada de secciones"
                }
                onClick={() => setEditorMode("secciones")}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[4px] px-3 py-1 text-xs font-heading font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                  editorMode === "secciones"
                    ? "bg-[#CC0E35] text-white dark:bg-[#E11D48]"
                    : "text-gray-600 hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
                }`}
              >
                <span>Secciones simples</span>
              </button>
            </div>

            {editorMode === "secciones" && (
              <button
                type="button"
                onClick={handleAddSection}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-3.5 py-2 font-heading text-xs font-semibold text-white hover:bg-[#a80b2b] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Agregar sección</span>
              </button>
            )}
          </div>
        </div>

        {editorMode === "modular" ? (
          <BlockEditor blocks={bloquesModulares} onChange={setBloquesModulares} />
        ) : secciones.length === 0 ? (
          <p className="rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-6 text-center text-xs text-gray-500 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400">
            Esta guía aún no tiene secciones. Haz clic en &ldquo;Agregar sección&rdquo; para iniciar.
          </p>
        ) : (
          <div className="space-y-4">
            {secciones.map((sec, index) => (
              <div
                key={sec.rowKey}
                className="space-y-4 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 sm:p-5 dark:border-gray-800 dark:bg-[#111827]"
              >
                {/* Barra de orden y acciones de la sección */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3 dark:border-gray-800">
                  <span className="font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
                    Sección #{index + 1}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => handleMoveSection(index, -1)}
                      aria-label={`Subir sección ${index + 1}`}
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-[4px] border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs text-[#1E1E1E] hover:bg-[#F8F9FA] disabled:opacity-40 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Subir</span>
                    </button>

                    <button
                      type="button"
                      disabled={index === secciones.length - 1}
                      onClick={() => handleMoveSection(index, 1)}
                      aria-label={`Bajar sección ${index + 1}`}
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-[4px] border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs text-[#1E1E1E] hover:bg-[#F8F9FA] disabled:opacity-40 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Bajar</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateSection(sec.rowKey, "mostrarCodigo", !sec.mostrarCodigo)
                      }
                      aria-pressed={sec.mostrarCodigo}
                      className={`inline-flex min-h-[34px] items-center gap-1 rounded-[4px] border px-2.5 py-1 text-xs font-medium ${
                        sec.mostrarCodigo
                          ? "border-[#CC0E35] bg-white text-[#CC0E35] dark:border-[#F43F5E] dark:bg-[#111827] dark:text-[#F43F5E]"
                          : "border-[#E5E7EB] bg-white text-gray-600 hover:text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400 dark:hover:text-gray-50"
                      }`}
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{sec.mostrarCodigo ? "Quitar código" : "Bloque de código"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRemoveSection(sec.rowKey)}
                      aria-label={`Eliminar sección ${index + 1}`}
                      className="inline-flex min-h-[34px] items-center rounded-[4px] border border-[#E5E7EB] bg-white px-2 py-1 text-xs text-gray-500 hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Subtítulo */}
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor={`${sec.rowKey}-sub`}
                    className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50"
                  >
                    Subtítulo de la sección
                  </label>
                  <input
                    id={`${sec.rowKey}-sub`}
                    type="text"
                    value={sec.subtitulo}
                    onChange={(e) => handleUpdateSection(sec.rowKey, "subtitulo", e.target.value)}
                    placeholder="Ej. 1. Requisitos técnicos de integración"
                    className="min-h-[42px] rounded-[5px] border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm font-medium text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
                  />
                </div>

                {/* Cuerpo Markdown */}
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor={`${sec.rowKey}-md`}
                    className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50"
                  >
                    Texto / Contenido Markdown
                  </label>
                  <textarea
                    id={`${sec.rowKey}-md`}
                    rows={4}
                    value={sec.cuerpoMarkdown}
                    onChange={(e) =>
                      handleUpdateSection(sec.rowKey, "cuerpoMarkdown", e.target.value)
                    }
                    placeholder="Redacta el contenido en párrafos breves (usa '- ' para listas con viñetas)..."
                    className="rounded-[5px] border border-[#E5E7EB] bg-white p-3 text-sm leading-relaxed text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
                  />
                </div>

                {/* Código Opcional */}
                {sec.mostrarCodigo && (
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor={`${sec.rowKey}-code`}
                      className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50"
                    >
                      Bloque de código opcional
                    </label>
                    <textarea
                      id={`${sec.rowKey}-code`}
                      rows={5}
                      value={sec.codigoOpcional || ""}
                      onChange={(e) =>
                        handleUpdateSection(sec.rowKey, "codigoOpcional", e.target.value)
                      }
                      spellCheck={false}
                      placeholder="// Ejemplo TypeScript, JSON o comando cURL..."
                      className="rounded-[5px] border border-[#E5E7EB] bg-white p-3 font-mono text-xs leading-relaxed text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </fieldset>
    </form>
  );
};
