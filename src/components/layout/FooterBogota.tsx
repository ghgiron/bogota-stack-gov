"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";

export const FooterBogota: React.FC = () => {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="mt-auto w-full border-t border-[#E5E7EB] bg-[#F8F9FA] text-[#1E1E1E] dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ScrollReveal>
        <div className="grid grid-cols-1 gap-8 border-b border-[#E5E7EB] pb-8 md:grid-cols-2 lg:gap-16 dark:border-gray-800">
          <div className="flex max-w-md flex-col gap-2.5">
            <span className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
              Bogotá Stack
            </span>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Biblioteca de recursos, documentación estratégica y técnica de la Alcaldía de Bogotá
              con Soluciones Compartidas para servicios digitales dirigidos a la ciudadanía.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs font-medium text-[#1E1E1E] dark:text-gray-200">
              <Link href="/empezar" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
                Empezar
              </Link>
              <Link
                href="/guias-de-vinculacion"
                className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]"
              >
                Guías de Vinculación
              </Link>
              <Link
                href="/soluciones-compartidas"
                className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]"
              >
                Soluciones Compartidas
              </Link>
              <Link href="/kit-ui" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
                Kit UI
              </Link>
              <Link href="/ia-distrital" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
                IA Distrital
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:items-start lg:pl-8">
            <span className="font-heading text-xs font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-100">
              Soporte e Integración Técnica
            </span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Acompañamiento para equipos de entidades distritales:
            </p>
            <a
              href="mailto:bogotastack@alcaldiabogota.gov.co"
              className="text-sm font-medium text-[#CC0E35] underline underline-offset-2 dark:text-[#F43F5E]"
            >
              bogotastack@alcaldiabogota.gov.co
            </a>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Alcaldía de Bogotá — Carrera 8 No. 10-65, Bogotá D.C.
            </span>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};
