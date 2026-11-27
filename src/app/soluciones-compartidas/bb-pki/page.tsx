import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Firma Digital (bb-pki) | Alcaldía de Bogotá",
  description:
    "Infraestructura criptográfica compartida de la Alcaldía de Bogotá para firma digital, sellado de tiempo y verificación documental.",
};

const PKI_CAPABILITIES = [
  {
    capability: "Firma digital en custodia segura",
    standard: "X.509 / PAdES",
    detail: "Suscripción remota de documentos PDF sin requerir dispositivos físicos USB.",
  },
  {
    capability: "Estampado cronológico",
    standard: "RFC 3161 (TSA)",
    detail: "Sellos de tiempo emitidos por entidades de certificación acreditadas en Colombia.",
  },
  {
    capability: "Verificación de integridad",
    standard: "SHA-256 + Código QR",
    detail: "Validación pública inmediata de autenticidad y no repudio por parte de la ciudadanía.",
  },
];

export default function BbPkiPage() {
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
          <span className="font-medium text-[#1E1E1E]">Firma Digital (bb-pki)</span>
        </div>
      </div>

      <main className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <header className="border-b border-[#E5E7EB] pb-8">
          <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase">
            Capacidad Compartida · bb-pki · Ley 527 de 1999
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl">
            Firma Digital y Sellado de Tiempo
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            Capacidad transversal de la Alcaldía de Bogotá para emitir certificaciones, conceptos y
            actos electrónicos con plena validez probatoria. Consulta su contrato en la{" "}
            <Link
              href="/soluciones-compartidas/firma-digital-estampado-pki"
              className="font-medium text-[#CC0E35] underline underline-offset-2"
            >
              referencia de API de firma digital
            </Link>
            .
          </p>
        </header>

        <section aria-labelledby="pki-heading" className="space-y-4">
          <h2 id="pki-heading" className="font-heading text-2xl font-bold text-[#1E1E1E]">
            Componentes criptográficos disponibles
          </h2>

          <div
            tabIndex={0}
            role="region"
            aria-label="Componentes criptográficos de bb-pki"
            className="overflow-x-auto rounded-[6px] border border-[#E5E7EB]"
          >
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
                  <th scope="col" className="w-56 px-4 py-3">
                    Componente
                  </th>
                  <th scope="col" className="w-40 px-4 py-3">
                    Estándar
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Descripción Técnica
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {PKI_CAPABILITIES.map((row) => (
                  <tr key={row.capability} className="align-top">
                    <td className="px-4 py-3.5 font-medium text-[#1E1E1E]">{row.capability}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-gray-600">{row.standard}</td>
                    <td className="px-4 py-3.5 text-gray-600">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
