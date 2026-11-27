"use client";

import { Contrast, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";
import { useEffect, useState } from "react";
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
  const [highContrast, setHighContrast] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname) {
      setMobileMenuOpen(false);
    }
  }, [pathname]);

  // Atajo global Cmd+K / Ctrl+K para abrir el buscador
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const handleToggleContrast = () => {
    const next = !highContrast;
    setHighContrast(next);
    document.documentElement.classList.toggle("high-contrast", next);
  };

  return (
    <div className="sticky top-0 z-40 w-full bg-white">
      {/* 1. Barra Institucional Superior Sobria */}
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA] text-[#1E1E1E]">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <span className="font-heading text-[11px] font-semibold tracking-wide uppercase">
            ALCALDÍA DE BOGOTÁ
          </span>

          <button
            type="button"
            onClick={handleToggleContrast}
            aria-pressed={highContrast}
            className={`inline-flex min-h-[26px] items-center gap-1.5 rounded-[5px] px-2.5 py-0.5 font-heading text-[11px] font-medium transition-colors ${
              highContrast
                ? "bg-[#1E1E1E] text-white"
                : "text-[#1E1E1E] hover:bg-[#E5E7EB]/60"
            }`}
          >
            <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Alto Contraste</span>
          </button>
        </div>
      </div>

      {/* 2. Barra de Navegación Principal */}
      <header className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 rounded-[5px] py-1"
          >
            <Image
              src="/Logo-Bogota-Color.png"
              alt="Alcaldía de Bogotá"
              width={72}
              height={36}
              className="h-9 w-auto object-contain"
              priority
            />
            <span className="font-heading text-lg font-bold tracking-tight text-[#1E1E1E]">
              Bogotá Stack
            </span>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex lg:items-center lg:gap-1"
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
                  className={`inline-flex min-h-[44px] items-center border-b-2 px-3 font-heading text-sm transition-colors ${
                    isActive
                      ? "border-[#CC0E35] font-semibold text-[#CC0E35]"
                      : "border-transparent font-medium text-[#1E1E1E] hover:text-[#CC0E35]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* Disparador compacto de búsqueda global */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Abrir búsqueda global (Comando K)"
              className="inline-flex min-h-[38px] items-center gap-3 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1.5 text-xs text-gray-600 transition-colors hover:border-gray-300 hover:text-[#1E1E1E]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Search className="h-3.5 w-3.5 text-gray-500" aria-hidden="true" />
                <span>Buscar...</span>
              </span>
              <kbd className="hidden rounded border border-[#E5E7EB] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-gray-500 sm:inline-block">
                ⌘K
              </kbd>
            </button>

            {/* Menú móvil */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[5px] border border-[#E5E7EB] bg-white text-[#1E1E1E] hover:bg-[#F8F9FA] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Navegación móvil"
            className="border-t border-[#E5E7EB] bg-white px-4 py-3 lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#E5E7EB]">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.matchPrefix && pathname?.startsWith(item.matchPrefix));

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-[44px] items-center font-heading text-sm ${
                        isActive ? "font-semibold text-[#CC0E35]" : "font-medium text-[#1E1E1E]"
                      }`}
                    >
                      {item.label}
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
