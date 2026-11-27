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
    <div className="space-y-5 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-5 sm:p-6">
      <div className="space-y-1">
        <h3 className="font-heading text-base font-bold text-[#1E1E1E]">
          Ciclo de vida del consentimiento en 4 fases
        </h3>
        <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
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
                  ? "border-[#CC0E35] bg-[#CC0E35] text-white"
                  : "border-[#E5E7EB] bg-white text-[#1E1E1E] hover:border-[#CC0E35] hover:text-[#CC0E35]"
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
        className="space-y-4 rounded-[6px] border border-[#E5E7EB] bg-white p-5 text-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
          <span className="font-heading text-sm font-bold text-[#1E1E1E]">{activePhase.name}</span>
          <span className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-0.5 font-mono text-[11px] text-gray-700">
            {activePhase.actor}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-gray-600">{activePhase.summary}</p>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] p-3.5">
            <span className="block font-heading text-[11px] font-bold tracking-wider text-[#1E1E1E] uppercase">
              Mecanismo técnico
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
              {activePhase.technicalMechanism}
            </p>
          </div>
          <div className="rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] p-3.5">
            <span className="block font-heading text-[11px] font-bold tracking-wider text-[#1E1E1E] uppercase">
              Artefacto verificable
            </span>
            <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#1E1E1E]">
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
          className="flex flex-col justify-between rounded-[6px] border border-[#E5E7EB] bg-white p-5"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-[4px] border border-[#CC0E35]/25 bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-bold text-[#CC0E35]">
                Modalidad {route.id}
              </span>
              <span className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] text-gray-600">
                {route.badge}
              </span>
            </div>
            <h3 className="font-heading text-base font-bold text-[#1E1E1E]">{route.title}</h3>
            <p className="text-xs leading-relaxed text-gray-600">{route.recommendedFor}</p>
            <div className="space-y-2.5 border-t border-[#E5E7EB] pt-3.5 text-xs leading-relaxed">
              <div>
                <span className="font-heading font-semibold text-[#1E1E1E]">Integración: </span>
                <span className="text-gray-600">{route.integrationMechanism}</span>
              </div>
              <div>
                <span className="font-heading font-semibold text-[#1E1E1E]">
                  Responsabilidad de la entidad:{" "}
                </span>
                <span className="text-gray-600">{route.entityResponsibilities}</span>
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
        <h3 className="font-heading text-lg font-bold text-[#1E1E1E]">
          Tipos de autorización tipada (6 tipos)
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
          Cada acuerdo soporta entre 1 y 20 autorizaciones validadas por esquema. Las sugerencias
          visuales nunca cuentan como respuesta y la bandera{" "}
          <code className="rounded bg-[#F8F9FA] px-1.5 py-0.5 font-mono text-xs text-[#1E1E1E]">
            canContinue
          </code>{" "}
          habilita el avance del trámite de la ciudadanía.
        </p>
      </div>

      <div
        role="region"
        aria-label="Catálogo de 6 tipos de autorización tipada de bb-consent"
        className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white"
      >
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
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
          <tbody className="divide-y divide-[#E5E7EB]">
            {BB_CONSENT_AUTHORIZATION_TYPES.map((item) => (
              <tr key={item.type} className="align-top hover:bg-[#F8F9FA]/60">
                <th scope="row" className="px-4 py-3.5 font-mono text-xs font-bold text-[#CC0E35]">
                  {item.type}
                </th>
                <td className="px-4 py-3.5 text-xs font-medium text-[#1E1E1E]">{item.label}</td>
                <td className="px-4 py-3.5 text-xs leading-relaxed text-gray-600">
                  {item.constraints}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-[#1E1E1E]">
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
