"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";
import { useState } from "react";

export const SidebarKitUi: React.FC = () => {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const resumen = [{ label: "Galería de Componentes (CMS)", href: "/kit-ui", icon: "widgets" }];

  const fundamentos = [
    { label: "Colores y Paleta", href: "/kit-ui/colores", icon: "palette" },
    { label: "Tipografía (Montserrat)", href: "/kit-ui/tipografia", icon: "text_fields" },
    { label: "Grilla y Espaciados", href: "/kit-ui/espaciados", icon: "grid_view" },
    { label: "Íconos y símbolos", href: "/kit-ui/iconos", icon: "sentiment_satisfied" },
    { label: "Bordes y Sombras", href: "/kit-ui/bordes", icon: "border_style" },
  ];

  const componentes = [
    { label: "Botones", href: "/kit-ui/componentes/botones", icon: "smart_button" },
    { label: "Colapsables", href: "/kit-ui/componentes/colapsables", icon: "expand_more" },
    { label: "Botón de radio", href: "/kit-ui/componentes/radio", icon: "radio_button_checked" },
    { label: "Inputs (Campos de texto)", href: "/kit-ui/componentes/inputs", icon: "edit_square" },
    {
      label: "Dropdowns (Selectores)",
      href: "/kit-ui/componentes/dropdowns",
      icon: "arrow_drop_down_circle",
    },
  ];

  return (
    <aside
      aria-label="Navegación del Kit UI Bogotá"
      className={`shrink-0 rounded-[8px] border border-[#E5E7EB] bg-white transition-all duration-200 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto dark:border-gray-800 dark:bg-[#111827] ${
        isCollapsed ? "w-full p-2 lg:w-16 lg:p-2.5" : "w-full p-4 lg:w-64"
      }`}
    >
      <div
        className={`mb-4 flex items-center border-b border-[#E5E7EB] pb-2 dark:border-gray-800 ${
          isCollapsed ? "justify-center" : "justify-between"
        }`}
      >
        {!isCollapsed && (
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="truncate font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">
              Kit UI Bogotá
            </span>
            <span className="shrink-0 rounded border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-semibold text-gray-600 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400">
              v1.0
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={isCollapsed ? "Expandir menú lateral" : "Colapsar menú lateral"}
          aria-expanded={!isCollapsed}
          title={isCollapsed ? "Expandir menú lateral" : "Colapsar menú lateral"}
          className="flex h-11 min-h-[44px] w-11 min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] text-gray-600 transition-colors hover:bg-[#F8F9FA] hover:text-[#CC0E35] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-[#F43F5E]"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {isCollapsed ? "last_page" : "first_page"}
          </span>
        </button>
      </div>

      <div className="flex flex-col gap-5">
        {/* Catálogo Principal Conectado al CMS */}
        <div>
          {!isCollapsed && (
            <span className="mb-2 block truncate px-2 font-heading text-[11px] font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
              Catálogo Oficial
            </span>
          )}
          <nav className="flex flex-col gap-1" aria-label="Catálogo Oficial Kit UI">
            {resumen.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-[44px] items-center rounded-[5px] text-xs transition-colors ${
                    isCollapsed ? "justify-center p-2.5" : "gap-2.5 px-3 py-2"
                  } ${
                    isActive
                      ? "border-l-2 border-[#CC0E35] bg-[#F8F9FA] font-semibold text-[#CC0E35] dark:border-[#F43F5E] dark:bg-[#111827] dark:text-[#F43F5E]"
                      : "font-medium text-gray-600 hover:bg-[#F8F9FA] hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50"
                  }`}
                >
                  <span
                    className="material-symbols-outlined shrink-0 text-[20px]"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sección Estilos y Fundamentos */}
        <div>
          {!isCollapsed && (
            <span className="mb-2 block truncate px-2 font-heading text-[11px] font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
              Estilos y Fundamentos
            </span>
          )}
          <nav
            className="flex flex-col gap-1"
            aria-label={isCollapsed ? "Estilos y Fundamentos (iconos)" : "Estilos y Fundamentos"}
          >
            {fundamentos.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-[44px] items-center rounded-[5px] text-xs transition-colors ${
                    isCollapsed ? "justify-center p-2.5" : "gap-2.5 px-3 py-2"
                  } ${
                    isActive
                      ? "border-l-2 border-[#CC0E35] bg-[#F8F9FA] font-semibold text-[#CC0E35] dark:border-[#F43F5E] dark:bg-[#111827] dark:text-[#F43F5E]"
                      : "font-medium text-gray-600 hover:bg-[#F8F9FA] hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50"
                  }`}
                >
                  <span
                    className="material-symbols-outlined shrink-0 text-[20px]"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sección Componentes UI */}
        <div>
          {!isCollapsed && (
            <span className="mb-2 block truncate px-2 font-heading text-[11px] font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
              Playgrounds Interactivos
            </span>
          )}
          <nav
            className="flex flex-col gap-1"
            aria-label={isCollapsed ? "Componentes UI (iconos)" : "Componentes UI"}
          >
            {componentes.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-[44px] items-center rounded-[5px] text-xs transition-colors ${
                    isCollapsed ? "justify-center p-2.5" : "gap-2.5 px-3 py-2"
                  } ${
                    isActive
                      ? "border-l-2 border-[#CC0E35] bg-[#F8F9FA] font-semibold text-[#CC0E35] dark:border-[#F43F5E] dark:bg-[#111827] dark:text-[#F43F5E]"
                      : "font-medium text-gray-600 hover:bg-[#F8F9FA] hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50"
                  }`}
                >
                  <span
                    className="material-symbols-outlined shrink-0 text-[20px]"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
};
