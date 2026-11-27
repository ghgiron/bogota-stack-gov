"use client";

import { AccessibilityPanel } from "@/components/layout/AccessibilityPanel";
import { useThemeAccessibility } from "@/components/providers/ThemeAccessibilityProvider";
import {
  BookOpen,
  Code2,
  ExternalLink,
  LayoutDashboard,
  Menu,
  Moon,
  Server,
  Sun,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type React from "react";
import { useState } from "react";

interface NavItem {
  id: "resumen" | "guias" | "componentes" | "apis";
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "resumen",
    label: "Resumen General",
    href: "/admin/dashboard?tab=resumen",
    icon: LayoutDashboard,
  },
  {
    id: "guias",
    label: "Guías y Documentación",
    href: "/admin/guias",
    icon: BookOpen,
  },
  {
    id: "componentes",
    label: "Componentes y Código",
    href: "/admin/dashboard?tab=componentes",
    icon: Code2,
  },
  {
    id: "apis",
    label: "APIs y Servicios",
    href: "/admin/dashboard?tab=apis",
    icon: Server,
  },
];

export const AdminSidebar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTabParam = searchParams.get("tab") || "resumen";
  const { settings, mounted, toggleLightDark } = useThemeAccessibility();
  const isDark = mounted && settings.theme === "dark";

  const isItemActive = (item: NavItem): boolean => {
    if (item.id === "guias") {
      return pathname?.startsWith("/admin/guias") ?? false;
    }
    if (pathname?.startsWith("/admin/guias")) {
      return false;
    }
    return activeTabParam === item.id;
  };

  return (
    <>
      {/* Barra superior compacta para pantallas móviles */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#E5E7EB] bg-white px-4 py-3 lg:hidden dark:border-gray-800 dark:bg-[#111827]">
        <div className="flex items-center gap-2.5">
          <Image
            src="/Logo-Bogota-Color.png"
            alt="Alcaldía de Bogotá"
            width={56}
            height={28}
            className="h-7 w-auto object-contain"
          />
          <span className="font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">
            Alcaldía de Bogotá · Gestor de Contenidos
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Cerrar navegación administrativa" : "Abrir navegación administrativa"}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[5px] border border-[#E5E7EB] bg-white text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Navegación Lateral Unificada */}
      <aside
        aria-label="Navegación del Gestor de Contenidos"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col justify-between border-r border-[#E5E7EB] bg-white transition-transform duration-200 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 dark:border-gray-800 dark:bg-[#111827] ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Cabecera sobria institucional */}
          <div className="border-b border-[#E5E7EB] px-5 py-5 dark:border-gray-800">
            <Link
              href="/admin/dashboard?tab=resumen"
              onClick={() => setMobileOpen(false)}
              className="flex flex-col gap-2"
            >
              <Image
                src="/Logo-Bogota-Color.png"
                alt="Alcaldía de Bogotá"
                width={68}
                height={34}
                className="h-8 w-auto object-contain object-left"
              />
              <div>
                <span className="block font-heading text-xs font-bold tracking-tight text-[#1E1E1E] dark:text-gray-50">
                  Alcaldía de Bogotá
                </span>
                <span className="block font-sans text-xs text-gray-600 dark:text-gray-400">
                  Gestor de Contenidos
                </span>
              </div>
            </Link>
          </div>

          {/* Lista de secciones del CMS */}
          <nav className="px-3 py-4" aria-label="Secciones del CMS">
            <ul className="m-0 list-none space-y-1 p-0">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isItemActive(item);

                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[44px] items-center gap-3 rounded-[5px] px-3 py-2.5 text-sm transition-colors ${
                        active
                          ? "bg-[#CC0E35] font-heading font-semibold text-white dark:bg-[#E11D48]"
                          : "font-sans font-medium text-[#1E1E1E] hover:bg-[#F8F9FA] hover:text-[#CC0E35] dark:text-gray-50 dark:hover:bg-gray-800 dark:hover:text-[#F43F5E]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${active ? "text-white" : "text-gray-500 dark:text-gray-400"}`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Pie discreto con controles de tema/accesibilidad y enlace al portal público */}
        <div className="border-t border-[#E5E7EB] bg-[#F8F9FA] p-4 dark:border-gray-800 dark:bg-[#0F1623]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={toggleLightDark}
              aria-label={isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
              aria-pressed={isDark}
              className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-2 rounded-[5px] border border-[#E5E7EB] bg-white px-2.5 text-xs font-medium text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-100 dark:hover:bg-gray-800"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#FAB62D]" aria-hidden="true" />
                  <span>Claro</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Oscuro</span>
                </>
              )}
            </button>
            <AccessibilityPanel placement="top-left" />
          </div>
          <Link
            href="/"
            className="flex min-h-[40px] items-center justify-between rounded-[5px] px-3 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-white hover:text-[#CC0E35] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-[#F43F5E]"
          >
            <span>Ver Portal Público ↗</span>
            <ExternalLink className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
          </Link>
          <p className="mt-2 px-3 text-[11px] text-gray-500 dark:text-gray-400">
            Alcaldía de Bogotá · Bogotá Stack
          </p>
        </div>
      </aside>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Cerrar menú lateral"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 h-full w-full border-0 bg-black/40 p-0 lg:hidden"
        />
      )}
    </>
  );
};
