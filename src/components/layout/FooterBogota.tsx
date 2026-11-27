"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";

export const FooterBogota: React.FC = () => {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="mt-auto w-full border-t border-[#E5E7EB] bg-[#F8F9FA] text-[#1E1E1E]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#E5E7EB] pb-8 md:grid-cols-2 lg:gap-16">
          <div className="flex max-w-md flex-col gap-2.5">
            <span className="font-heading text-lg font-bold text-[#1E1E1E]">Bogotá Stack</span>
            <p className="text-sm leading-relaxed text-gray-600">
              Estándar técnico de diseño, interoperabilidad y capacidades compartidas de la Alcaldía
              de Bogotá para servicios digitales dirigidos a la ciudadanía.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs font-medium text-[#1E1E1E]">
              <Link href="/empezar" className="hover:text-[#CC0E35]">
                Empezar integración
              </Link>
              <Link href="/guias-de-vinculacion" className="hover:text-[#CC0E35]">
                Guías de Vinculación
              </Link>
              <Link href="/soluciones-compartidas" className="hover:text-[#CC0E35]">
                Soluciones Compartidas
              </Link>
              <Link href="/kit-ui" className="hover:text-[#CC0E35]">
                Kit UI
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:items-start lg:pl-8">
            <span className="font-heading text-xs font-bold tracking-wider text-[#1E1E1E] uppercase">
              Soporte e Integración Técnica
            </span>
            <p className="text-sm text-gray-600">
              Canal único de acompañamiento para equipos de entidades distritales:
            </p>
            <a
              href="mailto:bogotastack@alcaldiabogota.co"
              className="text-sm font-medium text-[#CC0E35] underline underline-offset-2"
            >
              bogotastack@alcaldiabogota.co
            </a>
            <span className="text-xs text-gray-500">
              Alcaldía de Bogotá — Carrera 8 No. 10-65, Bogotá D.C.
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center">
          <p>© 2026 Alcaldía de Bogotá.</p>
          <div className="flex items-center gap-6">
            <Link href="/guias-de-vinculacion" className="hover:text-[#1E1E1E]">
              Marco Normativo
            </Link>
            <Link href="/guias-de-vinculacion/autenticacion" className="hover:text-[#1E1E1E]">
              Protección de Datos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
