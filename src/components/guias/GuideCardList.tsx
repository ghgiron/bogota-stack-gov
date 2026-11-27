"use client";

import {
  ArrowRight,
  BookOpen,
  Code2,
  ExternalLink,
  Layers,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import type { RoleFilter } from "./GuidesFilterBar";

export interface GuideMasterItem {
  id: string;
  number: string;
  title: string;
  fullName: string;
  description: string;
  roles: ("estrategico" | "ux-ui" | "ingenieria")[];
  primaryRoleLabel: string;
  route: string;
  isExternal?: boolean;
  tags: string[];
}

export const MASTER_GUIDES: GuideMasterItem[] = [
  {
    id: "integracion-distrital",
    number: "1.1",
    title: "Integración Distrital al Portal Transaccional",
    fullName: "1.1 Integración Distrital al Portal Transaccional",
    description:
      "Niveles de madurez distrital y momentos de experiencia para integrar trámites al Portal Transaccional.",
    roles: ["estrategico"],
    primaryRoleLabel: "Estratégico",
    route: "/guias-de-vinculacion/integracion-distrital",
    tags: ["Portal Transaccional", "Madurez", "Momentos"],
  },
  {
    id: "diseno-y-usabilidad",
    number: "1.2",
    title: "Diseño y Usabilidad",
    fullName: "1.2 Diseño y Usabilidad",
    description:
      "Patrones de interacción, navegación paso a paso, formularios de una sola vez y principios de diseño público para la ciudadanía.",
    roles: ["ux-ui"],
    primaryRoleLabel: "UX / UI",
    route: "/guias-de-vinculacion/diseno-y-usabilidad",
    tags: ["Stepper", "Formularios", "Once-Only", "Kit UI"],
  },
  {
    id: "contenido-lenguaje-claro",
    number: "1.3",
    title: "Contenido y Lenguaje Claro",
    fullName: "1.3 Contenido y Lenguaje Claro",
    description:
      "Guía de redacción, microcopy accesible, tono institucional empático y eliminación de barreras léxicas en trámites públicos.",
    roles: ["ux-ui"],
    primaryRoleLabel: "UX / UI",
    route: "/guias-de-vinculacion/lenguaje-claro",
    tags: ["Redacción", "Lenguaje Claro", "Accesibilidad Cognitiva"],
  },
  {
    id: "interoperabilidad",
    number: "1.4",
    title: "Interoperabilidad Distrital",
    fullName: "1.4 Interoperabilidad Distrital",
    description:
      "Arquitectura de integración segura con el bus distrital, eventos, políticas mTLS y cliente oficial @bogota/interop-sdk.",
    roles: ["ingenieria"],
    primaryRoleLabel: "Dev",
    route: "/guias-de-vinculacion/interoperabilidad",
    tags: ["mTLS", "Eventos", "OpenAPI 3.1", "Seguridad"],
  },
  {
    id: "autenticacion",
    number: "1.5",
    title: "Vinculación de Autenticación y Credenciales Verificables",
    fullName: "1.5 Vinculación de Autenticación y Credenciales Verificables",
    description:
      "Inicio de sesión único (SSO) federado con OIDC + PKCE, verificación de identidad y credenciales verificables W3C.",
    roles: ["ingenieria"],
    primaryRoleLabel: "Dev",
    route: "/guias-de-vinculacion/autenticacion",
    tags: ["SSO OIDC", "PKCE", "Billetera Digital", "W3C VCs"],
  },
  {
    id: "bb-adopcion",
    number: "1.6",
    title: "Adopción de Soluciones Compartidas",
    fullName: "1.6 Adopción de Soluciones Compartidas",
    description:
      "Modelo de capacidades reutilizables de la Alcaldía de Bogotá y criterios de adopción para optimizar tiempos y recursos.",
    roles: ["estrategico"],
    primaryRoleLabel: "Estratégico",
    route: "/guias-de-vinculacion/bb-adopcion",
    tags: ["Soluciones Compartidas", "Reutilización", "Alcaldía de Bogotá"],
  },
  {
    id: "bb-tecnica",
    number: "1.7",
    title: "Implementación Técnica de Soluciones",
    fullName: "1.7 Implementación Técnica de Soluciones",
    description:
      "Especificación técnica, endpoints RESTful, webhooks, eventos mTLS y sandboxes para pagos B-Pay y notificaciones.",
    roles: ["ingenieria"],
    primaryRoleLabel: "Dev",
    route: "/guias-de-vinculacion/bb-implementacion-tecnica",
    tags: ["B-Pay", "RESTful", "Webhooks", "mTLS"],
  },
  {
    id: "integracion-datos",
    number: "1.8",
    title: "Integración de Datos",
    fullName: "1.8 Integración de Datos",
    description:
      "Lineamientos de ingestión, modelos de datos canónicos distritales y trazabilidad analítica de la Alcaldía de Bogotá.",
    roles: ["ingenieria"],
    primaryRoleLabel: "Dev",
    route: "/guias-de-vinculacion/integracion-de-datos",
    tags: ["OpenAPI 3.1", "Trazabilidad", "Modelos Canónicos"],
  },
  {
    id: "accesibilidad",
    number: "1.9",
    title: "Accesibilidad Digital",
    fullName: "1.9 Accesibilidad Digital",
    description:
      "Criterios de éxito WCAG 2.2 Nivel AA/AAA, navegación por teclado, contraste cromático y pruebas con lectores de pantalla.",
    roles: ["ux-ui", "ingenieria"],
    primaryRoleLabel: "UX/UI / Dev",
    route: "/guias-de-vinculacion/accesibilidad-digital",
    tags: ["WCAG 2.2", "Teclado", "ARIA", "Contraste"],
  },
];

import type { GuiaVinculacion } from "@/types/guide";

export interface GuideCardListProps {
  searchQuery: string;
  selectedRole: RoleFilter;
  onResetFilters: () => void;
  guides?: GuiaVinculacion[];
}

export default function GuideCardList({
  searchQuery,
  selectedRole,
  onResetFilters,
  guides,
}: GuideCardListProps) {
  // Construir lista dinámica si fue provista desde Firestore / CMS
  const baseGuides: GuideMasterItem[] = useMemo(() => {
    if (guides && guides.length > 0) {
      return guides.map((g) => {
        const auds = g.audiencias || g.audiences || ["UX / UI"];
        const roles: ("estrategico" | "ux-ui" | "ingenieria")[] = [];
        for (const a of auds) {
          if (a.includes("Directivo") || a.includes("Estratégico")) roles.push("estrategico");
          else if (a.includes("UX") || a.includes("UI")) roles.push("ux-ui");
          else if (a.includes("Ingeniería") || a.includes("Dev")) roles.push("ingenieria");
        }
        if (roles.length === 0) roles.push("ux-ui");

        return {
          id: g.id || g.slug,
          number: g.numeroIdentificador || g.number || "1.X",
          title: g.titulo || g.title || "Guía Distrital",
          fullName: g.titulo || g.title || "Guía de Vinculación",
          description: g.resumenEjecutivo || g.summary || "",
          roles,
          primaryRoleLabel: roles.includes("estrategico")
            ? "Estratégico"
            : roles.includes("ingenieria")
              ? "Ingeniería"
              : "UX / UI",
          route: `/guias-de-vinculacion/${g.slug}`,
          tags: g.badges && g.badges.length > 0 ? g.badges : [g.categoriaPrincipal || g.category || "Distrital"],
        };
      });
    }
    return MASTER_GUIDES;
  }, [guides]);

  // Filtrado reactivo en tiempo real
  const filteredGuides = useMemo(() => {
    return baseGuides.filter((guide) => {
      // Filtro por rol
      const matchesRole = selectedRole === "todas" || guide.roles.includes(selectedRole);

      // Filtro por búsqueda de texto
      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesRole;

      const matchesText =
        guide.number.toLowerCase().includes(query) ||
        guide.title.toLowerCase().includes(query) ||
        guide.fullName.toLowerCase().includes(query) ||
        guide.description.toLowerCase().includes(query) ||
        guide.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesRole && matchesText;
    });
  }, [searchQuery, selectedRole]);

  if (filteredGuides.length === 0) {
    return (
      <div
        id="guides-grid-region"
        role="region"
        aria-live="polite"
        className="w-full p-10 sm:p-14 bg-surface-container-lowest border border-surface-container-high rounded-[15px] text-center flex flex-col items-center justify-center gap-4 shadow-sm dark:bg-[#111827] dark:border-gray-800"
      >
        <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant dark:text-gray-400 dark:bg-gray-800">
          <Search className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="max-w-md">
          <h3 className="font-heading text-lg font-bold text-on-surface dark:text-gray-50">
            No se encontraron guías que coincidan
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-1 dark:text-gray-400">
            No hay guías que correspondan al término &ldquo;{searchQuery}&rdquo; en la categoría
            seleccionada.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-[5px] bg-primary text-white text-xs font-heading font-semibold hover:bg-primary-hover transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0049AE] focus:ring-offset-2 min-h-[44px] dark:bg-[#E11D48]"
        >
          <span>Restablecer Filtros</span>
        </button>
      </div>
    );
  }

  return (
    <div
      id="guides-grid-region"
      role="region"
      aria-live="polite"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {filteredGuides.map((guide) => {
        // Estilos contextuales de badge según perfil
        const isEstrategico = guide.roles.includes("estrategico") && !guide.roles.includes("ux-ui");
        const isUx = guide.roles.includes("ux-ui") && !guide.roles.includes("ingenieria");
        const isIngenieria = guide.roles.includes("ingenieria") && !guide.roles.includes("ux-ui");
        const isMixto = guide.roles.includes("ux-ui") && guide.roles.includes("ingenieria");

        const badgeStyles = "bg-[#F8F9FA] text-[#1E1E1E] border-[#E5E7EB]";

        return (
          <article
            key={guide.id}
            className="flex flex-col justify-between bg-surface-container-lowest border border-surface-container-high rounded-[15px] p-6 shadow-sm hover:shadow-md transition-all hover:border-surface-container-highest group relative focus-within:ring-2 focus-within:ring-[#0049AE] dark:bg-[#111827] dark:border-gray-800"
          >
            <div className="flex flex-col gap-4">
              {/* Etiqueta superior (Badge de perfil) */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[5px] text-[11px] font-heading font-bold uppercase tracking-wider border ${badgeStyles}`}
                >
                  {isEstrategico && <ShieldCheck className="w-3 h-3" />}
                  {isUx && <Palette className="w-3 h-3" />}
                  {isIngenieria && <Code2 className="w-3 h-3" />}
                  {isMixto && <Sparkles className="w-3 h-3" />}
                  <span>{guide.primaryRoleLabel}</span>
                </span>
              </div>

              {/* Título H3 */}
              <h3 className="font-heading text-lg sm:text-xl font-bold text-on-surface group-hover:text-primary transition-colors leading-snug dark:text-gray-50">
                <Link
                  href={guide.route}
                  className="focus:outline-none focus:underline after:absolute after:inset-0"
                >
                  {guide.fullName}
                </Link>
              </h3>

              {/* Párrafo descriptivo del propósito */}
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-3 dark:text-gray-400">
                {guide.description}
              </p>

              {/* Tags clave */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {guide.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-[4px] bg-surface-container-low text-[10px] font-medium text-on-surface-variant border border-surface-container-high/60 dark:bg-[#0F1623] dark:text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Botón / Enlace Leer Guía */}
            <div className="pt-5 mt-5 border-t border-surface-container-high flex items-center justify-between relative z-10 dark:border-gray-800">
              <span className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-primary group-hover:text-primary-hover transition-colors min-h-[44px] dark:text-[#F43F5E]">
                <span>Leer Guía</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
