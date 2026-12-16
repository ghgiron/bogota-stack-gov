import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Autenticación Distrital: Federada y Descentralizada | Alcaldía de Bogotá",
  description:
    "Arquitectura de identidad digital de la Alcaldía de Bogotá: inicio de sesión único OIDC, credenciales verificables W3C y protección de datos.",
};

const COMPARISON_ROWS = [
  {
    criterion: "Custodia de la identidad",
    federated: "Proveedor centralizado de identidad distrital.",
    decentralized: "Billetera digital en el teléfono del ciudadano.",
  },
  {
    criterion: "Conectividad requerida",
    federated: "Validación en línea contra el servidor de sesiones.",
    decentralized: "Verificación criptográfica instantánea de firmas digitales.",
  },
  {
    criterion: "Privacidad de atributos",
    federated: "Entrega de perfil básico autorizado para el trámite.",
    decentralized: "Divulgación selectiva sin revelar datos adicionales.",
  },
  {
    criterion: "Estándar técnico",
    federated: "OpenID Connect 1.0 y OAuth 2.0 (PKCE S256).",
    decentralized: "W3C Decentralized Identifiers y Verifiable Credentials.",
  },
];

export default function AutenticacionDistritalPage() {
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
          <span className="font-medium text-[#1E1E1E] dark:text-gray-50">Autenticación Distrital</span>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <header className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800">
          <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
            Capacidad Compartida · bb-identity-access
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
            Autenticación Distrital: Federada y Descentralizada
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Bogotá Stack articula dos esquemas complementarios de identidad digital para eliminar
            contraseñas redundantes, cumplir el principio de una sola vez y proteger los datos de la
            ciudadanía.
          </p>
        </header>

        <ScrollReveal>
        <section id="federada" className="scroll-mt-28 space-y-4">
          <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
            1. Autenticación federada institucional (OIDC)
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Permite al ciudadano iniciar sesión una sola vez y transitar de forma segura entre
            los portales transaccionales de las entidades del Distrito mediante tokens JWT firmados
            con RS256, validación biométrica registral y autenticación multifactor.
          </p>
        </section>
        </ScrollReveal>

        <ScrollReveal delayMs={40}>
        <section
          id="descentralizada"
          className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
        >
          <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
            2. Autenticación descentralizada (Credenciales Verificables W3C)
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Las acreditaciones expedidas por las entidades reposan bajo custodia exclusiva del
            ciudadano en su billetera móvil, permitiendo demostrar mayoría de edad, residencia o
            beneficios sociales mediante pruebas criptográficas sin exponer documentos físicos.
          </p>
        </section>
        </ScrollReveal>

        <ScrollReveal delayMs={60}>
        <section
          id="comparativa"
          className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
        >
          <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
            3. Matriz comparativa de adopción
          </h2>

          <div
            tabIndex={0}
            role="region"
            aria-label="Matriz comparativa de esquemas de autenticación"
            className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] dark:border-gray-800"
          >
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                  <th scope="col" className="w-52 px-4 py-3">
                    Criterio
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Federada (OIDC / OAuth 2.0)
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Descentralizada (W3C DIDs / VCs)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white dark:divide-gray-800 dark:bg-[#111827]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion} className="align-top">
                    <td className="px-4 py-3 font-medium text-[#1E1E1E] dark:text-gray-50">{row.criterion}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.federated}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.decentralized}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="pt-2 text-sm text-gray-600 dark:text-gray-400">
            Para vincular tu servicio al esquema de identidad distrital, consulta la{" "}
            <Link
              href="/soluciones-compartidas/autenticacion-cv"
              className="font-medium text-[#CC0E35] underline dark:text-[#F43F5E]"
            >
              Guía de Autenticación con Credenciales Verificables
            </Link>{" "}
            o la{" "}
            <Link
              href="/guias-de-vinculacion/autenticacion"
              className="font-medium text-[#CC0E35] underline dark:text-[#F43F5E]"
            >
              Guía 1.5 de Autenticación
            </Link>{" "}
            o escribe a{" "}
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
