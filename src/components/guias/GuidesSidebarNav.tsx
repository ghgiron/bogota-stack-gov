"use client";

import type { GuiaVinculacion } from "@/types/guide";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { useMemo, useState } from "react";

export interface MasterGuideNavItem {
  id: string;
  number: string;
  title: string;
  slug: string;
  href: string;
}

const REMOVED_SLUGS = new Set([
  "sobre-bogota-stack",
  "guia-marco-gobernanza",
  "marco-gobernanza",
  "kit-ui-bogota",
  "guia-kit-ui-bogota",
  "kit-ui",
]);

const DEFAULT_GUIDE_TREE: MasterGuideNavItem[] = [
  {
    id: "g11",
    number: "1.1",
    title: "Integración Distrital",
    slug: "integracion-distrital",
    href: "/guias-de-vinculacion/integracion-distrital",
  },
  {
    id: "g12",
    number: "1.2",
    title: "Diseño y Usabilidad",
    slug: "diseno-y-usabilidad",
    href: "/guias-de-vinculacion/diseno-y-usabilidad",
  },
  {
    id: "g13",
    number: "1.3",
    title: "Contenido y Lenguaje Claro",
    slug: "lenguaje-claro",
    href: "/guias-de-vinculacion/lenguaje-claro",
  },
  {
    id: "g14",
    number: "1.4",
    title: "Interoperabilidad Distrital",
    slug: "interoperabilidad",
    href: "/guias-de-vinculacion/interoperabilidad",
  },
  {
    id: "g15",
    number: "1.5",
    title: "Vinculación de Autenticación",
    slug: "autenticacion",
    href: "/guias-de-vinculacion/autenticacion",
  },
  {
    id: "g16",
    number: "1.6",
    title: "Adopción de Soluciones Compartidas",
    slug: "bb-adopcion",
    href: "/guias-de-vinculacion/bb-adopcion",
  },
  {
    id: "g17",
    number: "1.7",
    title: "Implementación Técnica de Soluciones",
    slug: "bb-implementacion-tecnica",
    href: "/guias-de-vinculacion/bb-implementacion-tecnica",
  },
  {
    id: "g18",
    number: "1.8",
    title: "Integración de Datos",
    slug: "integracion-de-datos",
    href: "/guias-de-vinculacion/integracion-de-datos",
  },
  {
    id: "g19",
    number: "1.9",
    title: "Accesibilidad Digital",
    slug: "accesibilidad-digital",
    href: "/guias-de-vinculacion/accesibilidad-digital",
  },
];

const SLUG_TO_HREF: Record<string, string> = {
  "integracion-distrital": "/guias-de-vinculacion/integracion-distrital",
  "diseno-y-usabilidad": "/guias-de-vinculacion/diseno-y-usabilidad",
  "contenido-lenguaje-claro": "/guias-de-vinculacion/lenguaje-claro",
  "lenguaje-claro": "/guias-de-vinculacion/lenguaje-claro",
  "interoperabilidad-distrital": "/guias-de-vinculacion/interoperabilidad",
  interoperabilidad: "/guias-de-vinculacion/interoperabilidad",
  "vinculacion-autenticacion": "/guias-de-vinculacion/autenticacion",
  autenticacion: "/guias-de-vinculacion/autenticacion",
  "building-blocks-adopcion": "/guias-de-vinculacion/bb-adopcion",
  "bb-adopcion": "/guias-de-vinculacion/bb-adopcion",
  "bb-implementacion-tecnica": "/guias-de-vinculacion/bb-implementacion-tecnica",
  "integracion-de-datos": "/guias-de-vinculacion/integracion-de-datos",
  "accesibilidad-digital": "/guias-de-vinculacion/accesibilidad-digital",
};

export interface GuidesSidebarNavProps {
  activeGuideSlug?: string;
  guides?: GuiaVinculacion[];
}

