"use client";

import { guardarApi } from "@/lib/actions/cms";
import {
  CATEGORIAS_API,
  type CategoriaAPI,
  type EspecificacionAPI,
  type EstadoPublicacion,
  METODOS_HTTP_API,
  type MetodoHttpAPI,
  type ParametroAPI,
  generarSlugLimpio,
} from "@/types/cms";
import { Plus, RefreshCw, Trash2, X } from "lucide-react";
import type React from "react";
import { useEffect, useId, useRef, useState } from "react";

interface ApiFormModalProps {
  isOpen: boolean;
  initialApi: EspecificacionAPI | null;
  onClose: () => void;
  onSaved: (saved: EspecificacionAPI, message: string) => void;
}

interface ParamRowDraft extends ParametroAPI {
  rowKey: string;
}

export const ApiFormModal: React.FC<ApiFormModalProps> = ({
  isOpen,
  initialApi,
  onClose,
  onSaved,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nombreInputRef = useRef<HTMLInputElement>(null);
  const endpointInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const baseId = useId();

  const [nombreServicio, setNombreServicio] = useState("");
  const [slug, setSlug] = useState("");
  const [metodo, setMetodo] = useState<MetodoHttpAPI>("POST");
  const [endpoint, setEndpoint] = useState("/api/v1/");
  const [categoria, setCategoria] = useState<CategoriaAPI>("Interoperabilidad");
  const [estado, setEstado] = useState<EstadoPublicacion>("Borrador");
  const [descripcion, setDescripcion] = useState("");
  const [parametrosRows, setParametrosRows] = useState<ParamRowDraft[]>([]);
  const [requestEjemploJson, setRequestEjemploJson] = useState("{\n  \n}");
  const [responseEjemploJson, setResponseEjemploJson] = useState('{\n  "estado": "OK"\n}');
  const [ejemploCurl, setEjemploCurl] = useState("");

  const [errors, setErrors] = useState<{
    nombreServicio?: string;
    endpoint?: string;
    requestJson?: string;
    responseJson?: string;
    form?: string;
  }>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (initialApi) {
      setNombreServicio(initialApi.nombreServicio);
      setSlug(initialApi.slug);
      setMetodo(initialApi.metodo);
      setEndpoint(initialApi.endpoint);
      setCategoria(initialApi.categoria);
      setEstado(initialApi.estado);
      setDescripcion(initialApi.descripcion);
      setParametrosRows(
        initialApi.parametros.map((p, idx) => ({
          ...p,
          rowKey: `param-${idx}-${p.nombre}`,
        })),
      );
      setRequestEjemploJson(initialApi.requestEjemploJson);
      setResponseEjemploJson(initialApi.responseEjemploJson);
      setEjemploCurl(initialApi.ejemploCurl);
    } else {
      setNombreServicio("");
      setSlug("");
      setMetodo("POST");
      setEndpoint("/api/v1/tramites/radicar");
      setCategoria("Interoperabilidad");
      setEstado("Borrador");
      setDescripcion("");
      setParametrosRows([
        {
          rowKey: `param-init-${Date.now()}`,
          nombre: "Idempotency-Key",
          ubicacion: "header",
          tipo: "string",
          requerido: true,
          descripcion: "Identificador único de operación para trazabilidad.",
        },
      ]);
      setRequestEjemploJson(
        JSON.stringify(
          {
            codigoTramite: "TRAM-2026-001",
            documentoSolicitante: "1020884219",
          },
          null,
          2,
        ),
      );
      setResponseEjemploJson(
        JSON.stringify(
          {
            radicado: "BOG-2026-90123",
            estado: "RADICADO",
          },
          null,
          2,
        ),
      );
      setEjemploCurl(
        `curl -X POST "https://api.alcaldiabogota.gov.co/api/v1/tramites/radicar" \\\n  -H "Authorization: Bearer <TOKEN_MTLS_ALCALDIA>" \\\n  -H "Content-Type: application/json" \\\n  -d '{"codigoTramite":"TRAM-2026-001"}'`,
      );
    }
    setErrors({});
  }, [isOpen, initialApi]);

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

  const validateJsonString = (raw: string): boolean => {
    if (!raw.trim()) return true;
    try {
      JSON.parse(raw);
      return true;
    } catch {
      return false;
    }
  };

  const handleNombreChange = (val: string) => {
    setNombreServicio(val);
    if (errors.nombreServicio && val.trim()) {
      setErrors((prev) => ({ ...prev, nombreServicio: undefined }));
    }
    if (!initialApi?.id) {
      setSlug(generarSlugLimpio(val, "api-distrital"));
    }
  };

  const handleGenerateCurl = () => {
    const cleanEp = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    const bodyPart =
      metodo === "GET" || metodo === "DELETE"
        ? ""
        : ` \\\n  -H "Content-Type: application/json" \\\n  -d '${requestEjemploJson.replace(/\s+/g, " ").trim()}'`;
    setEjemploCurl(
      `curl -X ${metodo} "https://api.alcaldiabogota.gov.co${cleanEp}" \\\n  -H "Authorization: Bearer <TOKEN_MTLS_ALCALDIA>"${bodyPart}`,
    );
  };

  const handleAddParam = () => {
    setParametrosRows((prev) => [
      ...prev,
      {
        rowKey: `param-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        nombre: "",
        ubicacion: "body",
        tipo: "string",
        requerido: false,
        descripcion: "",
      },
    ]);
  };

  const handleUpdateParam = (
    rowKey: string,
    field: keyof ParametroAPI,
    value: string | boolean,
  ) => {
    setParametrosRows((prev) =>
      prev.map((row) => (row.rowKey === rowKey ? { ...row, [field]: value } : row)),
    );
  };

  const handleRemoveParam = (rowKey: string) => {
    setParametrosRows((prev) => prev.filter((row) => row.rowKey !== rowKey));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (!nombreServicio.trim()) {
      nextErrors.nombreServicio = "Ingresa el nombre oficial del servicio o API.";
    }
    if (!endpoint.trim()) {
      nextErrors.endpoint = "Ingresa la ruta del endpoint (ej. /api/v1/pagos/iniciar).";
    }
    if (!validateJsonString(requestEjemploJson)) {
      nextErrors.requestJson = "El JSON de petición tiene un error de sintaxis.";
    }
    if (!validateJsonString(responseEjemploJson)) {
      nextErrors.responseJson = "El JSON de respuesta tiene un error de sintaxis.";
    }

    if (
      nextErrors.nombreServicio ||
      nextErrors.endpoint ||
      nextErrors.requestJson ||
      nextErrors.responseJson
    ) {
      setErrors(nextErrors);
      if (nextErrors.nombreServicio) nombreInputRef.current?.focus();
      else if (nextErrors.endpoint) endpointInputRef.current?.focus();
      return;
    }

    try {
      setSaving(true);
      setErrors({});
      const parametrosLimpios: ParametroAPI[] = parametrosRows
        .filter((p) => p.nombre.trim() !== "")
        .map(({ nombre, ubicacion, tipo, requerido, descripcion: d }) => ({
          nombre: nombre.trim(),
          ubicacion: ubicacion.trim() || "body",
          tipo: tipo.trim() || "string",
          requerido,
          descripcion: d.trim(),
        }));

      const res = await guardarApi({
        id: initialApi?.id,
        nombreServicio: nombreServicio.trim(),
        slug: slug.trim() || generarSlugLimpio(nombreServicio, "api-distrital"),
        metodo,
        endpoint: endpoint.trim(),
        categoria,
        estado,
        descripcion: descripcion.trim(),
        parametros: parametrosLimpios,
        requestEjemploJson: requestEjemploJson.trim() || "{}",
        responseEjemploJson: responseEjemploJson.trim() || "{}",
        ejemploCurl: ejemploCurl.trim(),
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
              Soluciones Compartidas · Colección apis_distritales
            </p>
            <h1 id={titleId} className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
              {initialApi ? `Editar ${initialApi.nombreServicio}` : "Nueva Especificación de API"}
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario de API"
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label htmlFor={`${baseId}-srv`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
                Nombre del Servicio <span className="text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true">*</span>
              </label>
              <input
                ref={nombreInputRef}
                id={`${baseId}-srv`}
                name="nombreServicio"
                type="text"
                required
                value={nombreServicio}
                onChange={(e) => handleNombreChange(e.target.value)}
                onBlur={() => {
                  if (!nombreServicio.trim()) {
                    setErrors((prev) => ({
                      ...prev,
                      nombreServicio: "Ingresa el nombre oficial del servicio o API.",
                    }));
                  }
                }}
                aria-invalid={Boolean(errors.nombreServicio)}
                aria-describedby={errors.nombreServicio ? `${baseId}-srv-err` : undefined}
                placeholder="Ej. Consulta de Estado de Trámite"
                className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
              />
              {errors.nombreServicio && (
                <p id={`${baseId}-srv-err`} className="text-xs font-medium text-[#CC0E35] dark:text-[#F43F5E]">
                  Error: {errors.nombreServicio}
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
                className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-2 font-mono text-xs text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
              />
            </div>

            <fieldset className="flex flex-col gap-1.5">
              <legend className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">Método HTTP</legend>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {METODOS_HTTP_API.map((m) => (
                  <div key={m} className="flex items-center gap-1.5">
                    <input
                      id={`${baseId}-met-${m}`}
                      type="radio"
                      name="metodo"
                      value={m}
                      checked={metodo === m}
                      onChange={() => setMetodo(m)}
                      className="h-4 w-4 accent-[#CC0E35]"
                    />
                    <label
                      htmlFor={`${baseId}-met-${m}`}
                      className="font-mono text-xs font-semibold text-[#1E1E1E] dark:text-gray-50"
                    >
                      {m}
                    </label>
                  </div>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-1">
              <label htmlFor={`${baseId}-ep`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
                Ruta del Endpoint <span className="text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true">*</span>
              </label>
              <input
                ref={endpointInputRef}
                id={`${baseId}-ep`}
                name="endpoint"
                type="text"
                required
                value={endpoint}
                onChange={(e) => {
                  setEndpoint(e.target.value);
                  if (errors.endpoint && e.target.value.trim()) {
                    setErrors((prev) => ({ ...prev, endpoint: undefined }));
                  }
                }}
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={Boolean(errors.endpoint)}
                aria-describedby={errors.endpoint ? `${baseId}-ep-err` : undefined}
                placeholder="/api/v1/pagos/iniciar"
                className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-white px-3.5 py-2 font-mono text-xs text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
              />
              {errors.endpoint && (
                <p id={`${baseId}-ep-err`} className="text-xs font-medium text-[#CC0E35] dark:text-[#F43F5E]">
                  Error: {errors.endpoint}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor={`${baseId}-cat`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
                Categoría de Servicio
              </label>
              <select
                id={`${baseId}-cat`}
                name="categoria"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value as CategoriaAPI)}
                className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
              >
                {CATEGORIAS_API.map((cat) => (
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
                      id={`${baseId}-est-${op}`}
                      type="radio"
                      name="estado"
                      value={op}
                      checked={estado === op}
                      onChange={() => setEstado(op)}
                      className="h-4 w-4 accent-[#CC0E35]"
                    />
                    <label htmlFor={`${baseId}-est-${op}`} className="text-sm text-[#1E1E1E] dark:text-gray-50">
                      {op}
                    </label>
                  </div>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor={`${baseId}-desc`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
              Descripción técnica
            </label>
            <textarea
              id={`${baseId}-desc`}
              name="descripcion"
              rows={2}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Alcance operativo, nivel de seguridad mTLS e impacto en trámites para la ciudadanía..."
              className="rounded-[5px] border border-[#E5E7EB] bg-white p-3 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
            />
          </div>

          {/* Parámetros dinámicos */}
          <fieldset className="space-y-3 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 dark:border-gray-800 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <legend className="font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
                Parámetros del Endpoint ({parametrosRows.length})
              </legend>
              <button
                type="button"
                onClick={handleAddParam}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-1.5 font-heading text-xs font-semibold text-[#1E1E1E] hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Agregar parámetro</span>
              </button>
            </div>

            {parametrosRows.length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400">No hay parámetros registrados.</p>
            ) : (
              <div className="space-y-2.5">
                {parametrosRows.map((row, idx) => (
                  <div
                    key={row.rowKey}
                    className="grid grid-cols-1 gap-2 rounded-[5px] border border-[#E5E7EB] bg-white p-3 sm:grid-cols-12 sm:items-center dark:border-gray-800 dark:bg-[#111827]"
                  >
                    <div className="sm:col-span-3">
                      <label htmlFor={`${row.rowKey}-nom`} className="sr-only">
                        Nombre parámetro {idx + 1}
                      </label>
                      <input
                        id={`${row.rowKey}-nom`}
                        type="text"
                        value={row.nombre}
                        onChange={(e) => handleUpdateParam(row.rowKey, "nombre", e.target.value)}
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="nombreParametro"
                        className="min-h-[38px] w-full rounded-[4px] border border-[#E5E7EB] px-2.5 py-1.5 font-mono text-xs text-[#1E1E1E] dark:border-gray-800 dark:text-gray-50"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor={`${row.rowKey}-ubi`} className="sr-only">
                        Ubicación parámetro {idx + 1}
                      </label>
                      <select
                        id={`${row.rowKey}-ubi`}
                        value={row.ubicacion}
                        onChange={(e) => handleUpdateParam(row.rowKey, "ubicacion", e.target.value)}
                        className="min-h-[38px] w-full rounded-[4px] border border-[#E5E7EB] bg-white px-2 py-1.5 text-xs text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
                      >
                        <option value="body">body</option>
                        <option value="header">header</option>
                        <option value="path">path</option>
                        <option value="query">query</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor={`${row.rowKey}-tip`} className="sr-only">
                        Tipo parámetro {idx + 1}
                      </label>
                      <input
                        id={`${row.rowKey}-tip`}
                        type="text"
                        value={row.tipo}
                        onChange={(e) => handleUpdateParam(row.rowKey, "tipo", e.target.value)}
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="string"
                        className="min-h-[38px] w-full rounded-[4px] border border-[#E5E7EB] px-2.5 py-1.5 font-mono text-xs text-gray-700 dark:border-gray-800 dark:text-gray-300"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 sm:col-span-2">
                      <input
                        id={`${row.rowKey}-req`}
                        type="checkbox"
                        checked={row.requerido}
                        onChange={(e) =>
                          handleUpdateParam(row.rowKey, "requerido", e.target.checked)
                        }
                        className="h-4 w-4 accent-[#CC0E35]"
                      />
                      <label htmlFor={`${row.rowKey}-req`} className="text-xs text-gray-700 dark:text-gray-300">
                        Requerido
                      </label>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor={`${row.rowKey}-des`} className="sr-only">
                        Descripción parámetro {idx + 1}
                      </label>
                      <input
                        id={`${row.rowKey}-des`}
                        type="text"
                        value={row.descripcion}
                        onChange={(e) =>
                          handleUpdateParam(row.rowKey, "descripcion", e.target.value)
                        }
                        placeholder="Descripción..."
                        className="min-h-[38px] w-full rounded-[4px] border border-[#E5E7EB] px-2 py-1.5 text-xs text-[#1E1E1E] dark:border-gray-800 dark:text-gray-50"
                      />
                    </div>
                    <div className="flex justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => handleRemoveParam(row.rowKey)}
                        aria-label={`Eliminar parámetro ${row.nombre || idx + 1}`}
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

          {/* Payloads JSON */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label htmlFor={`${baseId}-reqjson`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
                JSON de Petición (Request)
              </label>
              <textarea
                id={`${baseId}-reqjson`}
                rows={6}
                value={requestEjemploJson}
                onChange={(e) => {
                  setRequestEjemploJson(e.target.value);
                  if (errors.requestJson && validateJsonString(e.target.value)) {
                    setErrors((prev) => ({ ...prev, requestJson: undefined }));
                  }
                }}
                onBlur={() => {
                  if (!validateJsonString(requestEjemploJson)) {
                    setErrors((prev) => ({
                      ...prev,
                      requestJson: "El JSON de petición tiene un error de sintaxis.",
                    }));
                  }
                }}
                spellCheck={false}
                aria-invalid={Boolean(errors.requestJson)}
                className="rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] p-3 font-mono text-xs leading-relaxed text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
              />
              {errors.requestJson && (
                <p className="text-xs font-medium text-[#CC0E35] dark:text-[#F43F5E]">Error: {errors.requestJson}</p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor={`${baseId}-resjson`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
                JSON de Respuesta (Response)
              </label>
              <textarea
                id={`${baseId}-resjson`}
                rows={6}
                value={responseEjemploJson}
                onChange={(e) => {
                  setResponseEjemploJson(e.target.value);
                  if (errors.responseJson && validateJsonString(e.target.value)) {
                    setErrors((prev) => ({ ...prev, responseJson: undefined }));
                  }
                }}
                onBlur={() => {
                  if (!validateJsonString(responseEjemploJson)) {
                    setErrors((prev) => ({
                      ...prev,
                      responseJson: "El JSON de respuesta tiene un error de sintaxis.",
                    }));
                  }
                }}
                spellCheck={false}
                aria-invalid={Boolean(errors.responseJson)}
                className="rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] p-3 font-mono text-xs leading-relaxed text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
              />
              {errors.responseJson && (
                <p className="text-xs font-medium text-[#CC0E35] dark:text-[#F43F5E]">Error: {errors.responseJson}</p>
              )}
            </div>
          </div>

          {/* Ejemplo cURL */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <label htmlFor={`${baseId}-curl`} className="text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
                Ejemplo de invocación cURL
              </label>
              <button
                type="button"
                onClick={handleGenerateCurl}
                className="font-heading text-xs font-semibold text-[#CC0E35] hover:underline dark:text-[#F43F5E]"
              >
                Autogenerar desde endpoint
              </button>
            </div>
            <textarea
              id={`${baseId}-curl`}
              rows={4}
              value={ejemploCurl}
              onChange={(e) => setEjemploCurl(e.target.value)}
              spellCheck={false}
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
            <span>{initialApi ? "Guardar cambios" : "Guardar especificación API"}</span>
          </button>
        </div>
      </form>
    </dialog>
  );
};
