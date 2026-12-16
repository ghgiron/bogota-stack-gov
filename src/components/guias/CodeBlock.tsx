"use client";

import { Check, Copy, Terminal } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  fullHeight?: boolean;
}

export default function CodeBlock({
  code,
  language = "bash",
  title,
  fullHeight = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Error copying code:", err);
    }
  };

  return (
    <div className="flex w-full max-w-full flex-col rounded-[6px] border border-gray-800 bg-[#111827] font-mono text-xs">
      <div className="flex items-center justify-between rounded-t-[6px] border-b border-gray-800 bg-[#0B1120] px-4 py-2 text-gray-400">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
          <span className="text-[11px] font-semibold text-gray-300">
            {title || language.toUpperCase()}
          </span>
        </div>

        <span className="relative flex items-center">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[28px] items-center gap-1.5 rounded-[4px] border border-gray-700 bg-gray-800/90 px-2.5 py-1 font-sans text-[11px] font-medium text-gray-200 transition-colors hover:border-gray-600 hover:bg-gray-800 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copiar</span>
              </>
            )}
          </button>
          <span role="status" className="sr-only">
            {copied ? "Copiado al portapapeles" : ""}
          </span>
        </span>
      </div>

      <pre
        className={`overflow-x-auto scroll-smooth p-4 text-xs leading-relaxed text-gray-100 sm:text-[13px] ${
          fullHeight ? "h-auto" : "max-h-[420px] overflow-y-auto"
        }`}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
