"use client";

import { Check, Copy } from "lucide-react";
import type React from "react";
import { useState } from "react";

const CURL_SNIPPET = `curl -X POST "/api/mock/payment/initiate" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d" \\
  -d '{
    "entityId": "SDH-01",
    "conceptCode": "PREDIAL-2026",
    "citizenId": "1020884219",
    "amount": 245000,
    "description": "Liquidación Impuesto Predial Unificado"
  }'`;

const TS_SNIPPET = `interface PaymentInitiationRequest {
  entityId: string;
  conceptCode: string;
  citizenId: string;
  amount: number;
  description: string;
}

export async function initiateDistrictPayment(payload: PaymentInitiationRequest) {
  const response = await fetch("/api/mock/payment/initiate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(\`Error iniciando transacción: HTTP \${response.status}\`);
  }

  return response.json();
}`;

export const BbPaymentCodeTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"curl" | "ts">("curl");
  const [copied, setCopied] = useState(false);

  const code = activeTab === "curl" ? CURL_SNIPPET : TS_SNIPPET;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-[6px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F8F9FA] px-4 py-2 dark:border-gray-800 dark:bg-[#111827]">
        <div role="tablist" aria-label="Lenguaje de ejemplo" className="flex items-center gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "curl"}
            onClick={() => setActiveTab("curl")}
            className={`min-h-[32px] rounded-[5px] px-3 py-1 font-mono text-xs font-medium transition-colors ${
              activeTab === "curl"
                ? "bg-[#1E1E1E] text-white"
                : "text-gray-600 hover:bg-[#E5E7EB]/60 hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
            }`}
          >
            cURL
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "ts"}
            onClick={() => setActiveTab("ts")}
            className={`min-h-[32px] rounded-[5px] px-3 py-1 font-mono text-xs font-medium transition-colors ${
              activeTab === "ts"
                ? "bg-[#1E1E1E] text-white"
                : "text-gray-600 hover:bg-[#E5E7EB]/60 hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
            }`}
          >
            TypeScript
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
              <span>Copiado</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" aria-hidden="true" />
              <span>Copiar código</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto bg-[#1E1E1E] p-4 font-mono text-xs leading-relaxed text-gray-100">
        <code>{code}</code>
      </pre>
    </div>
  );
};
