"use client";

import { AdminHeader } from "@/components/admin/AdminHeader";
import { ApiFormModal } from "@/components/admin/cms/ApiFormModal";
import { ComponenteFormModal } from "@/components/admin/cms/ComponenteFormModal";
import { ConfirmDeleteDialog } from "@/components/admin/cms/ConfirmDeleteDialog";
import {
  cambiarEstadoApi,
  cambiarEstadoComponente,
  eliminarApi,
  eliminarComponente,
} from "@/lib/actions/cms";
import {
  CATEGORIAS_COMPONENTE_UI,
  type ComponenteUI,
  type EspecificacionAPI,
  type GuiaDistrital,
  METODOS_HTTP_API,
} from "@/types/cms";
import { Edit, Eye, EyeOff, Plus, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type React from "react";
import { useId, useMemo, useState } from "react";

type DashboardTab = "resumen" | "componentes" | "apis";

interface AdminDashboardClientProps {
  initialGuias: GuiaDistrital[];
  initialComponentes: ComponenteUI[];
  initialApis: EspecificacionAPI[];
}

export const AdminDashboardClient: React.FC<AdminDashboardClientProps> = ({
  initialGuias,
  initialComponentes,
  initialApis,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab");
  const activeTab: DashboardTab =
    rawTab === "componentes" || rawTab === "apis" ? rawTab : "resumen";

  const [guias] = useState<GuiaDistrital[]>(initialGuias);
  const [componentes, setComponentes] = useState<ComponenteUI[]>(initialComponentes);
  const [apis, setApis] = useState<EspecificacionAPI[]>(initialApis);

  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Filtros Tab Componentes
  const compSearchId = useId();
  const compCatId = useId();
  const compEstId = useId();
  const [compSearch, setCompSearch] = useState("");
  const [compCategory, setCompCategory] = useState("Todas");
  const [compEstado, setCompEstado] = useState("Todos");
  const [compModalOpen, setCompModalOpen] = useState(false);
  const [editingComp, setEditingComp] = useState<ComponenteUI | null>(null);
  const [deletingComp, setDeletingComp] = useState<ComponenteUI | null>(null);
  const [isDeletingComp, setIsDeletingComp] = useState(false);

  // Filtros Tab APIs
  const apiSearchId = useId();
  const apiMetId = useId();
  const apiEstId = useId();
  const [apiSearch, setApiSearch] = useState("");
  const [apiMetodo, setApiMetodo] = useState("Todos");
  const [apiEstado, setApiEstado] = useState("Todos");
  const [apiModalOpen, setApiModalOpen] = useState(false);
  const [editingApi, setEditingApi] = useState<EspecificacionAPI | null>(null);
  const [deletingApi, setDeletingApi] = useState<EspecificacionAPI | null>(null);
  const [isDeletingApi, setIsDeletingApi] = useState(false);

  const switchTab = (tab: DashboardTab) => {
    router.push(`/admin/dashboard?tab=${tab}`);
  };

  const showToast = (type: "ok" | "err", text: string) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4000);
  };

  // Contadores calculados sobre datos reales de Firestore
  const guiasPublicadas = guias.filter((g) => g.estado === "Publicado").length;
  const guiasBorrador = guias.filter((g) => g.estado !== "Publicado").length;
  const componentesActivos = componentes.filter((c) => c.estado === "Publicado").length;
  const apisDocumentadas = apis.filter((a) => a.estado === "Publicado").length;

  const filteredComponentes = useMemo(() => {
    const q = compSearch.toLowerCase().trim();
    return componentes.filter((c) => {
      if (compCategory !== "Todas" && c.categoria !== compCategory) return false;
      if (compEstado !== "Todos" && c.estado !== compEstado) return false;
      if (!q) return true;
      return (
        c.nombre.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.descripcion.toLowerCase().includes(q)
      );
    });
  }, [componentes, compSearch, compCategory, compEstado]);

  const filteredApis = useMemo(() => {
    const q = apiSearch.toLowerCase().trim();
    return apis.filter((a) => {
      if (apiMetodo !== "Todos" && a.metodo !== apiMetodo) return false;
      if (apiEstado !== "Todos" && a.estado !== apiEstado) return false;
      if (!q) return true;
      return (
        a.nombreServicio.toLowerCase().includes(q) ||
        a.endpoint.toLowerCase().includes(q) ||
        a.categoria.toLowerCase().includes(q) ||
        a.descripcion.toLowerCase().includes(q)
      );
    });
  }, [apis, apiSearch, apiMetodo, apiEstado]);

  // Handlers Componentes UI
  const handleToggleCompStatus = async (comp: ComponenteUI) => {
    const next = comp.estado === "Publicado" ? "Borrador" : "Publicado";
    const res = await cambiarEstadoComponente(comp.id, next);
    if (res.success && res.data) {
      setComponentes((prev) => prev.map((c) => (c.id === comp.id ? res.data! : c)));
      showToast("ok", res.message);
    } else {
      showToast("err", res.message);
    }
  };

  const handleConfirmDeleteComp = async () => {
    if (!deletingComp) return;
    setIsDeletingComp(true);
    const res = await eliminarComponente(deletingComp.id);
    setIsDeletingComp(false);
    if (res.success) {
      setComponentes((prev) => prev.filter((c) => c.id !== deletingComp.id));
      setDeletingComp(null);
      showToast("ok", res.message);
    } else {
      showToast("err", res.message);
    }
  };

  // Handlers APIs
  const handleToggleApiStatus = async (api: EspecificacionAPI) => {
    const next = api.estado === "Publicado" ? "Borrador" : "Publicado";
    const res = await cambiarEstadoApi(api.id, next);
    if (res.success && res.data) {
      setApis((prev) => prev.map((a) => (a.id === api.id ? res.data! : a)));
      showToast("ok", res.message);
    } else {
      showToast("err", res.message);
    }
  };

  const handleConfirmDeleteApi = async () => {
    if (!deletingApi) return;
    setIsDeletingApi(true);
    const res = await eliminarApi(deletingApi.id);
    setIsDeletingApi(false);
    if (res.success) {
      setApis((prev) => prev.filter((a) => a.id !== deletingApi.id));
      setDeletingApi(null);
      showToast("ok", res.message);
    } else {
      showToast("err", res.message);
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
    <div className="flex min-h-screen flex-1 flex-col bg-[#F8F9FA] dark:bg-[#0B0F17]">
      <AdminHeader
        title="Panel de Administración"
        subtitle="Gestión centralizada de guías técnicas, componentes del Kit UI Bogotá y especificaciones de APIs."
      />

      <main className="mx-auto w-full max-w-6xl space-y-6 px-6 py-8 sm:px-8">
        {feedback && (
          <div
            role="status"
            className="flex items-center justify-between rounded-[6px] border border-[#E5E7EB] border-l-2 border-l-[#CC0E35] bg-white px-4 py-3 text-xs font-medium text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
          >
            <span>{feedback.text}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="Cerrar notificación"
              className="text-gray-400 hover:text-[#1E1E1E] dark:hover:text-gray-50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Barra de Pestañas */}
        <div
          role="tablist"
          aria-label="Secciones del panel administrativo"
          className="flex flex-wrap items-center gap-1 border-b border-[#E5E7EB] dark:border-gray-800"
        >
          {(
            [
              { id: "resumen", label: "Resumen General" },
              { id: "componentes", label: `Componentes y Código (${componentes.length})` },
              { id: "apis", label: `APIs y Servicios (${apis.length})` },
            ] as const
          ).map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => switchTab(tab.id)}
                className={`min-h-[44px] border-b-2 px-4 py-2.5 font-heading text-xs font-semibold transition-colors sm:text-sm ${
                  selected
                    ? "border-[#CC0E35] text-[#CC0E35] dark:border-[#F43F5E] dark:text-[#F43F5E]"
                    : "border-transparent text-gray-600 hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ================================================================ */}
        {/* TAB 1: RESUMEN GENERAL                                           */}
        {/* ================================================================ */}
        {activeTab === "resumen" && (
          <section aria-label="Resumen general del gestor de contenidos" className="space-y-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {/* Contador 1: Guías */}
              <div className="flex flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-6 dark:border-gray-800 dark:bg-[#111827]">
                <div>
                  <span className="font-heading text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                    Colección guias
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-heading text-3xl font-bold text-[#1E1E1E] dark:text-gray-50">
                      {guiasPublicadas}
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      publicadas · {guiasBorrador} en borrador o revisión
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                    Lineamientos técnicos y editoriales para orientar trámites hacia la ciudadanía.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] pt-4 dark:border-gray-800">
                  <Link
                    href="/admin/guias/nueva"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-3.5 py-2 font-heading text-xs font-semibold text-white hover:bg-[#a80b2b] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Nueva Guía</span>
                  </Link>
                  <Link
                    href="/admin/guias"
                    className="inline-flex min-h-[38px] items-center rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 font-heading text-xs font-semibold text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
                  >
                    Ver listado ({guias.length})
                  </Link>
                </div>
              </div>

              {/* Contador 2: Componentes UI */}
              <div className="flex flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-6 dark:border-gray-800 dark:bg-[#111827]">
                <div>
                  <span className="font-heading text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                    Colección componentes_ui
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-heading text-3xl font-bold text-[#1E1E1E] dark:text-gray-50">
                      {componentesActivos}
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      activos de {componentes.length} componentes
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                    Componentes accesibles del Kit UI Bogotá y bloques de código TSX reutilizables.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] pt-4 dark:border-gray-800">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingComp(null);
                      setCompModalOpen(true);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-3.5 py-2 font-heading text-xs font-semibold text-white hover:bg-[#a80b2b] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Nuevo Componente</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab("componentes")}
                    className="inline-flex min-h-[38px] items-center rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 font-heading text-xs font-semibold text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
                  >
                    Administrar
                  </button>
                </div>
              </div>

              {/* Contador 3: APIs */}
              <div className="flex flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-6 dark:border-gray-800 dark:bg-[#111827]">
                <div>
                  <span className="font-heading text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                    Colección apis_distritales
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-heading text-3xl font-bold text-[#1E1E1E] dark:text-gray-50">
                      {apisDocumentadas}
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      documentadas de {apis.length} APIs
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                    Contratos HTTP, esquemas JSON y ejemplos cURL de servicios compartidos.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] pt-4 dark:border-gray-800">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingApi(null);
                      setApiModalOpen(true);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-3.5 py-2 font-heading text-xs font-semibold text-white hover:bg-[#a80b2b] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Nueva API</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab("apis")}
                    className="inline-flex min-h-[38px] items-center rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 font-heading text-xs font-semibold text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
                  >
                    Administrar
                  </button>
                </div>
              </div>
            </div>

            {/* Tabla resumen de últimas guías y recursos */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">
                  Guías recientes en el repositorio
                </h2>
                <Link
                  href="/admin/guias"
                  className="font-heading text-xs font-semibold text-[#CC0E35] hover:underline dark:text-[#F43F5E]"
                >
                  Ir al gestor de guías →
                </Link>
              </div>

              <div
                tabIndex={0}
                role="region"
                aria-label="Últimas guías registradas"
                className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]"
              >
                <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                      <th scope="col" className="w-24 px-4 py-3">
                        Código
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Título
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Categoría
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Estado
                      </th>
                      <th scope="col" className="w-28 px-4 py-3 text-right">
                        Acción
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] dark:divide-gray-800">
                    {guias.slice(0, 5).map((g) => (
                      <tr key={g.id} className="hover:bg-[#F8F9FA]/60 dark:hover:bg-gray-800">
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-gray-600 dark:text-gray-400">
                          {g.codigo}
                        </td>
                        <td className="px-4 py-3 font-medium text-[#1E1E1E] dark:text-gray-50">{g.titulo}</td>
                        <td className="px-4 py-3 text-xs text-gray-600 dark:text-gray-400">{g.categoria}</td>
                        <td className="px-4 py-3 text-xs font-medium text-[#1E1E1E] dark:text-gray-50">
                          {g.estado === "Publicado" ? "● Publicado" : `○ ${g.estado}`}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Link
                            href={`/admin/guias/${g.id}`}
                            className="font-heading text-xs font-semibold text-[#CC0E35] hover:underline dark:text-[#F43F5E]"
                          >
                            Editar
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================ */}
        {/* TAB 2: COMPONENTES Y CÓDIGO (`componentes_ui`)                   */}
        {/* ================================================================ */}
        {activeTab === "componentes" && (
          <section aria-label="Gestión de componentes UI y código" className="space-y-4">
            <div className="flex flex-col gap-3 rounded-[8px] border border-[#E5E7EB] bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800 dark:bg-[#111827]">
              <search className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                <div className="sm:flex-1">
                  <label htmlFor={compSearchId} className="sr-only">
                    Buscar componente UI
                  </label>
                  <input
                    id={compSearchId}
                    type="search"
                    value={compSearch}
                    onChange={(e) => setCompSearch(e.target.value)}
                    placeholder="Buscar por nombre, slug o descripción..."
                    className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs sm:text-sm dark:border-gray-800 dark:bg-[#111827]"
                  />
                </div>

                <div>
                  <label htmlFor={compCatId} className="sr-only">
                    Filtrar por categoría de componente
                  </label>
                  <select
                    id={compCatId}
                    value={compCategory}
                    onChange={(e) => setCompCategory(e.target.value)}
                    className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:w-44 dark:border-gray-800 dark:bg-[#111827]"
                  >
                    <option value="Todas">Todas las categorías</option>
                    {CATEGORIAS_COMPONENTE_UI.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={compEstId} className="sr-only">
                    Filtrar por estado de componente
                  </label>
                  <select
                    id={compEstId}
                    value={compEstado}
                    onChange={(e) => setCompEstado(e.target.value)}
                    className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:w-36 dark:border-gray-800 dark:bg-[#111827]"
                  >
                    <option value="Todos">Todos los estados</option>
                    <option value="Publicado">Publicado</option>
                    <option value="Borrador">Borrador</option>
                  </select>
                </div>
              </search>

              <button
                type="button"
                onClick={() => {
                  setEditingComp(null);
                  setCompModalOpen(true);
                }}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-4 py-2 font-heading text-xs font-semibold text-white hover:bg-[#a80b2b] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>+ Nuevo Componente</span>
              </button>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-label="Tabla de componentes del Kit UI Bogotá"
              className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]"
            >
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                    <th scope="col" className="px-4 py-3">
                      Componente
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Categoría
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Props
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Estado
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Actualización
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Acciones rápidas
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] dark:divide-gray-800">
                  {filteredComponentes.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-xs text-gray-500 dark:text-gray-400">
                        No se encontraron componentes con los filtros aplicados.
                      </td>
                    </tr>
                  ) : (
                    filteredComponentes.map((comp) => (
                      <tr key={comp.id} className="align-top hover:bg-[#F8F9FA]/60 dark:hover:bg-gray-800">
                        <td className="px-4 py-3.5">
                          <div className="font-heading text-sm font-semibold text-[#1E1E1E] dark:text-gray-50">
                            {comp.nombre}
                          </div>
                          <div className="font-mono text-[11px] text-gray-500 dark:text-gray-400">{comp.slug}</div>
                          <p className="mt-1 max-w-md text-xs text-gray-600 dark:text-gray-400">{comp.descripcion}</p>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-gray-700 whitespace-nowrap dark:text-gray-300">
                          {comp.categoria}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-gray-600 whitespace-nowrap dark:text-gray-400">
                          {comp.propsTabla.length} props
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium whitespace-nowrap">
                          {comp.estado === "Publicado" ? (
                            <span className="text-[#1E1E1E] dark:text-gray-50">● Publicado</span>
                          ) : (
                            <span className="text-gray-500 dark:text-gray-400">○ Borrador</span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-gray-600 whitespace-nowrap dark:text-gray-400">
                          {formatDate(comp.fechaActualizacion)}
                        </td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingComp(comp);
                                setCompModalOpen(true);
                              }}
                              className="inline-flex min-h-[34px] items-center gap-1 rounded-[4px] border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1E1E1E] hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
                            >
                              <Edit className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Editar</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleCompStatus(comp)}
                              className="inline-flex min-h-[34px] items-center gap-1 rounded-[4px] border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
                            >
                              {comp.estado === "Publicado" ? (
                                <>
                                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Ocultar</span>
                                </>
                              ) : (
                                <>
                                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Publicar</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingComp(comp)}
                              aria-label={`Eliminar componente ${comp.nombre}`}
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
            </div>
          </section>
        )}

        {/* ================================================================ */}
        {/* TAB 3: APIS Y SERVICIOS (`apis_distritales`)                     */}
        {/* ================================================================ */}
        {activeTab === "apis" && (
          <section aria-label="Gestión de especificaciones de APIs" className="space-y-4">
            <div className="flex flex-col gap-3 rounded-[8px] border border-[#E5E7EB] bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800 dark:bg-[#111827]">
              <search className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                <div className="sm:flex-1">
                  <label htmlFor={apiSearchId} className="sr-only">
                    Buscar especificación de API
                  </label>
                  <input
                    id={apiSearchId}
                    type="search"
                    value={apiSearch}
                    onChange={(e) => setApiSearch(e.target.value)}
                    placeholder="Buscar por servicio, endpoint o categoría..."
                    className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs sm:text-sm dark:border-gray-800 dark:bg-[#111827]"
                  />
                </div>

                <div>
                  <label htmlFor={apiMetId} className="sr-only">
                    Filtrar por método HTTP
                  </label>
                  <select
                    id={apiMetId}
                    value={apiMetodo}
                    onChange={(e) => setApiMetodo(e.target.value)}
                    className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:w-40 dark:border-gray-800 dark:bg-[#111827]"
                  >
                    <option value="Todos">Todos los métodos</option>
                    {METODOS_HTTP_API.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={apiEstId} className="sr-only">
                    Filtrar por estado de API
                  </label>
                  <select
                    id={apiEstId}
                    value={apiEstado}
                    onChange={(e) => setApiEstado(e.target.value)}
                    className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:w-36 dark:border-gray-800 dark:bg-[#111827]"
                  >
                    <option value="Todos">Todos los estados</option>
                    <option value="Publicado">Publicado</option>
                    <option value="Borrador">Borrador</option>
                  </select>
                </div>
              </search>

              <button
                type="button"
                onClick={() => {
                  setEditingApi(null);
                  setApiModalOpen(true);
                }}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-4 py-2 font-heading text-xs font-semibold text-white hover:bg-[#a80b2b] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>+ Nueva API</span>
              </button>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-label="Tabla de especificaciones de APIs distritales"
              className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]"
            >
              <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                    <th scope="col" className="px-4 py-3">
                      Método / Endpoint
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Servicio
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Categoría
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Estado
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Actualización
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Acciones rápidas
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] dark:divide-gray-800">
                  {filteredApis.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-xs text-gray-500 dark:text-gray-400">
                        No se encontraron especificaciones de API con los filtros seleccionados.
                      </td>
                    </tr>
                  ) : (
                    filteredApis.map((api) => (
                      <tr key={api.id} className="align-top hover:bg-[#F8F9FA]/60 dark:hover:bg-gray-800">
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span className="inline-block rounded border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-bold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                            {api.metodo}
                          </span>
                          <code className="ml-2 font-mono text-xs text-[#1E1E1E] dark:text-gray-50">
                            {api.endpoint}
                          </code>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-heading text-sm font-semibold text-[#1E1E1E] dark:text-gray-50">
                            {api.nombreServicio}
                          </div>
                          <p className="mt-0.5 max-w-sm text-xs text-gray-600 dark:text-gray-400">{api.descripcion}</p>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-gray-700 whitespace-nowrap dark:text-gray-300">
                          {api.categoria}
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium whitespace-nowrap">
                          {api.estado === "Publicado" ? (
                            <span className="text-[#1E1E1E] dark:text-gray-50">● Publicado</span>
                          ) : (
                            <span className="text-gray-500 dark:text-gray-400">○ Borrador</span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-gray-600 whitespace-nowrap dark:text-gray-400">
                          {formatDate(api.fechaActualizacion)}
                        </td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingApi(api);
                                setApiModalOpen(true);
                              }}
                              className="inline-flex min-h-[34px] items-center gap-1 rounded-[4px] border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1E1E1E] hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
                            >
                              <Edit className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Editar</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleApiStatus(api)}
                              className="inline-flex min-h-[34px] items-center gap-1 rounded-[4px] border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
                            >
                              {api.estado === "Publicado" ? (
                                <>
                                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Ocultar</span>
                                </>
                              ) : (
                                <>
                                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Publicar</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingApi(api)}
                              aria-label={`Eliminar API ${api.nombreServicio}`}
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
            </div>
          </section>
        )}
      </main>

      {/* Modales CRUD de Componentes y APIs */}
      <ComponenteFormModal
        isOpen={compModalOpen}
        initialComponente={editingComp}
        onClose={() => setCompModalOpen(false)}
        onSaved={(saved, msg) => {
          setComponentes((prev) => {
            const exists = prev.some((c) => c.id === saved.id);
            return exists ? prev.map((c) => (c.id === saved.id ? saved : c)) : [saved, ...prev];
          });
          setCompModalOpen(false);
          showToast("ok", msg);
        }}
      />

      <ApiFormModal
        isOpen={apiModalOpen}
        initialApi={editingApi}
        onClose={() => setApiModalOpen(false)}
        onSaved={(saved, msg) => {
          setApis((prev) => {
            const exists = prev.some((a) => a.id === saved.id);
            return exists ? prev.map((a) => (a.id === saved.id ? saved : a)) : [saved, ...prev];
          });
          setApiModalOpen(false);
          showToast("ok", msg);
        }}
      />

      <ConfirmDeleteDialog
        isOpen={Boolean(deletingComp)}
        title="¿Eliminar componente del Kit UI?"
        itemName={deletingComp ? `${deletingComp.nombre} (${deletingComp.slug})` : ""}
        description="El componente se eliminará de la colección componentes_ui y dejará de mostrarse en el catálogo público."
        isDeleting={isDeletingComp}
        onCancel={() => setDeletingComp(null)}
        onConfirm={handleConfirmDeleteComp}
      />

      <ConfirmDeleteDialog
        isOpen={Boolean(deletingApi)}
        title="¿Eliminar especificación de API?"
        itemName={
          deletingApi ? `${deletingApi.metodo} ${deletingApi.endpoint} — ${deletingApi.nombreServicio}` : ""
        }
        description="La especificación se retirará de la colección apis_distritales y del directorio técnico."
        isDeleting={isDeletingApi}
        onCancel={() => setDeletingApi(null)}
        onConfirm={handleConfirmDeleteApi}
      />
    </div>
  );
};
