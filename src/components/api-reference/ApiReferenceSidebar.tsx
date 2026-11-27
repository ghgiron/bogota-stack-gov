import { CATEGORIAS_API, type CategoriaAPI, type EspecificacionAPI } from "@/types/cms";
import Link from "next/link";
import type React from "react";

interface ApiReferenceSidebarProps {
  apis: EspecificacionAPI[];
  activeSlug?: string;
}

export const ApiReferenceSidebar: React.FC<ApiReferenceSidebarProps> = ({ apis, activeSlug }) => {
  const isOverview = !activeSlug || activeSlug === "catalogo";

  const groupedByCategory: Record<CategoriaAPI, EspecificacionAPI[]> = {
    Pagos: [],
    Autenticación: [],
    Notificaciones: [],
    "Firma Digital": [],
    Interoperabilidad: [],
  };

  for (const api of apis) {
    const cat = (CATEGORIAS_API as string[]).includes(api.categoria)
      ? api.categoria
      : "Interoperabilidad";
    groupedByCategory[cat].push(api);
  }

  return (
    <aside
      aria-label="Árbol de navegación de APIs distritales"
      className="w-full shrink-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:w-64 lg:self-start lg:overflow-y-auto lg:pr-2"
    >
      <nav aria-label="Categorías y endpoints de Soluciones Compartidas" className="space-y-6">
        <div>
          <p className="mb-2 font-heading text-[11px] font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
            Soluciones Compartidas
          </p>
          <ul className="border-l border-[#E5E7EB] dark:border-gray-800">
            <li>
              <Link
                href="/soluciones-compartidas"
                aria-current={isOverview ? "page" : undefined}
                className={`-ml-px block border-l-2 py-2 pl-3 text-sm transition-colors ${
                  isOverview
                    ? "border-[#CC0E35] bg-[#F8F9FA] font-semibold text-[#CC0E35] dark:border-[#F43F5E] dark:bg-[#111827] dark:text-[#F43F5E]"
                    : "border-transparent text-gray-600 hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
                }`}
              >
                Resumen y catálogo general
              </Link>
            </li>
            <li>
              <Link
                href="/soluciones-compartidas/apis"
                className="-ml-px block border-l-2 border-transparent py-1.5 pl-3 text-xs text-gray-600 transition-colors hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
              >
                Directorio tabular OpenAPI 3.1
              </Link>
            </li>
          </ul>
        </div>

        {CATEGORIAS_API.map((categoria) => {
          const items = groupedByCategory[categoria];
          return (
            <div key={categoria}>
              <p className="mb-2 flex items-center justify-between font-heading text-[11px] font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
                <span>{categoria}</span>
                <span className="font-mono text-[10px] font-normal text-gray-500 tabular-nums dark:text-gray-400">
                  {items.length}
                </span>
              </p>

              {items.length > 0 ? (
                <ul className="space-y-0.5 border-l border-[#E5E7EB] dark:border-gray-800">
                  {items.map((api) => {
                    const isActive =
                      api.slug === activeSlug ||
                      (activeSlug === "pagos-iniciar-bpay" && api.slug === "bb-payment");

                    return (
                      <li key={api.id}>
                        <Link
                          href={`/soluciones-compartidas/${api.slug}`}
                          aria-current={isActive ? "page" : undefined}
                          className={`-ml-px flex items-start gap-2 border-l-2 py-2 pr-2 pl-3 text-xs transition-colors ${
                            isActive
                              ? "border-[#CC0E35] bg-[#F8F9FA] font-semibold text-[#1E1E1E] dark:border-[#F43F5E] dark:bg-[#111827] dark:text-gray-50"
                              : "border-transparent text-gray-600 hover:bg-[#F8F9FA] hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50"
                          }`}
                        >
                          <span
                            className={`mt-0.5 shrink-0 rounded-[4px] border px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none uppercase ${
                              isActive
                                ? "border-[#CC0E35] bg-white text-[#CC0E35] dark:border-[#F43F5E] dark:bg-[#111827] dark:text-[#F43F5E]"
                                : "border-[#E5E7EB] bg-[#F8F9FA] text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
                            }`}
                          >
                            {api.metodo}
                          </span>
                          <span className="min-w-0 leading-snug">
                            <span
                              className={`block ${isActive ? "text-[#CC0E35] dark:text-[#F43F5E]" : "text-[#1E1E1E] dark:text-gray-50"}`}
                            >
                              {api.nombreServicio}
                            </span>
                            <span className="mt-0.5 block truncate font-mono text-[10px] font-normal text-gray-500 dark:text-gray-400">
                              {api.endpoint}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="border-l border-[#E5E7EB] py-1.5 pl-3 text-xs text-gray-400 dark:border-gray-800">
                  Sin endpoints publicados
                </p>
              )}
            </div>
          );
        })}

        <div className="border-t border-[#E5E7EB] pt-4 text-xs text-gray-600 dark:border-gray-800 dark:text-gray-400">
          <p className="font-heading text-[11px] font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
            Recursos de Integración
          </p>
          <ul className="mt-2 space-y-1.5">
            <li>
              <Link
                href="/soluciones-compartidas/autenticacion"
                className="text-gray-600 hover:text-[#CC0E35] dark:text-gray-400 dark:hover:text-[#F43F5E]"
              >
                Esquemas OIDC y Credenciales W3C
              </Link>
            </li>
            <li>
              <Link
                href="/soluciones-compartidas/sdk-interop"
                className="text-gray-600 hover:text-[#CC0E35] dark:text-gray-400 dark:hover:text-[#F43F5E]"
              >
                SDK Distrital (@bogota/interop-sdk)
              </Link>
            </li>
          </ul>
          <a
            href="mailto:bogotastack@alcaldiabogota.gov.co"
            className="mt-3 block break-all font-medium text-[#CC0E35] underline underline-offset-2 dark:text-[#F43F5E]"
          >
            bogotastack@alcaldiabogota.gov.co
          </a>
        </div>
      </nav>
    </aside>
  );
};
