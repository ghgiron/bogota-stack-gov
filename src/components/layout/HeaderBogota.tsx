"use client";

import { Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";
import { useEffect, useId, useRef, useState } from "react";
import { AccessibilityPanel } from "./AccessibilityPanel";
import { GlobalSearchModal } from "./GlobalSearchModal";

const NAV_ITEMS = [
  { label: "Empezar", href: "/empezar", matchPrefix: "/empezar" },
  {
    label: "Guías de Vinculación",
    href: "/guias-de-vinculacion",
    matchPrefix: "/guias-de-vinculacion",
  },
  {
    label: "Soluciones Compartidas",
    href: "/soluciones-compartidas",
    matchPrefix: "/soluciones-compartidas",
  },
  { label: "Kit UI", href: "/kit-ui", matchPrefix: "/kit-ui" },
  { label: "IA Distrital", href: "/ia-distrital", matchPrefix: "/ia-distrital" },
];

export const HeaderBogota: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const mobileNavId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Cerrar el menú móvil al cambiar de ruta
  useEffect(() => {
    if (pathname) {
      setMobileMenuOpen(false);
    }
  }, [pathname]);

  // Cerrar el menú móvil automáticamente al ampliar a escritorio (xl >= 1280px)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileMenuOpen(false);
      }
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  // Atajos globales: Cmd+K / Ctrl+K para buscador y Escape para cerrar menú móvil
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileMenuOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape" && mobileMenuOpen) {
        e.preventDefault();
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="sticky top-0 z-40 w-full max-w-full bg-white dark:bg-[#0B0F17]">
      {/* Barra de Navegación Principal */}
      <header className="w-full border-b border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#0B0F17]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-4 sm:px-6 lg:px-8">
          {/* Izquierda: Logo oficial ampliado + menú horizontal visible en xl (1280px+) */}
          <div className="flex min-w-0 shrink-0 items-center gap-4 xl:gap-6">
            <Link
              href="/"
              aria-label="Alcaldía de Bogotá — Inicio de Bogotá Stack"
              className="flex shrink-0 items-center rounded-[5px] py-1"
            >
              <Image
                src="/Logo-Bogota-Color.png"
                alt="Alcaldía de Bogotá"
                width={120}
                height={48}
                className="h-8 w-auto object-contain sm:h-10 xl:h-11"
                priority
              />
            </Link>

            <nav
              aria-label="Navegación principal"
              className="hidden xl:flex xl:items-center xl:gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.matchPrefix && pathname?.startsWith(item.matchPrefix));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-[44px] items-center whitespace-nowrap border-b-2 px-3 font-heading text-sm transition-colors ${
                      isActive
                        ? "border-[#CC0E35] font-semibold text-[#CC0E35] dark:border-[#F43F5E] dark:text-[#F43F5E]"
                        : "border-transparent font-medium text-[#1E1E1E] hover:text-[#CC0E35] dark:text-gray-200 dark:hover:text-[#F43F5E]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Derecha: Buscador adaptable + Accesibilidad (incluye selector de tema) + Menú hamburguesa */}
          <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Disparador de búsqueda adaptable */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Buscar documentación, APIs o guías (Comando K)"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1.5 text-left text-xs text-gray-600 transition-colors hover:border-gray-300 hover:text-[#1E1E1E] sm:min-h-[40px] sm:w-64 sm:justify-between sm:px-3 md:w-72 xl:w-80 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400 dark:hover:border-gray-700 dark:hover:text-gray-100"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Search
                  className="h-4 w-4 shrink-0 text-gray-500 sm:h-3.5 sm:w-3.5 dark:text-gray-400"
                  aria-hidden="true"
                />
                <span className="hidden truncate sm:inline">
                  Buscar documentación, APIs o guías...
                </span>
              </span>
              <kbd className="hidden shrink-0 rounded border border-[#E5E7EB] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-gray-500 sm:inline-block dark:border-gray-700 dark:bg-[#0B0F17] dark:text-gray-400">
                ⌘K
              </kbd>
            </button>

            {/* Panel desplegable de Accesibilidad WCAG 2.2 AA (incluye Claro/Oscuro/Alto Contraste) */}
            <AccessibilityPanel />

            {/* Botón de Menú Hamburguesa inmediato por debajo de xl (1280px) */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileNavId}
              aria-label={mobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[5px] border transition-colors xl:hidden ${
                mobileMenuOpen
                  ? "border-[#CC0E35] bg-[#FDF2F4] text-[#CC0E35] dark:border-[#F43F5E] dark:bg-gray-800 dark:text-[#F43F5E]"
                  : "border-[#E5E7EB] bg-white text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Menú desplegable móvil/tablet instantáneo y fluido */}
        {mobileMenuOpen && (
          <nav
            id={mobileNavId}
            aria-label="Navegación móvil"
            className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-[#E5E7EB] bg-white px-4 py-3 shadow-lg xl:hidden dark:border-gray-800 dark:bg-[#0B0F17]"
          >
            <ul className="flex flex-col divide-y divide-[#E5E7EB] dark:divide-gray-800">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.matchPrefix && pathname?.startsWith(item.matchPrefix));

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-[44px] items-center justify-between py-2 font-heading text-sm transition-colors ${
                        isActive
                          ? "font-semibold text-[#CC0E35] dark:text-[#F43F5E]"
                          : "font-medium text-[#1E1E1E] hover:text-[#CC0E35] dark:text-gray-100 dark:hover:text-[#F43F5E]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#CC0E35] dark:bg-[#F43F5E]"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};

export const Header = HeaderBogota;
