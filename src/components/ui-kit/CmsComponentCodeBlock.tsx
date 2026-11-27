"use client";

import { Check, Copy } from "lucide-react";
import type React from "react";
import { useEffect, useId, useRef, useState } from "react";

interface CmsComponentCodeBlockProps {
  componentName: string;
  codigoTsx: string;
  codigoCssOpcional?: string;
}

let lastComponentCopyAnnouncement = "";

function legacyCopyFallback(text: string): boolean {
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

export const CmsComponentCodeBlock: React.FC<CmsComponentCodeBlockProps> = ({
  componentName,
  codigoTsx,
  codigoCssOpcional,
}) => {
  const baseId = useId();
  const hasCss = Boolean(codigoCssOpcional?.trim());
  const [activeTab, setActiveTab] = useState<"tsx" | "css">("tsx");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [liveMessage, setLiveMessage] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentCode =
    activeTab === "css" && hasCss ? (codigoCssOpcional || "").trim() : (codigoTsx || "").trim();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (!currentCode) return;
    if (timerRef.current) clearTimeout(timerRef.current);

    let ok = false;
    try {
      await navigator.clipboard.writeText(currentCode);
      ok = true;
    } catch {
      ok = legacyCopyFallback(currentCode);
    }

    setCopyState(ok ? "copied" : "failed");
    let msg = ok ? `Código de ${componentName} copiado` : "No se pudo copiar el código";
    if (msg === lastComponentCopyAnnouncement) {
      msg += "\u00A0";
    }
    lastComponentCopyAnnouncement = msg;
    setLiveMessage(msg);

    timerRef.current = setTimeout(() => {
      setCopyState("idle");
      setLiveMessage("");
    }, 2000);
  };

  return (
    <div className="overflow-hidden rounded-[6px] border border-gray-800 bg-[#111827] text-gray-100">
      <div className="flex items-center justify-between gap-2 border-b border-gray-800 bg-[#0B1120] px-4 py-2">
        {hasCss ? (
          <div role="tablist" aria-label={`Código fuente de ${componentName}`} className="flex gap-1">
            <button
              id={`${baseId}-tab-tsx`}
              type="button"
              role="tab"
              aria-selected={activeTab === "tsx"}
              onClick={() => setActiveTab("tsx")}
              className={`bogota-tab min-h-[34px] px-2.5 py-1 font-mono text-xs transition-colors ${
                activeTab === "tsx" ? "text-white" : "text-gray-400 hover:text-gray-200"
              }`}
            >
              {componentName}.tsx
            </button>
            <button
              id={`${baseId}-tab-css`}
              type="button"
              role="tab"
              aria-selected={activeTab === "css"}
              onClick={() => setActiveTab("css")}
              className={`bogota-tab min-h-[34px] px-2.5 py-1 font-mono text-xs transition-colors ${
                activeTab === "css" ? "text-white" : "text-gray-400 hover:text-gray-200"
              }`}
            >
              estilos.css
            </button>
          </div>
        ) : (
          <span className="font-mono text-xs font-medium text-gray-300">{componentName}.tsx</span>
        )}

        <span className="relative flex items-center">
          <button
            type="button"
            onClick={handleCopy}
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
                <span>{copyState === "failed" ? "Reintentar" : "Copiar TSX"}</span>
              </>
            )}
          </button>
          <span role="status" className="sr-only">
            {liveMessage}
          </span>
        </span>
      </div>

      <pre className="max-h-[400px] overflow-auto p-4 font-mono text-xs leading-relaxed text-gray-100">
        <code>{currentCode}</code>
      </pre>
    </div>
  );
};
