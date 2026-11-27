import { ArrowDown, ArrowRight, Building2, ShieldCheck, Smartphone } from "lucide-react";

const FLOW_STEPS = [
  {
    step: "1",
    title: "Emisión por entidad",
    protocol: "OID4VCI · Firma W3C",
    description:
      "La entidad de la Alcaldía de Bogotá verifica los atributos en fuentes autoritativas y genera una oferta de credencial firmada.",
    icon: Building2,
  },
  {
    step: "2",
    title: "Resguardo en Billetera Digital de la ciudadanía",
    protocol: "Custodia cifrada en dispositivo",
    description:
      "La ciudadanía acepta la credencial mediante código QR o enlace directo y la almacena con biometría local sin copias en servidores.",
    icon: Smartphone,
  },
  {
    step: "3",
    title: "Verificación instantánea en trámite",
    protocol: "OID4VP · Divulgación selectiva",
    description:
      "Al realizar un trámite, la ciudadanía autoriza compartir únicamente los atributos requeridos, sin contraseñas ni soportes físicos.",
    icon: ShieldCheck,
  },
];

export function WalletFlowDiagram() {
  return (
    <div
      aria-label="Flujo de emisión y verificación con Billetera Digital en tres pasos"
      className="rounded-[8px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 sm:p-6 dark:border-gray-800 dark:bg-[#111827]"
    >
      <ol className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch md:gap-3">
        {FLOW_STEPS.map((item, idx) => {
          const Icon = item.icon;
          const isLast = idx === FLOW_STEPS.length - 1;

          return (
            <li key={item.step} className="contents">
              <div className="flex flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-4 dark:border-gray-800 dark:bg-[#111827]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#CC0E35] font-mono text-xs font-bold text-white dark:bg-[#E11D48]">
                      {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-[#1E1E1E] dark:text-gray-50" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-heading text-sm font-bold leading-snug text-[#1E1E1E] dark:text-gray-50">
                    {item.step}. {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">{item.description}</p>
                </div>

                <p className="mt-3 border-t border-[#E5E7EB] pt-2 font-mono text-[11px] text-gray-500 dark:border-gray-800 dark:text-gray-400">
                  {item.protocol}
                </p>
              </div>

              {!isLast && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center text-gray-400"
                >
                  <ArrowRight className="hidden h-4 w-4 md:block" />
                  <ArrowDown className="h-4 w-4 md:hidden" />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default WalletFlowDiagram;
