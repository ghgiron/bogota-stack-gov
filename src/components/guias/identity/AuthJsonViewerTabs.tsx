"use client";

import { Check, Copy } from "lucide-react";
import type React from "react";
import { useEffect, useId, useRef, useState } from "react";

interface JsonPayloadTab {
  id: string;
  label: string;
  endpoint: string;
  summary: string;
  json: string;
}

const PAYLOAD_TABS: JsonPayloadTab[] = [
  {
    id: "credential-offer",
    label: "Credential Offer",
    endpoint: "POST /v1/issuance/authorizations",
    summary:
      "Respuesta del servicio de identidad para ofrecer una credencial firmada (OID4VCI) hacia la Billetera Digital de la ciudadanía.",
    json: `{
  "authorizationId": "auth_98f4e2a17c0b4d12",
  "credential_issuer": "https://identidad.bogota.co/issuer",
  "credential_configuration_ids": ["BogotaIdentityCredential_v1"],
  "grants": {
    "urn:ietf:params:oauth:grant-type:pre-authorized_code": {
      "pre-authorized_code": "oaKazve8PvPWPkSegment_9481",
      "tx_code": {
        "input_mode": "numeric",
        "length": 6
      }
    }
  },
  "credentialOfferUri": "openid-credential-offer://?credential_offer_uri=https%3A%2F%2Fidentidad.bogota.co%2Foffers%2Fauth_98f4e2",
  "expiresAt": "2026-11-26T15:15:00Z"
}`,
  },
  {
    id: "presentation-request",
    label: "Presentation Request",
    endpoint: "POST /v1/verification/sessions",
    summary:
      "Solicitud de verificación (OID4VP) con divulgación selectiva de atributos sin exponer datos innecesarios.",
    json: `{
  "sessionId": "ver_74d20c91a8f34e01",
  "response_type": "vp_token",
  "client_id": "https://tramites.bogota.co/movilidad",
  "response_mode": "direct_post",
  "response_uri": "https://tramites.bogota.co/api/verificacion/callback",
  "nonce": "n-0S6_WzA2Mj",
  "presentation_definition": {
    "id": "validacion_residencia_bogota",
    "input_descriptors": [
      {
        "id": "credencial_identidad_distrital",
        "format": { "vc+sd-jwt": {} },
        "constraints": {
          "limit_disclosure": "required",
          "fields": [
            { "path": ["$.is_over_18"] },
            { "path": ["$.localidad"] }
          ]
        }
      }
    ]
  }
}`,
  },
  {
    id: "verification-callback",
    label: "Verification Callback",
    endpoint: "POST /api/verificacion/callback",
    summary:
      "Notificación firmada que recibe el backend de la entidad una vez la ciudadanía aprueba la presentación.",
    json: `{
  "sessionId": "ver_74d20c91a8f34e01",
  "status": "VERIFIED",
  "verifiedAt": "2026-11-26T15:04:12Z",
  "identityHash": "sha256:7f4c9a12b83e01f9a2d7c41098e5b2f0",
  "disclosedClaims": {
    "is_over_18": true,
    "localidad": "Chapinero"
  },
  "revocationCheck": {
    "status": "ACTIVE",
    "checkedAt": "2026-11-26T15:04:11Z"
  },
  "signature": {
    "alg": "ES256",
    "kid": "alcaldia-bogota-verifier-2026"
  }
}`,
  },
];

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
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

export function AuthJsonViewerTabs() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastAnnouncementRef = useRef<string>("");

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      const onBeforeMatch = () => setSelectedIndex(idx);
      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", onBeforeMatch));
    });
    return () => {
      cleanups.forEach((fn) => fn());
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const selectTab = (index: number, moveFocus = false) => {
    setSelectedIndex(index);
    const target = tabRefs.current[index];
    if (target) {
      if (moveFocus) target.focus();
      target.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = PAYLOAD_TABS.length;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab((index + 1) % total, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab((index - 1 + total) % total, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(total - 1, true);
    }
  };

  const handleCopy = async (tab: JsonPayloadTab) => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    let ok = true;
    try {
      await navigator.clipboard.writeText(tab.json);
    } catch {
      ok = legacyCopy(tab.json);
    }

    let message = ok ? "Copiado" : "Error al copiar";
    if (message === lastAnnouncementRef.current) {
      message += "\u00A0";
    }
    lastAnnouncementRef.current = message;

    setCopyState(ok ? "copied" : "failed");
    setStatusMessage(message);

    copyTimerRef.current = setTimeout(() => {
      setCopyState("idle");
      setStatusMessage("");
    }, 2000);
  };

  const activeTab = PAYLOAD_TABS[selectedIndex];

  return (
    <div className="rounded-[8px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]">
      {/* Barra de pestañas y botón de copiar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#F8F9FA] px-2 pr-3 dark:border-gray-800 dark:bg-[#111827]">
        <div
          role="tablist"
          aria-label="Contratos JSON de integración de identidad"
          {...({ focusgroup: "tablist nomemory" } as React.HTMLAttributes<HTMLDivElement>)}
          className="no-scrollbar flex overflow-x-auto"
        >
          {PAYLOAD_TABS.map((tab, idx) => {
            const isSelected = idx === selectedIndex;
            const tabId = `${baseId}-tab-${tab.id}`;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                {...(isSelected
                  ? ({ focusgroupstart: "" } as React.ButtonHTMLAttributes<HTMLButtonElement>)
                  : {})}
                onClick={() => selectTab(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`bogota-tab min-h-[44px] flex-none whitespace-nowrap px-3.5 py-3 font-heading text-xs sm:text-sm transition-colors ${
                  isSelected ? "text-[#CC0E35] dark:text-[#F43F5E]" : "text-gray-600 hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="relative inline-flex items-center gap-2 py-1.5">
          <span
            role="status"
            data-visible={copyState !== "idle" ? "true" : "false"}
            className="copy-status-tip text-xs font-medium text-[#1E1E1E] dark:text-gray-50"
          >
            {statusMessage}
          </span>
          <button
            type="button"
            onClick={() => handleCopy(activeTab)}
            aria-label={`Copiar JSON de ${activeTab.label}`}
            className="inline-flex min-h-[36px] min-w-[36px] items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-1.5 font-heading text-xs font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
          >
            {copyState === "copied" ? (
              <Check className="h-3.5 w-3.5 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-gray-600 dark:text-gray-400" aria-hidden="true" />
            )}
            <span>Copiar JSON</span>
          </button>
        </span>
      </div>

      {/* Paneles JSON con altura máxima controlada */}
      <div>
        {PAYLOAD_TABS.map((tab, idx) => {
          const isSelected = idx === selectedIndex;
          const tabId = `${baseId}-tab-${tab.id}`;
          return (
            <div
              key={tab.id}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              role="tabpanel"
              aria-labelledby={tabId}
              tabIndex={isSelected ? 0 : undefined}
              hidden={!isSelected ? ("until-found" as unknown as boolean) : undefined}
            >
              <div className="p-4 sm:p-5">
                <div className="mb-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400">{tab.summary}</p>
                  <code className="shrink-0 rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                    {tab.endpoint}
                  </code>
                </div>

                <div className="max-h-72 overflow-y-auto rounded-[6px] border border-[#1E1E1E] bg-[#1E1E1E] p-4">
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-gray-100">
                    <code>{tab.json}</code>
                  </pre>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AuthJsonViewerTabs;
