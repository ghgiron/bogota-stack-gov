import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Notificaciones Multicanal (bb-messaging) | Alcaldía de Bogotá",
  description:
    "Capacidad compartida de la Alcaldía de Bogotá para envío transaccional de SMS, mensajería verificada y correo electrónico certificado.",
};

const CHANNELS = [
  {
    channel: "SMS Transaccional",
    sla: "< 3 segundos",
    usage: "Códigos de verificación, alertas críticas y recordatorios de citas para la ciudadanía.",
  },
  {
    channel: "Mensajería Instantánea Oficial",
    sla: "< 5 segundos",
    usage: "Plantillas institucionales verificadas para confirmación y seguimiento de solicitudes.",
  },
  {
    channel: "Correo Electrónico Certificado",
    sla: "Acuse legal",
    usage: "Notificación de actos administrativos y radicados con acuse de recibo conforme a la Ley 527 de 1999.",
  },
];

export default function BbMessagingPage() {
  return (
    <div className="min-h-screen w-full bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8 dark:text-gray-400">
          <Link href="/" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/soluciones-compartidas" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Soluciones Compartidas
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E] dark:text-gray-50">Notificaciones (bb-messaging)</span>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <header className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800">
          <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
            Capacidad Compartida · bb-messaging
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
            Notificaciones Multicanal
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Motor centralizado de comunicaciones transaccionales de la Alcaldía de Bogotá para
            informar a la ciudadanía sobre el avance y resolución de sus trámites. Consulta el
            endpoint técnico en la{" "}
            <Link
              href="/soluciones-compartidas/notificaciones-multicanal"
              className="font-medium text-[#CC0E35] underline underline-offset-2 dark:text-[#F43F5E]"
            >
              referencia de API de notificaciones
            </Link>
            .
          </p>
        </header>

        <ScrollReveal>
        <section aria-labelledby="canales-heading" className="space-y-4">
          <h2 id="canales-heading" className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
            Canales soportados y acuerdos de servicio
          </h2>

          <div
            tabIndex={0}
            role="region"
            aria-label="Tabla de canales de notificación"
            className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] dark:border-gray-800"
          >
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                  <th scope="col" className="w-56 px-4 py-3">
                    Canal
                  </th>
                  <th scope="col" className="w-36 px-4 py-3">
                    Nivel de Servicio
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Uso Recomendado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white dark:divide-gray-800 dark:bg-[#111827]">
                {CHANNELS.map((c) => (
                  <tr key={c.channel} className="align-top">
                    <td className="px-4 py-3.5 font-medium text-[#1E1E1E] dark:text-gray-50">{c.channel}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-gray-600 dark:text-gray-400">{c.sla}</td>
                    <td className="px-4 py-3.5 text-gray-600 dark:text-gray-400">{c.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="pt-2 text-sm text-gray-600 dark:text-gray-400">
            Solicita credenciales de integración escribiendo a{" "}
            <a
              href="mailto:bogotastack@alcaldiabogota.gov.co"
              className="font-medium text-[#CC0E35] underline dark:text-[#F43F5E]"
            >
              bogotastack@alcaldiabogota.gov.co
            </a>
            .
          </p>
        </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
