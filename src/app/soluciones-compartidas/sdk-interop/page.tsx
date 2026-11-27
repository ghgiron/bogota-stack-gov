import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SDK Distrital de Interoperabilidad | Alcaldía de Bogotá",
  description:
    "Librería oficial de interoperabilidad para entidades de la Alcaldía de Bogotá con soporte mTLS y tipos estrictos.",
};

const SDK_FEATURES = [
  {
    name: "Autenticación mutua TLS (mTLS)",
    detail: "Carga estandarizada de certificados X.509 para comunicación cifrada servidor a servidor.",
  },
  {
    name: "Contratos tipados OpenAPI 3.1",
    detail: "Interfaces autogeneradas para TypeScript, Python y Go sin errores de serialización.",
  },
  {
    name: "Idempotencia integrada",
    detail: "Inyección automática de cabeceras Idempotency-Key y reintentos con retroceso exponencial.",
  },
];

export default function SdkInteropPage() {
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
          <span className="font-medium text-[#1E1E1E]">SDK Distrital</span>
        </div>
      </div>

      <main className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <header className="border-b border-[#E5E7EB] pb-8">
          <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase">
            Interoperabilidad · v2.4.1
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl">
            SDK Distrital de Interoperabilidad
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            Cliente oficial para conectar los sistemas de las entidades distritales con las
            capacidades compartidas bajo el principio de una sola vez en favor de la ciudadanía.
          </p>
        </header>

        <section aria-labelledby="install-heading" className="space-y-3">
          <h2 id="install-heading" className="font-heading text-xl font-bold text-[#1E1E1E]">
            Instalación
          </h2>
          <pre className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-[#1E1E1E] p-4 font-mono text-xs text-gray-100">
            <code>npm install @bogota/interop-sdk</code>
          </pre>
        </section>

        <section aria-labelledby="features-heading" className="space-y-4 border-t border-[#E5E7EB] pt-10">
          <h2 id="features-heading" className="font-heading text-2xl font-bold text-[#1E1E1E]">
            Características técnicas
          </h2>

          <div
            tabIndex={0}
            role="region"
            aria-label="Características del SDK Distrital"
            className="overflow-x-auto rounded-[6px] border border-[#E5E7EB]"
          >
            <table className="w-full min-w-[500px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
                  <th scope="col" className="w-64 px-4 py-3">
                    Capacidad
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Detalle
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {SDK_FEATURES.map((f) => (
                  <tr key={f.name} className="align-top">
                    <td className="px-4 py-3.5 font-medium text-[#1E1E1E]">{f.name}</td>
                    <td className="px-4 py-3.5 text-gray-600">{f.detail}</td>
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
