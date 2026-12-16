"use client";

import { ArrowRight, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import type React from "react";
import { useEffect, useId, useMemo, useRef, useState } from "react";

interface SearchItem {
  id: string;
  title: string;
  section: string;
  description: string;
  href: string;
}

const SEARCH_INDEX: SearchItem[] = [
  {
    id: "empezar",
    title: "Empezar",
    section: "Inicio",
    description: "Ruta de adopción por perfil y principios técnicos del ecosistema distrital.",
    href: "/empezar",
  },
  {
    id: "guias-hub",
    title: "1.0 Guías de Vinculación al Portal Transaccional",
    section: "Guías",
    description: "Índice oficial de guías técnicas y lineamientos vigentes.",
    href: "/guias-de-vinculacion",
  },
  {
    id: "guia-1-1",
    title: "1.1 Integración Distrital al Portal Transaccional",
    section: "Guías",
    description: "Niveles de madurez distrital y momentos de experiencia.",
    href: "/guias-de-vinculacion/integracion-distrital",
  },
  {
    id: "guia-1-2",
    title: "1.2 Diseño y Usabilidad",
    section: "Guías",
    description: "Cinco momentos de experiencia, formularios de una sola vez y navegación paso a paso.",
    href: "/guias-de-vinculacion/diseno-y-usabilidad",
  },
  {
    id: "guia-1-3",
    title: "1.3 Contenido y Lenguaje Claro",
    section: "Guías",
    description: "Pautas editoriales centradas en la ciudadanía y lista de verificación.",
    href: "/guias-de-vinculacion/lenguaje-claro",
  },
  {
    id: "guia-1-5",
    title: "1.5 Vinculación de Autenticación y Credenciales Verificables",
    section: "Guías",
    description: "Inicio de sesión federado OIDC, billetera digital y protección de datos.",
    href: "/guias-de-vinculacion/autenticacion",
  },
  {
    id: "soluciones-hub",
    title: "Catálogo de Soluciones Compartidas",
    section: "Soluciones",
    description: "SDK de Interoperabilidad, Building Blocks y Autenticación.",
    href: "/soluciones-compartidas",
  },
  {
    id: "autenticacion-cv",
    title: "Autenticación con Credenciales Verificables",
    section: "Soluciones",
    description: "Guía de uso para entidades: Keycloak OIDC, PKCE S256, dcql_query y OID4VP.",
    href: "/soluciones-compartidas/autenticacion-cv",
  },
  {
    id: "sdk-interop",
    title: "SDK de Interoperabilidad",
    section: "Soluciones",
    description: "Cliente @bogota/interop-sdk y contratos OpenAPI 3.1 para intercambio seguro.",
    href: "/soluciones-compartidas/sdk-interop",
  },
  {
    id: "bb-payment",
    title: "Pagos Distritales (bb-payment)",
    section: "Soluciones",
    description: "Especificación REST, tabla de errores HTTP y ejemplos cURL / TypeScript.",
    href: "/soluciones-compartidas/bb-payment",
  },
  {
    id: "bb-messaging",
    title: "Notificaciones Multicanal (bb-messaging)",
    section: "Soluciones",
    description: "Envío transaccional de SMS, mensajería instantánea y correo certificado.",
    href: "/soluciones-compartidas/bb-messaging",
  },
  {
    id: "bb-consent",
    title: "Consentimiento y Protección de Datos (bb-consent)",
    section: "Soluciones",
    description: "Trazabilidad de autorizaciones de datos personales bajo la Ley 1581 de 2012.",
    href: "/soluciones-compartidas/bb-consent",
  },
  {
    id: "kit-ui",
    title: "Kit UI Bogotá",
    section: "Sistema de Diseño",
    description: "Paleta cromática, tipografía Montserrat / Work Sans y componentes accesibles.",
    href: "/kit-ui",
  },
  {
    id: "ia-distrital",
    title: "IA Distrital y Arquitectura RAG",
    section: "IA Distrital",
    description: "Fuentes oficiales, gobernanza de datos y ruta de adopción en cuatro pasos.",
    href: "/ia-distrital",
  },
];

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_INDEX.slice(0, 7);
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q),
    );
  }, [query]);

  // Sincronizar apertura/cierre con la API nativa showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      setSelectedIndex(0);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Escuchar evento nativo close (Esc, back gesture o formulario method="dialog")
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setQuery("");
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback de cierre al hacer clic fuera cuando el navegador no soporta closedBy nativo
    let cleanupLightDismiss: (() => void) | undefined;
    if (typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupLightDismiss = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupLightDismiss?.();
    };
  }, [onClose]);

  const navigateTo = (href: string) => {
    dialogRef.current?.close();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = results[selectedIndex] || results[0];
      if (target) navigateTo(target.href);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      className="m-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl rounded-[8px] border border-[#E5E7EB] bg-white p-0 text-[#1E1E1E] shadow-xl open:flex open:flex-col dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
    >
      <h1 id={titleId} className="sr-only">
        Buscar en Bogotá Stack
      </h1>

      <div className="flex items-center gap-3 border-b border-[#E5E7EB] px-4 py-3 dark:border-gray-800">
        <Search className="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400" aria-hidden="true" />
        <label htmlFor="global-search-input" className="sr-only">
          Buscar guías, soluciones compartidas o componentes
        </label>
        <input
          ref={inputRef}
          id="global-search-input"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIndex(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Buscar documentación, APIs o guías..."
          className="w-full bg-transparent text-sm text-[#1E1E1E] placeholder:text-gray-400 focus:outline-none dark:text-gray-50 dark:placeholder:text-gray-500"
        />
        <form method="dialog">
          <button
            type="submit"
            value="cancel"
            aria-label="Cerrar búsqueda"
            className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-[5px] border border-[#E5E7EB] px-2 text-xs text-gray-500 hover:bg-[#F8F9FA] hover:text-[#1E1E1E] dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>

      <div className="max-h-[360px] overflow-y-auto p-2">
        {results.length > 0 ? (
          <ul className="divide-y divide-[#E5E7EB]/60 dark:divide-gray-800">
            {results.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(item.href)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-[5px] px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? "bg-[#F8F9FA] dark:bg-gray-800"
                        : "bg-white hover:bg-[#F8F9FA] dark:bg-[#111827] dark:hover:bg-gray-800"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
                          {item.section}
                        </span>
                      </div>
                      <p
                        className={`truncate font-heading text-sm font-semibold ${
                          isSelected
                            ? "text-[#CC0E35] dark:text-[#F43F5E]"
                            : "text-[#1E1E1E] dark:text-gray-50"
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-gray-600 dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${
                        isSelected
                          ? "text-[#CC0E35] dark:text-[#F43F5E]"
                          : "text-gray-400 dark:text-gray-500"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="px-4 py-8 text-center">
            <p className="text-sm font-medium text-[#1E1E1E] dark:text-gray-100">
              Sin resultados para &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Intenta buscar por &ldquo;autenticación&rdquo;, &ldquo;pagos&rdquo;, &ldquo;lenguaje
              claro&rdquo; o &ldquo;Kit UI&rdquo;.
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#E5E7EB] bg-[#F8F9FA] px-4 py-2 text-[11px] text-gray-500 dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-400">
        <span>Navega con ↑ ↓ y presiona Enter para abrir</span>
        <span>Esc para cerrar</span>
      </div>
    </dialog>
  );
};
