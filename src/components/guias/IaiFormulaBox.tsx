import Link from "next/link";

const IAI_CRITERIA = [
  {
    code: "ID",
    weight: "25%",
    name: "Identidad Digital",
    description:
      "Vinculación al inicio de sesión único federado (OIDC + PKCE) y soporte de credenciales verificables para la ciudadanía.",
  },
  {
    code: "IO",
    weight: "20%",
    name: "Interoperabilidad",
    description:
      "Consumo e intercambio seguro de datos entre entidades de la Alcaldía de Bogotá aplicando el principio de una sola vez.",
  },
  {
    code: "UX",
    weight: "20%",
    name: "Diseño y Accesibilidad",
    description:
      "Cumplimiento de WCAG 2.2 AA, Lenguaje Claro y adopción de componentes estandarizados del Kit UI.",
  },
  {
    code: "PA",
    weight: "20%",
    name: "Pagos Distritales",
    description:
      "Integración de recaudos en línea mediante la pasarela compartida B-Pay cuando el servicio involucra tarifa.",
  },
  {
    code: "DC",
    weight: "15%",
    name: "Datos y Carpeta de la Ciudadanía",
    description:
      "Entrega de certificados firmados, trazabilidad del radicado y disponibilidad automática para la ciudadanía.",
  },
];

const IAI_RANGES = [
  {
    range: "0 – 29 pts",
    label: "Básica",
    detail: "Servicio informativo con ficha clara y redirección asistida.",
    governance: "Acompañamiento inicial de la Alcaldía de Bogotá.",
  },
  {
    range: "30 – 59 pts",
    label: "Estándar",
    detail: "Trámite digital con APIs REST, inicio de sesión único y validaciones básicas.",
    governance: "Revisión técnica de arquitectura distrital.",
  },
  {
    range: "60 – 79 pts",
    label: "Avanzada",
    detail: "Integración con pagos B-Pay, notificaciones multicanal, firma digital y mTLS.",
    governance: "Mesa de homologación prioritaria.",
  },
  {
    range: "80 – 100 pts",
    label: "Estratégica",
    detail: "Servicio proactivo con eventos en tiempo real y credenciales verificables.",
    governance: "Certificación integral de la Alcaldía de Bogotá.",
    emphasized: true,
  },
];

export default function IaiFormulaBox() {
  return (
    <div className="w-full space-y-6 rounded-[8px] border border-[#E5E7EB] bg-white p-5 sm:p-6">
      <div className="border-b border-[#E5E7EB] pb-4">
        <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase">
          Decreto Distrital 207 de 2026 · Alcaldía de Bogotá
        </p>
        <h3 className="mt-1 font-heading text-xl font-bold text-[#1E1E1E]">
          Índice de Adopción e Integración (IAI)
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
          El IAI mide de forma objetiva el avance de cada entidad de la Alcaldía de Bogotá en la
          vinculación de sus trámites y servicios al Portal Transaccional sobre una escala de 0 a
          100 puntos.
        </p>
      </div>

      {/* Fórmula Ponderada */}
      <div className="rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 text-center">
        <span className="block font-heading text-[11px] font-semibold tracking-wider text-gray-500 uppercase">
          Fórmula de ponderación institucional
        </span>
        <code className="mt-1.5 block font-mono text-sm font-bold text-[#1E1E1E] sm:text-base">
          IAI = 0.25·ID + 0.20·IO + 0.20·UX + 0.20·PA + 0.15·DC
        </code>
      </div>

      {/* Criterios y Pesos */}
      <div className="space-y-3">
        <h4 className="font-heading text-sm font-bold text-[#1E1E1E]">
          Criterios y pesos de evaluación (100%)
        </h4>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {IAI_CRITERIA.map((item, idx) => (
            <div
              key={item.code}
              className={`rounded-[6px] border border-[#E5E7EB] bg-white p-4 ${
                idx === IAI_CRITERIA.length - 1 ? "sm:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-heading text-sm font-bold text-[#1E1E1E]">
                  <span className="mr-2 font-mono text-xs text-gray-500">{item.code}</span>
                  {item.name}
                </span>
                <span className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-xs font-semibold text-[#1E1E1E] tabular-nums">
                  {item.weight}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Clasificación según puntaje */}
      <div className="space-y-3 border-t border-[#E5E7EB] pt-5">
        <h4 className="font-heading text-sm font-bold text-[#1E1E1E]">
          Clasificación de avance por entidad
        </h4>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {IAI_RANGES.map((tier) => (
            <div
              key={tier.label}
              className={`flex flex-col justify-between rounded-[6px] border bg-[#F8F9FA] p-4 ${
                tier.emphasized ? "border-[#CC0E35]" : "border-[#E5E7EB]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-sm font-bold text-[#1E1E1E]">
                    {tier.label}
                  </span>
                  <span className="font-mono text-xs font-semibold text-gray-600 tabular-nums">
                    {tier.range}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-600">{tier.detail}</p>
              </div>
              <p className="mt-3 border-t border-[#E5E7EB] pt-2 text-[11px] font-medium text-[#1E1E1E]">
                {tier.governance}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 border-t border-[#E5E7EB] pt-4 sm:flex-row sm:items-center">
        <p className="text-xs text-gray-600">
          ¿Quieres proyectar el nivel de integración de un servicio de tu entidad?
        </p>
        <Link
          href="/ia-distrital/recomendador"
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-[5px] bg-[#CC0E35] px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#A60B2B]"
        >
          Evaluar servicio en IA Distrital
        </Link>
      </div>
    </div>
  );
}
