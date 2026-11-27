"use client";

import type { EspecificacionAPI } from "@/types/cms";
import { Check, Copy } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { useEffect, useId, useRef, useState } from "react";

type CodeTabId = "curl" | "request" | "response";

interface CromaApiCodePanelProps {
  api: EspecificacionAPI;
  showDetailLink?: boolean;
}

const TAB_ITEMS: { id: CodeTabId; label: string }[] = [
  { id: "curl", label: "cURL" },
  { id: "request", label: "Request JSON" },
  { id: "response", label: "Response JSON" },
];

let lastLiveAnnouncement = "";

function formatJsonClean(raw: string, fallbackComment?: string): string {
  const trimmed = (raw || "").trim();
  if (!trimmed || trimmed === "{}") {
    return fallbackComment || "{\n  // Sin cuerpo JSON requerido para este endpoint\n}";
  }
  try {
    return JSON.stringify(JSON.parse(trimmed), null, 2);
  } catch {
    return trimmed;
  }
}

function legacyClipboardFallback(text: string): boolean {
  if (typeof document === "undefined") return false;
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = Object.assign(document.createElement("textarea"), { value: text });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export const CromaApiCodePanel: React.FC<CromaApiCodePanelProps> = ({
  api,
  showDetailLink = false,
}) => {
  const baseId = useId();
  const [activeTab, setActiveTab] = useState<CodeTabId>("curl");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [liveMessage, setLiveMessage] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tabRefs = useRef<Record<CodeTabId, HTMLButtonElement | null>>({
    curl: null,
    request: null,
    response: null,
  });
  const panelRefs = useRef<Record<CodeTabId, HTMLDivElement | null>>({
    curl: null,
    request: null,
    response: null,
  });

  const cleanEndpoint = api.endpoint.startsWith("/") ? api.endpoint : `/${api.endpoint}`;
  const fullUrl = `https://api.alcaldiabogota.gov.co${cleanEndpoint}`;

  const snippets: Record<CodeTabId, string> = {
    curl:
      api.ejemploCurl?.trim() ||
      `curl -X ${api.metodo} "${fullUrl}" \\\n  -H "Authorization: Bearer <TOKEN_MTLS_ALCALDIA>" \\\n  -H "Accept: application/json"`,
    request: formatJsonClean(
      api.requestEjemploJson,
      api.metodo === "GET" || api.metodo === "DELETE"
        ? `{\n  "_nota": "Operación ${api.metodo}: parámetros enviados en ruta o cabeceras"\n}`
        : "{}",
    ),
    response: formatJsonClean(api.responseEjemploJson, '{\n  "estado": "OK"\n}'),
  };

  // Resetear pestaña activa cuando cambia el endpoint seleccionado
  useEffect(() => {
    setActiveTab("curl");
    setCopyState("idle");
    setLiveMessage("");
  }, [api.id]);

  // Sincronizar hidden="until-found" y evento beforematch para búsqueda nativa en página
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    for (const item of TAB_ITEMS) {
      const panel = panelRefs.current[item.id];
      if (!panel) continue;
      if (item.id === activeTab) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }
      const onBeforeMatch = () => setActiveTab(item.id);
      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", onBeforeMatch));
    }
    return () => {
      for (const fn of cleanups) fn();
    };
  }, [activeTab]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const textToCopy = snippets[activeTab];
    if (!textToCopy) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    let ok = false;
    try {
      await navigator.clipboard.writeText(textToCopy);
      ok = true;
    } catch {
      ok = legacyClipboardFallback(textToCopy);
    }

    setCopyState(ok ? "copied" : "failed");
    let announcement = ok ? "Copiado al portapapeles" : "No se pudo copiar";
    if (announcement === lastLiveAnnouncement) {
      announcement += "\u00A0";
    }
    lastLiveAnnouncement = announcement;
    setLiveMessage(announcement);

    timerRef.current = setTimeout(() => {
      setCopyState("idle");
      setLiveMessage("");
    }, 2000);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = TAB_ITEMS.findIndex((t) => t.id === activeTab);
    if (idx === -1) return;

    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") {
      nextIdx = (idx + 1) % TAB_ITEMS.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + TAB_ITEMS.length) % TAB_ITEMS.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = TAB_ITEMS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const nextTab = TAB_ITEMS[nextIdx].id;
      setActiveTab(nextTab);
      tabRefs.current[nextTab]?.focus();
    }
  };

  return (
    <aside
      aria-label={`Panel de código interactivo para ${api.nombreServicio}`}
      className="w-full shrink-0 lg:sticky lg:top-24 lg:w-[360px] lg:self-start xl:w-[410px]"
    >
      <div className="overflow-hidden rounded-[8px] border border-gray-800 bg-[#111827] text-gray-100">
        {/* Barra superior de endpoint unificado */}
        <div className="flex items-center justify-between gap-2 border-b border-gray-800 bg-[#0B1120] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[11px]">
            <span className="shrink-0 rounded-[4px] border border-gray-700 bg-gray-800 px-1.5 py-0.5 font-bold text-gray-100 uppercase">
              {api.metodo}
            </span>
            <span className="truncate text-gray-300" title={fullUrl}>
              api.alcaldiabogota.gov.co{cleanEndpoint}
            </span>
          </div>
        </div>

        {/* Barra de pestañas accesible + botón Copiar */}
        <div className="flex items-center justify-between gap-2 border-b border-gray-800 bg-[#111827] px-3">
          <div
            role="tablist"
            aria-label="Formato de código de referencia"
            onKeyDown={handleTabKeyDown}
            className="no-scrollbar flex items-center gap-1 overflow-x-auto"
          >
            {TAB_ITEMS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  id={`${baseId}-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  className={`bogota-tab min-h-[40px] flex-none px-2.5 py-2 font-mono text-xs whitespace-nowrap transition-colors ${
                    isSelected ? "text-white" : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="relative flex shrink-0 items-center">
            <button
              type="button"
              onClick={handleCopy}
              data-copied={copyState === "copied" ? "" : undefined}
              data-failed={copyState === "failed" ? "" : undefined}
              className="inline-flex min-h-[30px] min-w-[30px] items-center gap-1.5 rounded-[5px] border border-gray-700 bg-gray-800/90 px-2.5 py-1 font-sans text-xs font-medium text-gray-200 transition-colors hover:border-gray-600 hover:bg-gray-800 hover:text-white"
            >
              {copyState === "copied" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                  <span>{copyState === "failed" ? "Reintentar" : "Copiar"}</span>
                </>
              )}
            </button>
            <span role="status" className="sr-only">
              {liveMessage}
            </span>
          </span>
        </div>

        {/* Paneles de código (sin estilos en el contenedor role="tabpanel" para compatibilidad con hidden="until-found") */}
        <div>
          {TAB_ITEMS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <div
                key={tab.id}
                ref={(el) => {
                  panelRefs.current[tab.id] = el;
                }}
                id={`${baseId}-panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${tab.id}`}
                tabIndex={isSelected ? 0 : undefined}
                hidden={!isSelected}
              >
                <pre className="max-h-[440px] overflow-auto p-4 font-mono text-xs leading-relaxed text-gray-100">
                  <code>{snippets[tab.id]}</code>
                </pre>
              </div>
            );
          })}
        </div>

        {/* Pie discreto con host institucional o enlace a ficha completa */}
        <div className="flex items-center justify-between gap-2 border-t border-gray-800 bg-[#0B1120] px-4 py-2.5 text-[11px] text-gray-400">
          <span className="font-mono">TLS 1.3 · mTLS · Alcaldía de Bogotá</span>
          {showDetailLink && (
            <Link
              href={`/soluciones-compartidas/${api.slug}`}
              className="font-heading font-semibold text-white underline decoration-[#CC0E35] underline-offset-4 hover:text-gray-200"
            >
              Abrir ficha →
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
};
