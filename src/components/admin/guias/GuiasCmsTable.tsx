"use client";

import { ConfirmDeleteDialog } from "@/components/admin/cms/ConfirmDeleteDialog";
import { cambiarEstadoGuia, eliminarGuia } from "@/lib/actions/cms";
import {
  AUDIENCIAS_GUIA,
  CATEGORIAS_GUIA,
  ESTADOS_GUIA,
  type EstadoGuia,
  type GuiaDistrital,
} from "@/types/cms";
import { Edit, ExternalLink, Plus, Trash2, X } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { useId, useMemo, useState } from "react";

interface GuiasCmsTableProps {
  initialGuias: GuiaDistrital[];
}

export const GuiasCmsTable: React.FC<GuiasCmsTableProps> = ({ initialGuias }) => {
  const [guias, setGuias] = useState<GuiaDistrital[]>(initialGuias);
  const [busqueda, setBusqueda] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("Todos");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
  const [audienciaFiltro, setAudienciaFiltro] = useState("Todas");

  const [notice, setNotice] = useState<string | null>(null);
  const [guiaPorEliminar, setGuiaPorEliminar] = useState<GuiaDistrital | null>(null);
  const [eliminando, setEliminando] = useState(false);

  const searchId = useId();
  const estId = useId();
  const catId = useId();
  const audId = useId();

  const filteredGuias = useMemo(() => {
    const q = busqueda.toLowerCase().trim();
    return guias.filter((g) => {
      if (estadoFiltro !== "Todos" && g.estado !== estadoFiltro) return false;
      if (categoriaFiltro !== "Todas" && g.categoria !== categoriaFiltro) return false;
      if (audienciaFiltro !== "Todas" && g.audiencia !== audienciaFiltro) return false;
      if (!q) return true;
      return (
        g.titulo.toLowerCase().includes(q) ||
        g.codigo.toLowerCase().includes(q) ||
        g.slug.toLowerCase().includes(q) ||
        g.resumen.toLowerCase().includes(q)
      );
    });
  }, [guias, busqueda, estadoFiltro, categoriaFiltro, audienciaFiltro]);

  const handleStatusChange = async (guia: GuiaDistrital, nuevoEstado: EstadoGuia) => {
    const res = await cambiarEstadoGuia(guia.id, nuevoEstado);
    if (res.success && res.data) {
      setGuias((prev) => prev.map((g) => (g.id === guia.id ? res.data! : g)));
      setNotice(res.message);
      setTimeout(() => setNotice(null), 3500);
    }
  };

  const handleConfirmDelete = async () => {
    if (!guiaPorEliminar) return;
    setEliminando(true);
    const res = await eliminarGuia(guiaPorEliminar.id);
    setEliminando(false);
    if (res.success) {
      setGuias((prev) => prev.filter((g) => g.id !== guiaPorEliminar.id));
      setGuiaPorEliminar(null);
      setNotice(res.message);
      setTimeout(() => setNotice(null), 3500);
    }
  };

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString("es-CO", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "—";
    }
  };

  return (
    <div className="space-y-5">
      {notice && (
        <div
          role="status"
          className="flex items-center justify-between rounded-[6px] border border-[#E5E7EB] border-l-2 border-l-[#CC0E35] bg-white px-4 py-3 text-xs font-medium text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Cerrar aviso"
            className="text-gray-400 hover:text-[#1E1E1E] dark:hover:text-gray-50"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-col gap-3 rounded-[8px] border border-[#E5E7EB] bg-white p-4 lg:flex-row lg:items-center lg:justify-between dark:border-gray-800 dark:bg-[#111827]">
        <search className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor={searchId} className="sr-only">
              Buscar guía por código o título
            </label>
            <input
              id={searchId}
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por código (1.1), título..."
              className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:text-sm dark:border-gray-800 dark:bg-[#111827]"
            />
          </div>

          <div>
            <label htmlFor={estId} className="sr-only">
              Filtrar por estado
            </label>
            <select
              id={estId}
              value={estadoFiltro}
              onChange={(e) => setEstadoFiltro(e.target.value)}
              className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs dark:border-gray-800 dark:bg-[#111827]"
            >
              <option value="Todos">Todos los estados</option>
              {ESTADOS_GUIA.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={catId} className="sr-only">
              Filtrar por categoría
            </label>
            <select
              id={catId}
              value={categoriaFiltro}
              onChange={(e) => setCategoriaFiltro(e.target.value)}
              className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs dark:border-gray-800 dark:bg-[#111827]"
            >
              <option value="Todas">Todas las categorías</option>
              {CATEGORIAS_GUIA.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={audId} className="sr-only">
              Filtrar por audiencia
            </label>
            <select
              id={audId}
              value={audienciaFiltro}
              onChange={(e) => setAudienciaFiltro(e.target.value)}
              className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs dark:border-gray-800 dark:bg-[#111827]"
            >
              <option value="Todas">Todas las audiencias</option>
              {AUDIENCIAS_GUIA.map((aud) => (
                <option key={aud} value={aud}>
                  {aud}
                </option>
              ))}
            </select>
          </div>
        </search>

        <Link
          href="/admin/guias/nueva"
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-4 py-2 font-heading text-xs font-semibold text-white hover:bg-[#a80b2b] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>+ Nueva Guía</span>
        </Link>
      </div>

      {/* Tabla de Guías */}
      <div
        tabIndex={0}
        role="region"
        aria-label="Tabla de guías y documentación técnica"
        className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]"
      >
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
              <th scope="col" className="w-20 px-4 py-3">
                Código
              </th>
              <th scope="col" className="px-4 py-3">
                Título y Resumen
              </th>
              <th scope="col" className="px-4 py-3">
                Categoría
              </th>
              <th scope="col" className="px-4 py-3">
                Audiencia
              </th>
              <th scope="col" className="px-4 py-3">
                Estado
              </th>
              <th scope="col" className="px-4 py-3">
                Actualización
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-gray-800">
            {filteredGuias.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-xs text-gray-500 dark:text-gray-400">
                  No se encontraron guías para los criterios seleccionados.
                </td>
              </tr>
            ) : (
              filteredGuias.map((guia) => (
                <tr key={guia.id} className="align-top hover:bg-[#F8F9FA]/60 dark:hover:bg-gray-800">
                  <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
                    {guia.codigo}
                  </td>
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/admin/guias/${guia.id}`}
                      className="font-heading text-sm font-semibold text-[#1E1E1E] hover:text-[#CC0E35] dark:text-gray-50 dark:hover:text-[#F43F5E]"
                    >
                      {guia.titulo}
                    </Link>
                    <p className="mt-0.5 max-w-md line-clamp-2 text-xs text-gray-600 dark:text-gray-400">
                      {guia.resumen}
                    </p>
                    <span className="mt-1 inline-block font-mono text-[11px] text-gray-400">
                      /{guia.slug} ·{" "}
                      {guia.bloquesModulares && guia.bloquesModulares.length > 0
                        ? `${guia.bloquesModulares.length} bloques modulares`
                        : `${guia.bloquesContenido.length} secciones`}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-700 whitespace-nowrap dark:text-gray-300">
                    {guia.categoria}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-700 whitespace-nowrap dark:text-gray-300">
                    {guia.audiencia}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <label htmlFor={`estado-${guia.id}`} className="sr-only">
                      Cambiar estado de {guia.titulo}
                    </label>
                    <select
                      id={`estado-${guia.id}`}
                      value={guia.estado}
                      onChange={(e) => handleStatusChange(guia, e.target.value as EstadoGuia)}
                      className="min-h-[34px] rounded-[5px] border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
                    >
                      <option value="Publicado">● Publicado</option>
                      <option value="En Revisión">◐ En Revisión</option>
                      <option value="Borrador">○ Borrador</option>
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-600 whitespace-nowrap dark:text-gray-400">
                    {formatDate(guia.fechaActualizacion)}
                  </td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/admin/guias/${guia.id}`}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-[4px] border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1E1E1E] hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
                      >
                        <Edit className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Editar</span>
                      </Link>
                      <Link
                        href={
                          guia.slug === "bb-consent"
                            ? "/soluciones-compartidas/bb-consent"
                            : guia.slug === "sdk-interop"
                              ? "/soluciones-compartidas/sdk-interop"
                              : guia.slug === "autenticacion-cv"
                                ? "/soluciones-compartidas/autenticacion-cv"
                                : `/guias-de-vinculacion/${guia.slug}`
                        }
                        target="_blank"
                        aria-label={`Ver guía ${guia.titulo} en el portal`}
                        className="inline-flex min-h-[34px] items-center rounded-[4px] border border-[#E5E7EB] bg-white px-2 py-1 text-xs text-gray-600 hover:text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400 dark:hover:text-gray-50"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setGuiaPorEliminar(guia)}
                        aria-label={`Eliminar guía ${guia.titulo}`}
                        className="inline-flex min-h-[34px] items-center rounded-[4px] border border-[#E5E7EB] bg-white px-2 py-1 text-xs text-gray-500 hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] bg-[#F8F9FA] px-4 py-3 text-xs text-gray-600 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400">
          <span>
            Mostrando <strong>{filteredGuias.length}</strong> de <strong>{guias.length}</strong>{" "}
            guías registradas
          </span>
          <span>Alcaldía de Bogotá · Colección guias</span>
        </div>
      </div>

      <ConfirmDeleteDialog
        isOpen={Boolean(guiaPorEliminar)}
        title="¿Eliminar guía de documentación?"
        itemName={guiaPorEliminar ? `${guiaPorEliminar.codigo} — ${guiaPorEliminar.titulo}` : ""}
        description="Esta acción retirará la guía de la colección guias en Firestore y del catálogo público."
        isDeleting={eliminando}
        onCancel={() => setGuiaPorEliminar(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
