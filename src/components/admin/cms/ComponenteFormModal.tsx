"use client";

import { guardarComponente } from "@/lib/actions/cms";
import {
  CATEGORIAS_COMPONENTE_UI,
  type CategoriaComponenteUI,
  type ComponenteUI,
  type EstadoPublicacion,
  type PropComponenteUI,
  generarSlugLimpio,
} from "@/types/cms";
import { Plus, RefreshCw, Trash2, X } from "lucide-react";
import type React from "react";
import { useEffect, useId, useRef, useState } from "react";

interface ComponenteFormModalProps {
  isOpen: boolean;
  initialComponente: ComponenteUI | null;
  onClose: () => void;
  onSaved: (saved: ComponenteUI, message: string) => void;
}

interface PropRowDraft extends PropComponenteUI {
  rowKey: string;
}

export const ComponenteFormModal: React.FC<ComponenteFormModalProps> = ({
  isOpen,
  initialComponente,
  onClose,
  onSaved,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nombreInputRef = useRef<HTMLInputElement>(null);
  const codigoInputRef = useRef<HTMLTextAreaElement>(null);
  const titleId = useId();
  const baseId = useId();

  const [nombre, setNombre] = useState("");
  const [slug, setSlug] = useState("");
  const [categoria, setCategoria] = useState<CategoriaComponenteUI>("Formularios");
  const [estado, setEstado] = useState<EstadoPublicacion>("Borrador");
  const [descripcion, setDescripcion] = useState("");
  const [propsRows, setPropsRows] = useState<PropRowDraft[]>([]);
  const [codigoTsx, setCodigoTsx] = useState("");
  const [codigoCssOpcional, setCodigoCssOpcional] = useState("");

  const [errors, setErrors] = useState<{ nombre?: string; codigoTsx?: string; form?: string }>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (initialComponente) {
      setNombre(initialComponente.nombre);
      setSlug(initialComponente.slug);
      setCategoria(initialComponente.categoria);
      setEstado(initialComponente.estado);
      setDescripcion(initialComponente.descripcion);
      setPropsRows(
        initialComponente.propsTabla.map((p, idx) => ({
          ...p,
          rowKey: `prop-${idx}-${p.nombre}`,
        })),
      );
      setCodigoTsx(initialComponente.codigoTsx);
      setCodigoCssOpcional(initialComponente.codigoCssOpcional || "");
    } else {
      setNombre("");
      setSlug("");
      setCategoria("Formularios");
      setEstado("Borrador");
      setDescripcion("");
      setPropsRows([
        {
          rowKey: `prop-init-${Date.now()}`,
          nombre: "variant",
          tipo: '"primary" | "outline"',
          requerido: false,
          descripcion: "Variante visual bajo lineamientos del Kit UI Bogotá.",
        },
      ]);
      setCodigoTsx(
        `import React from "react";\n\nexport function NuevoComponente() {\n  return (\n    <div className="rounded-[6px] border border-[#E5E7EB] bg-white p-4 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">\n      Componente para servicios de atención a la ciudadanía\n    </div>\n  );\n}`,
      );
      setCodigoCssOpcional("");
    }
    setErrors({});
  }, [isOpen, initialComponente]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        requestAnimationFrame(() => nombreInputRef.current?.focus());
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleNombreChange = (val: string) => {
    setNombre(val);
    if (errors.nombre && val.trim()) {
      setErrors((prev) => ({ ...prev, nombre: undefined }));
    }
    if (!initialComponente?.id) {
      setSlug(generarSlugLimpio(val, "componente-ui"));
    }
  };

  const handleAddPropRow = () => {
    setPropsRows((prev) => [
      ...prev,
      {
        rowKey: `prop-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        nombre: "",
        tipo: "string",
        requerido: false,
        descripcion: "",
      },
    ]);
  };

  const handleUpdatePropRow = (
    rowKey: string,
    field: keyof PropComponenteUI,
    value: string | boolean,
  ) => {
    setPropsRows((prev) =>
      prev.map((row) => (row.rowKey === rowKey ? { ...row, [field]: value } : row)),
    );
  };

  const handleRemovePropRow = (rowKey: string) => {
    setPropsRows((prev) => prev.filter((row) => row.rowKey !== rowKey));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { nombre?: string; codigoTsx?: string; form?: string } = {};

    if (!nombre.trim()) {
      nextErrors.nombre = "Ingresa el nombre del componente (ej. AlertBogota).";
    }
    if (!codigoTsx.trim()) {
      nextErrors.codigoTsx = "Incluye el bloque de implementación en TSX.";
    }

    if (nextErrors.nombre || nextErrors.codigoTsx) {
      setErrors(nextErrors);
      if (nextErrors.nombre) {
        nombreInputRef.current?.focus();
      } else {
        codigoInputRef.current?.focus();
      }
      return;
    }

    try {
      setSaving(true);
      setErrors({});
      const propsLimpias: PropComponenteUI[] = propsRows
        .filter((p) => p.nombre.trim() !== "")
        .map(({ nombre: n, tipo, requerido, descripcion: d }) => ({
          nombre: n.trim(),
          tipo: tipo.trim() || "string",
          requerido,
          descripcion: d.trim(),
        }));

      const res = await guardarComponente({
        id: initialComponente?.id,
        nombre: nombre.trim(),
        slug: slug.trim() || generarSlugLimpio(nombre, "componente-ui"),
        categoria,
        estado,
        descripcion: descripcion.trim(),
        propsTabla: propsLimpias,
        codigoTsx,
        codigoCssOpcional: codigoCssOpcional.trim() || undefined,
      });

      if (res.success && res.data) {
        onSaved(res.data, res.message);
      } else {
        setErrors({ form: res.message });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-[8px] border border-[#E5E7EB] bg-white p-0 text-[#1E1E1E] shadow-xl backdrop:bg-black/45 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
    >
      <form onSubmit={handleSubmit} noValidate aria-labelledby={titleId}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E7EB] bg-white px-6 py-4 dark:border-gray-800 dark:bg-[#111827]">
          <div>
            <p className="font-heading text-[11px] font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
              Kit UI Bogotá · Colección componentes_ui
            </p>
            <h1 id={titleId} className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
              {initialComponente ? `Editar ${initialComponente.nombre}` : "Nuevo Componente UI"}
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario de componente"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[5px] text-gray-500 hover:bg-[#F8F9FA] hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {errors.form && (
            <div role="status" className="border-l-2 border-[#CC0E35] bg-[#F8F9FA] px-4 py-3 text-xs font-medium text-[#CC0E35] dark:border-[#F43F5E] dark:bg-[#111827] dark:text-[#F43F5E]">
              Error: {errors.form}
            </div>
          )}

          {/* Metadatos principales */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label htmlFor={`${baseId}-nombre`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
                Nombre del Componente <span className="text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true">*</span>
              </label>
              <input
                ref={nombreInputRef}
                id={`${baseId}-nombre`}
                name="nombre"
                type="text"
                required
                value={nombre}
                onChange={(e) => handleNombreChange(e.target.value)}
                onBlur={() => {
                  if (!nombre.trim()) {
                    setErrors((prev) => ({
                      ...prev,
                      nombre: "Ingresa el nombre del componente (ej. AlertBogota).",
                    }));
                  }
                }}
                aria-invalid={Boolean(errors.nombre)}
                aria-describedby={errors.nombre ? `${baseId}-nombre-err` : undefined}
                placeholder="Ej. CardTramiteBogota"
                className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
              />
              {errors.nombre && (
                <p id={`${baseId}-nombre-err`} className="text-xs font-medium text-[#CC0E35] dark:text-[#F43F5E]">
                  Error: {errors.nombre}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor={`${baseId}-slug`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
                Identificador URL (slug)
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
                placeholder="card-tramite-bogota"
                className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-2 font-mono text-xs text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor={`${baseId}-cat`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
                Categoría del Kit UI
              </label>
              <select
                id={`${baseId}-cat`}
                name="categoria"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value as CategoriaComponenteUI)}
                className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
              >
                {CATEGORIAS_COMPONENTE_UI.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <fieldset className="flex flex-col gap-1.5">
              <legend className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">Estado de Publicación</legend>
              <div className="flex items-center gap-4 pt-1">
                {(["Publicado", "Borrador"] as const).map((op) => (
                  <div key={op} className="flex items-center gap-2">
                    <input
                      id={`${baseId}-estado-${op}`}
                      type="radio"
                      name="estado"
                      value={op}
                      checked={estado === op}
                      onChange={() => setEstado(op)}
                      className="h-4 w-4 accent-[#CC0E35]"
                    />
                    <label htmlFor={`${baseId}-estado-${op}`} className="text-sm text-[#1E1E1E] dark:text-gray-50">
                      {op}
                    </label>
                  </div>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor={`${baseId}-desc`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
              Descripción funcional y de accesibilidad
            </label>
            <textarea
              id={`${baseId}-desc`}
              name="descripcion"
              rows={2}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Describe el propósito del componente en trámites orientados a la ciudadanía..."
              className="rounded-[5px] border border-[#E5E7EB] bg-white p-3 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
            />
          </div>

          {/* Editor dinámico de Props */}
          <fieldset className="space-y-3 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 dark:border-gray-800 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <legend className="font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
                Tabla de Propiedades (Props)
              </legend>
              <button
                type="button"
                onClick={handleAddPropRow}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-1.5 font-heading text-xs font-semibold text-[#1E1E1E] hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Agregar propiedad</span>
              </button>
            </div>

            {propsRows.length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Sin propiedades declaradas. Usa &ldquo;Agregar propiedad&rdquo; para documentar su interfaz.
              </p>
            ) : (
              <div className="space-y-2.5">
                {propsRows.map((row, index) => (
                  <div
                    key={row.rowKey}
                    className="grid grid-cols-1 gap-2 rounded-[5px] border border-[#E5E7EB] bg-white p-3 sm:grid-cols-12 sm:items-center dark:border-gray-800 dark:bg-[#111827]"
                  >
                    <div className="sm:col-span-3">
                      <label htmlFor={`${row.rowKey}-name`} className="sr-only">
                        Nombre de propiedad {index + 1}
                      </label>
                      <input
                        id={`${row.rowKey}-name`}
                        type="text"
                        value={row.nombre}
                        onChange={(e) => handleUpdatePropRow(row.rowKey, "nombre", e.target.value)}
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="nombreProp"
                        className="min-h-[38px] w-full rounded-[4px] border border-[#E5E7EB] px-2.5 py-1.5 font-mono text-xs text-[#1E1E1E] dark:border-gray-800 dark:text-gray-50"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label htmlFor={`${row.rowKey}-type`} className="sr-only">
                        Tipo TypeScript {index + 1}
                      </label>
                      <input
                        id={`${row.rowKey}-type`}
                        type="text"
                        value={row.tipo}
                        onChange={(e) => handleUpdatePropRow(row.rowKey, "tipo", e.target.value)}
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="string | boolean"
                        className="min-h-[38px] w-full rounded-[4px] border border-[#E5E7EB] px-2.5 py-1.5 font-mono text-xs text-gray-700 dark:border-gray-800 dark:text-gray-300"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 sm:col-span-2">
                      <input
                        id={`${row.rowKey}-req`}
                        type="checkbox"
                        checked={row.requerido}
                        onChange={(e) =>
                          handleUpdatePropRow(row.rowKey, "requerido", e.target.checked)
                        }
                        className="h-4 w-4 accent-[#CC0E35]"
                      />
                      <label htmlFor={`${row.rowKey}-req`} className="text-xs text-gray-700 dark:text-gray-300">
                        Requerido
                      </label>
                    </div>
                    <div className="sm:col-span-3">
                      <label htmlFor={`${row.rowKey}-desc`} className="sr-only">
                        Descripción de propiedad {index + 1}
                      </label>
                      <input
                        id={`${row.rowKey}-desc`}
                        type="text"
                        value={row.descripcion}
                        onChange={(e) =>
                          handleUpdatePropRow(row.rowKey, "descripcion", e.target.value)
                        }
                        placeholder="Descripción breve..."
                        className="min-h-[38px] w-full rounded-[4px] border border-[#E5E7EB] px-2.5 py-1.5 text-xs text-[#1E1E1E] dark:border-gray-800 dark:text-gray-50"
                      />
                    </div>
                    <div className="flex justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => handleRemovePropRow(row.rowKey)}
                        aria-label={`Eliminar propiedad ${row.nombre || index + 1}`}
                        className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-[4px] text-gray-400 hover:bg-[#F8F9FA] hover:text-[#CC0E35] dark:hover:bg-gray-800 dark:hover:text-[#F43F5E]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </fieldset>

          {/* Área de código TSX */}
          <div className="flex flex-col gap-1">
            <label htmlFor={`${baseId}-tsx`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
              Código Fuente TSX <span className="text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true">*</span>
            </label>
            <textarea
              ref={codigoInputRef}
              id={`${baseId}-tsx`}
              name="codigoTsx"
              rows={8}
              required
              value={codigoTsx}
              onChange={(e) => {
                setCodigoTsx(e.target.value);
                if (errors.codigoTsx && e.target.value.trim()) {
                  setErrors((prev) => ({ ...prev, codigoTsx: undefined }));
                }
              }}
              spellCheck={false}
              aria-invalid={Boolean(errors.codigoTsx)}
              aria-describedby={errors.codigoTsx ? `${baseId}-tsx-err` : undefined}
              className="rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] p-3.5 font-mono text-xs leading-relaxed text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
            />
            {errors.codigoTsx && (
              <p id={`${baseId}-tsx-err`} className="text-xs font-medium text-[#CC0E35] dark:text-[#F43F5E]">
                Error: {errors.codigoTsx}
              </p>
            )}
          </div>

          {/* CSS opcional */}
          <div className="flex flex-col gap-1">
            <label htmlFor={`${baseId}-css`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
              Reglas CSS Adicionales (Opcional)
            </label>
            <textarea
              id={`${baseId}-css`}
              name="codigoCssOpcional"
              rows={3}
              value={codigoCssOpcional}
              onChange={(e) => setCodigoCssOpcional(e.target.value)}
              spellCheck={false}
              placeholder="/* Tokens o estados :focus-visible opcionales */"
              className="rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] p-3 font-mono text-xs leading-relaxed text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
            />
          </div>
        </div>

        <div className="sticky bottom-0 flex items-center justify-end gap-3 border-t border-[#E5E7EB] bg-white px-6 py-4 dark:border-gray-800 dark:bg-[#111827]">
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[5px] border border-[#E5E7EB] bg-white px-4 py-2 font-heading text-xs font-semibold text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[5px] bg-[#CC0E35] px-5 py-2.5 font-heading text-xs font-semibold text-white hover:bg-[#a80b2b] disabled:opacity-60 dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
          >
            {saving && <RefreshCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
            <span>{initialComponente ? "Guardar cambios" : "Guardar componente"}</span>
          </button>
        </div>
      </form>
    </dialog>
  );
};