export const GuidesSidebarNav: React.FC<GuidesSidebarNavProps> = ({ activeGuideSlug, guides }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navTree = useMemo<MasterGuideNavItem[]>(() => {
    if (guides && guides.length > 0) {
      return guides
        .filter((g) => !REMOVED_SLUGS.has(g.slug) && !REMOVED_SLUGS.has(g.id || ""))
        .map((g, index) => {
          const slug = g.slug;
          return {
            id: g.id || slug,
            number: g.numeroIdentificador || g.number || `1.${index + 1}`,
            title: g.titulo || g.title || "Guía Distrital",
            slug,
            href: SLUG_TO_HREF[slug] || `/guias-de-vinculacion/${slug}`,
          };
        });
    }
    return DEFAULT_GUIDE_TREE;
  }, [guides]);

  const isOverviewActive = !activeGuideSlug || activeGuideSlug === "catalogo";

  if (isCollapsed) {
    return (
      <aside
        aria-label="Árbol de Guías de Vinculación (contraído)"
        className="w-full shrink-0 lg:sticky lg:top-28 lg:w-auto lg:self-start"
      >
        <button
          type="button"
          onClick={() => setIsCollapsed(false)}
          aria-expanded={false}
          title="Mostrar menú de Guías de Vinculación"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-2 font-heading text-xs font-semibold text-[#1E1E1E] transition-colors hover:border-[#CC0E35] hover:text-[#CC0E35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
        >
          <PanelLeftOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="lg:sr-only">Mostrar guías</span>
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Árbol de Guías de Vinculación"
      className="w-full shrink-0 lg:sticky lg:top-28 lg:w-64 lg:self-start"
    >
      <nav aria-label="Índice jerárquico de guías" className="flex flex-col gap-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="font-heading text-xs font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
              Guías de Vinculación
            </p>
            <button
              type="button"
              onClick={() => setIsCollapsed(true)}
              aria-expanded={true}
              title="Contraer menú lateral"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[5px] border border-transparent text-gray-500 transition-colors hover:border-[#E5E7EB] hover:bg-[#F8F9FA] hover:text-[#1E1E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC0E35] dark:text-gray-400 dark:hover:border-gray-800 dark:hover:bg-[#111827] dark:hover:text-gray-50"
            >
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Contraer menú lateral</span>
            </button>
          </div>
          <ul className="flex flex-col border-l border-[#E5E7EB] dark:border-gray-800">
            <li>
              <Link
                href="/guias-de-vinculacion"
                aria-current={isOverviewActive ? "page" : undefined}
                className={`-ml-px flex items-baseline gap-2 border-l-2 py-2 pl-3 text-sm transition-colors ${
                  isOverviewActive
                    ? "border-[#CC0E35] font-semibold text-[#CC0E35] dark:border-[#F43F5E] dark:text-[#F43F5E]"
                    : "border-transparent text-gray-600 hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
                }`}
              >
                <span className="shrink-0 font-mono text-xs tabular-nums">1.0</span>
                <span className="leading-snug">Guías de Vinculación al Portal Transaccional</span>
              </Link>
            </li>

            {navTree.map((guide) => {
              const isCurrent =
                guide.slug === activeGuideSlug ||
                (guide.slug === "autenticacion" &&
                  activeGuideSlug === "vinculacion-autenticacion") ||
                (guide.slug === "lenguaje-claro" &&
                  activeGuideSlug === "contenido-lenguaje-claro");

              return (
                <li key={guide.id}>
                  <Link
                    href={guide.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`-ml-px flex items-baseline gap-2 border-l-2 py-2 pl-3 text-sm transition-colors ${
                      isCurrent
                        ? "border-[#CC0E35] font-semibold text-[#CC0E35] dark:border-[#F43F5E] dark:text-[#F43F5E]"
                        : "border-transparent text-gray-600 hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
                    }`}
                  >
                    <span className="shrink-0 font-mono text-xs tabular-nums">{guide.number}</span>
                    <span className="leading-snug">{guide.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="border-t border-[#E5E7EB] pt-4 text-xs text-gray-600 dark:border-gray-800 dark:text-gray-400">
          <p className="font-heading font-semibold text-[#1E1E1E] dark:text-gray-50">Soporte técnico</p>
          <a
            href="mailto:bogotastack@alcaldiabogota.gov.co"
            className="mt-1 block break-all text-[#CC0E35] underline underline-offset-2 dark:text-[#F43F5E]"
          >
            bogotastack@alcaldiabogota.gov.co
          </a>
        </div>
      </nav>
    </aside>
  );
};
