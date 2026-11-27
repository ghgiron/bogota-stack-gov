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
    usage: "Notificación de actos administrativos y radicados con estampado cronológico conforme a la Ley 527 de 1999.",
  },
];

export default function BbMessagingPage() {
  return (
    <div className="min-h-screen w-full bg-white text-[#1E1E1E]">
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA]">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-[#CC0E35]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/soluciones-compartidas" className="hover:text-[#CC0E35]">
            Soluciones Compartidas
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E]">Notificaciones (bb-messaging)</span>
        </div>
      </div>

      <main className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <header className="border-b border-[#E5E7EB] pb-8">
          <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase">
            Capacidad Compartida · bb-messaging
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl">
            Notificaciones Multicanal
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            Motor centralizado de comunicaciones transaccionales de la Alcaldía de Bogotá para
            informar a la ciudadanía sobre el avance y resolución de sus trámites. Consulta el
            endpoint técnico en la{" "}
            <Link
              href="/soluciones-compartidas/notificaciones-multicanal"
              className="font-medium text-[#CC0E35] underline underline-offset-2"
            >
              referencia de API de notificaciones
            </Link>
            .
          </p>
        </header>

        <section aria-labelledby="canales-heading" className="space-y-4">
          <h2 id="canales-heading" className="font-heading text-2xl font-bold text-[#1E1E1E]">
            Canales soportados y acuerdos de servicio
          </h2>

          <div
            tabIndex={0}
            role="region"
            aria-label="Tabla de canales de notificación"
            className="overflow-x-auto rounded-[6px] border border-[#E5E7EB]"
          >
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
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
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {CHANNELS.map((c) => (
                  <tr key={c.channel} className="align-top">
                    <td className="px-4 py-3.5 font-medium text-[#1E1E1E]">{c.channel}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-gray-600">{c.sla}</td>
                    <td className="px-4 py-3.5 text-gray-600">{c.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="pt-2 text-sm text-gray-600">
            Solicita credenciales de integración escribiendo a{" "}
            <a
              href="mailto:bogotastack@alcaldiabogota.co"
              className="font-medium text-[#CC0E35] underline"
            >
              bogotastack@alcaldiabogota.co
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
