"use client";

import {
  BB_CONSENT_ADOPTION_ROUTES,
  BB_CONSENT_AUTHORIZATION_TYPES,
  BB_CONSENT_LIFECYCLE_PHASES,
} from "@/data/bb-consent-data";
import { useState } from "react";

export function BbConsentLifecyclePhases() {
  const [activeId, setActiveId] = useState<string>(BB_CONSENT_LIFECYCLE_PHASES[0].id);
  const activePhase =
    BB_CONSENT_LIFECYCLE_PHASES.find((p) => p.id === activeId) ?? BB_CONSENT_LIFECYCLE_PHASES[0];

  return (
    <div className="space-y-5 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-5 sm:p-6 dark:border-gray-800 dark:bg-[#111827]">
      <div className="space-y-1">
        <h3 className="font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">
          Ciclo de vida del consentimiento en 4 fases
        </h3>
        <p className="text-xs leading-relaxed text-gray-600 sm:text-sm dark:text-gray-400">
          Selecciona cada fase para consultar el actor responsable, el mecanismo técnico y el
          artefacto verificable generado.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Fases del ciclo de vida de consentimiento"
        className="grid grid-cols-1 gap-2 sm:grid-cols-4"
      >
        {BB_CONSENT_LIFECYCLE_PHASES.map((phase) => {
          const selected = phase.id === activePhase.id;
          return (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(phase.id)}
              className={`min-h-[44px] rounded-[5px] border px-3.5 py-2.5 text-left font-heading text-xs font-semibold transition-colors ${
                selected
                  ? "border-[#CC0E35] bg-[#CC0E35] text-white dark:border-[#F43F5E] dark:bg-[#E11D48]"
                  : "border-[#E5E7EB] bg-white text-[#1E1E1E] hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
              }`}
            >
              {phase.name}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-label={activePhase.name}
        className="space-y-4 rounded-[6px] border border-[#E5E7EB] bg-white p-5 text-sm dark:border-gray-800 dark:bg-[#111827]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3 dark:border-gray-800">
          <span className="font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">{activePhase.name}</span>
          <span className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-0.5 font-mono text-[11px] text-gray-700 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-300">
            {activePhase.actor}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{activePhase.summary}</p>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] p-3.5 dark:border-gray-800 dark:bg-[#111827]">
            <span className="block font-heading text-[11px] font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
              Mecanismo técnico
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
              {activePhase.technicalMechanism}
            </p>
          </div>
          <div className="rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] p-3.5 dark:border-gray-800 dark:bg-[#111827]">
            <span className="block font-heading text-[11px] font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
              Artefacto verificable
            </span>
            <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#1E1E1E] dark:text-gray-50">
              {activePhase.artifact}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BbConsentAdoptionRoutes() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {BB_CONSENT_ADOPTION_ROUTES.map((route) => (
        <article
          key={route.id}
          className="flex flex-col justify-between rounded-[6px] border border-[#E5E7EB] bg-white p-5 dark:border-gray-800 dark:bg-[#111827]"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-[4px] border border-[#CC0E35]/25 bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-bold text-[#CC0E35] dark:bg-[#111827] dark:text-[#F43F5E]">
                Modalidad {route.id}
              </span>
              <span className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] text-gray-600 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400">
                {route.badge}
              </span>
            </div>
            <h3 className="font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">{route.title}</h3>
            <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400">{route.recommendedFor}</p>
            <div className="space-y-2.5 border-t border-[#E5E7EB] pt-3.5 text-xs leading-relaxed dark:border-gray-800">
              <div>
                <span className="font-heading font-semibold text-[#1E1E1E] dark:text-gray-50">Integración: </span>
                <span className="text-gray-600 dark:text-gray-400">{route.integrationMechanism}</span>
              </div>
              <div>
                <span className="font-heading font-semibold text-[#1E1E1E] dark:text-gray-50">
                  Responsabilidad de la entidad:{" "}
                </span>
                <span className="text-gray-600 dark:text-gray-400">{route.entityResponsibilities}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function BbConsentTypedAuthorizations() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
          Tipos de autorización tipada (6 tipos)
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          Cada acuerdo soporta entre 1 y 20 autorizaciones validadas por esquema. Las sugerencias
          visuales nunca cuentan como respuesta y la bandera{" "}
          <code className="rounded bg-[#F8F9FA] px-1.5 py-0.5 font-mono text-xs text-[#1E1E1E] dark:bg-[#111827] dark:text-gray-50">
            canContinue
          </code>{" "}
          habilita el avance del trámite de la ciudadanía.
        </p>
      </div>

      <div
        role="region"
        aria-label="Catálogo de 6 tipos de autorización tipada de bb-consent"
        className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]"
      >
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
              <th scope="col" className="w-32 px-4 py-3.5">
                Tipo
              </th>
              <th scope="col" className="w-44 px-4 py-3.5">
                Control
              </th>
              <th scope="col" className="px-4 py-3.5">
                Reglas de validación
              </th>
              <th scope="col" className="w-56 px-4 py-3.5">
                Ejemplo JSON
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-gray-800">
            {BB_CONSENT_AUTHORIZATION_TYPES.map((item) => (
              <tr key={item.type} className="align-top hover:bg-[#F8F9FA]/60 dark:hover:bg-gray-800">
                <th scope="row" className="px-4 py-3.5 font-mono text-xs font-bold text-[#CC0E35] dark:text-[#F43F5E]">
                  {item.type}
                </th>
                <td className="px-4 py-3.5 text-xs font-medium text-[#1E1E1E] dark:text-gray-50">{item.label}</td>
                <td className="px-4 py-3.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                  {item.constraints}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-[#1E1E1E] dark:text-gray-50">
                  {item.exampleValue}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
