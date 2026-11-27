"use client";

import {
  type FontScale,
  type ThemeMode,
  useThemeAccessibility,
} from "@/components/providers/ThemeAccessibilityProvider";
import {
  Accessibility,
  AlignJustify,
  Contrast,
  Focus,
  Moon,
  PauseCircle,
  RotateCcw,
  Sun,
  Type,
  X,
} from "lucide-react";
import type React from "react";
import { useEffect, useId, useRef, useState } from "react";

const THEME_OPTIONS: { value: ThemeMode; label: string; icon: React.ElementType }[] = [
  { value: "light", label: "Claro", icon: Sun },
  { value: "dark", label: "Oscuro", icon: Moon },
  { value: "high-contrast", label: "Alto Contraste", icon: Contrast },
];

const FONT_SCALES: FontScale[] = [90, 100, 115, 130];

interface AccessibilityPanelProps {
  placement?: "bottom-right" | "top-left";
}

export const AccessibilityPanel: React.FC<AccessibilityPanelProps> = ({
  placement = "bottom-right",
}) => {
  const {
    settings,
    mounted,
    setTheme,
    setFontScale,
    toggleFocusLinks,
    toggleReadingSpacing,
    toggleReduceMotion,
    resetSettings,
  } = useThemeAccessibility();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const headingId = useId();

  const activeModifications =
    (settings.theme !== "light" ? 1 : 0) +
    (settings.fontScale !== 100 ? 1 : 0) +
    (settings.focusLinks ? 1 : 0) +
    (settings.readingSpacing ? 1 : 0) +
    (settings.reduceMotion ? 1 : 0);

  // Atajo global Alt + A para abrir/cerrar el panel y Esc para cerrar devolviendo el foco
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (!next) {
            requestAnimationFrame(() => triggerRef.current?.focus());
          }
          return next;
        });
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Cierre al hacer clic fuera del panel
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  // Mover el foco al botón de cierre cuando se abre por teclado o clic
  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    }
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Opciones de accesibilidad (Alt + A)"
        className={`relative inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[5px] border px-2.5 text-sm transition-colors sm:min-h-[40px] sm:min-w-[40px] ${
          open
            ? "border-[#CC0E35] bg-[#FDF2F4] text-[#CC0E35] dark:border-[#F43F5E] dark:bg-[#1F2937] dark:text-[#F43F5E]"
            : "border-[#E5E7EB] bg-white text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-100 dark:hover:bg-gray-800"
        }`}
      >
        <Accessibility className="h-4 w-4" aria-hidden="true" />
        {mounted && activeModifications > 0 && (
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#CC0E35] px-1 font-mono text-[10px] font-bold text-white dark:bg-[#E11D48]"
          >
            {activeModifications}
          </span>
        )}
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={headingId}
          className={`z-50 rounded-[8px] border border-[#E5E7EB] bg-white p-4 text-[#1E1E1E] shadow-xl dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 ${
            placement === "top-left"
              ? "absolute bottom-full left-0 mb-2 w-[320px] max-w-[calc(100vw-2rem)] sm:w-[360px]"
              : "fixed inset-x-3 top-[4.5rem] max-h-[calc(100dvh-5.5rem)] overflow-y-auto sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:max-h-none sm:w-[360px] sm:overflow-visible"
          }`}
        >
          {/* Cabecera */}
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3 dark:border-gray-800">
            <div>
              <h2
                id={headingId}
                className="font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50"
              >
                Accesibilidad WCAG 2.2 AA
              </h2>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Atajo rápido: <kbd className="font-mono font-semibold">Alt + A</kbd>
              </p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Cerrar panel de accesibilidad"
              className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-[5px] border border-[#E5E7EB] text-gray-500 hover:bg-[#F8F9FA] hover:text-[#1E1E1E] dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {/* 1. Selector de Tema */}
            <fieldset className="space-y-2">
              <legend className="font-heading text-xs font-semibold text-[#1E1E1E] dark:text-gray-200">
                1. Tema visual
              </legend>
              <div className="grid grid-cols-3 gap-1.5">
                {THEME_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = settings.theme === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTheme(opt.value)}
                      className={`flex min-h-[40px] flex-col items-center justify-center gap-1 rounded-[5px] border px-2 py-2 text-[11px] font-semibold transition-colors ${
                        active
                          ? "border-[#CC0E35] bg-[#CC0E35] text-white dark:border-[#E11D48] dark:bg-[#E11D48]"
                          : "border-[#E5E7EB] bg-[#F8F9FA] text-[#1E1E1E] hover:border-gray-300 dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-200 dark:hover:border-gray-700"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="leading-tight text-center">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 2. Escala de Zoom / Tamaño de Fuente */}
            <fieldset className="space-y-2">
              <legend className="flex items-center gap-1.5 font-heading text-xs font-semibold text-[#1E1E1E] dark:text-gray-200">
                <Type className="h-3.5 w-3.5 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
                <span>2. Tamaño de fuente</span>
              </legend>
              <div className="grid grid-cols-4 gap-1.5">
                {FONT_SCALES.map((scale) => {
                  const active = settings.fontScale === scale;
                  return (
                    <button
                      key={scale}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFontScale(scale)}
                      className={`inline-flex min-h-[38px] items-center justify-center rounded-[5px] border font-mono text-xs font-semibold transition-colors ${
                        active
                          ? "border-[#CC0E35] bg-[#CC0E35] text-white dark:border-[#E11D48] dark:bg-[#E11D48]"
                          : "border-[#E5E7EB] bg-[#F8F9FA] text-[#1E1E1E] hover:border-gray-300 dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-200 dark:hover:border-gray-700"
                      }`}
                    >
                      {scale}%
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Controles 3, 4 y 5 */}
            <div className="space-y-2 border-t border-[#E5E7EB] pt-3 dark:border-gray-800">
              {/* 3. Resaltado de Foco y Enlaces */}
              <button
                type="button"
                role="switch"
                aria-checked={settings.focusLinks}
                onClick={toggleFocusLinks}
                className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-2 text-left transition-colors hover:border-gray-300 dark:border-gray-800 dark:bg-[#0B0F17] dark:hover:border-gray-700"
              >
                <span className="flex items-start gap-2.5">
                  <Focus
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#CC0E35] dark:text-[#F43F5E]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block font-heading text-xs font-semibold text-[#1E1E1E] dark:text-gray-100">
                      Resaltado de foco y enlaces
                    </span>
                    <span className="block text-[11px] text-gray-500 dark:text-gray-400">
                      Anillo de 3px con Tab y subrayado en enlaces
                    </span>
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                    settings.focusLinks
                      ? "bg-[#CC0E35] dark:bg-[#E11D48]"
                      : "bg-gray-300 dark:bg-gray-700"
                  }`}
                >
                  <span
                    className={`h-4 w-4 rounded-full bg-white transition-transform ${
                      settings.focusLinks ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </span>
              </button>

              {/* 4. Espaciado de Lectura */}
              <button
                type="button"
                role="switch"
                aria-checked={settings.readingSpacing}
                onClick={toggleReadingSpacing}
                className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-2 text-left transition-colors hover:border-gray-300 dark:border-gray-800 dark:bg-[#0B0F17] dark:hover:border-gray-700"
              >
                <span className="flex items-start gap-2.5">
                  <AlignJustify
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#CC0E35] dark:text-[#F43F5E]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block font-heading text-xs font-semibold text-[#1E1E1E] dark:text-gray-100">
                      Espaciado de lectura
                    </span>
                    <span className="block text-[11px] text-gray-500 dark:text-gray-400">
                      Mayor interlineado y espacio entre letras
                    </span>
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                    settings.readingSpacing
                      ? "bg-[#CC0E35] dark:bg-[#E11D48]"
                      : "bg-gray-300 dark:bg-gray-700"
                  }`}
                >
                  <span
                    className={`h-4 w-4 rounded-full bg-white transition-transform ${
                      settings.readingSpacing ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </span>
              </button>

              {/* 5. Reducir Movimiento */}
              <button
                type="button"
                role="switch"
                aria-checked={settings.reduceMotion}
                onClick={toggleReduceMotion}
                className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-2 text-left transition-colors hover:border-gray-300 dark:border-gray-800 dark:bg-[#0B0F17] dark:hover:border-gray-700"
              >
                <span className="flex items-start gap-2.5">
                  <PauseCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#CC0E35] dark:text-[#F43F5E]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block font-heading text-xs font-semibold text-[#1E1E1E] dark:text-gray-100">
                      Reducir movimiento
                    </span>
                    <span className="block text-[11px] text-gray-500 dark:text-gray-400">
                      Desactiva transiciones y animaciones CSS
                    </span>
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                    settings.reduceMotion
                      ? "bg-[#CC0E35] dark:bg-[#E11D48]"
                      : "bg-gray-300 dark:bg-gray-700"
                  }`}
                >
                  <span
                    className={`h-4 w-4 rounded-full bg-white transition-transform ${
                      settings.reduceMotion ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </span>
              </button>
            </div>

            {/* 6. Restablecer valores por defecto */}
            <div className="border-t border-[#E5E7EB] pt-3 dark:border-gray-800">
              <button
                type="button"
                onClick={resetSettings}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 font-heading text-xs font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-700 dark:bg-[#0B0F17] dark:text-gray-100 dark:hover:bg-gray-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Restablecer valores por defecto</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
