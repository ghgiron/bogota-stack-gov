import type React from "react";

/**
 * SkipToContent - Enlace de salto de accesibilidad (WCAG 2.2 AA)
 * Permite a usuarios de teclado y lectores de pantalla saltar la navegación repetitiva.
 */
export const SkipToContent: React.FC = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-[5px] focus:bg-[#CC0E35] focus:px-5 focus:py-2.5 focus:font-heading focus:text-sm focus:font-bold focus:text-white focus:shadow-lg focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#1E1E1E] dark:focus:bg-[#E11D48] dark:focus:outline-white"
    >
      Saltar al contenido principal
    </a>
  );
};
