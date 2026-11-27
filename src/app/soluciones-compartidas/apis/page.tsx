import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { listarApis } from "@/lib/actions/cms";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Catálogo de APIs Distritales | Alcaldía de Bogotá",
  description:
    "Directorio de interfaces de programación de aplicaciones de la Alcaldía de Bogotá bajo especificación OpenAPI 3.1 y dominio api.alcaldiabogota.gov.co.",
};

export default async function ApisCatalogPage() {
  const apisPublicadas = await listarApis({ estado: "Publicado" });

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
          <span className="font-medium text-[#1E1E1E] dark:text-gray-50">Catálogo de APIs</span>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <header className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800">
          <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
            Especificación OpenAPI 3.1 · https://api.alcaldiabogota.gov.co
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
            Catálogo de APIs de la Alcaldía de Bogotá
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Directorio de servicios interoperables expuestos por la Alcaldía de Bogotá para
            optimizar trámites y servicios orientados a la ciudadanía.
          </p>
        </header>

        <ScrollReveal>
        <section aria-labelledby="apis-table-heading" className="space-y-4">
          <h2 id="apis-table-heading" className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
            Servicios publicados ({apisPublicadas.length})
          </h2>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="apis-table-heading"
            className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827]"
          >
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                  <th scope="col" className="px-4 py-3">
                    Servicio
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Categoría
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Endpoint Principal
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Descripción
                  </th>
                  <th scope="col" className="w-28 px-4 py-3 text-right">
                    Referencia
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-[#111827]">
                {apisPublicadas.map((api) => (
                  <tr key={api.id} className="align-top hover:bg-[#F8F9FA] dark:hover:bg-gray-800">
                    <th scope="row" className="px-4 py-3.5 font-medium text-[#1E1E1E] dark:text-gray-50">
                      {api.nombreServicio}
                    </th>
                    <td className="px-4 py-3.5 text-xs text-gray-600 whitespace-nowrap dark:text-gray-400">
                      {api.categoria}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#1E1E1E] whitespace-nowrap dark:text-gray-50">
                      <span className="mr-1.5 rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-1.5 py-0.5 font-bold dark:border-gray-800 dark:bg-[#111827]">
                        {api.metodo}
                      </span>
                      {api.endpoint}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                      {api.descripcion}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <Link
                        href={`/soluciones-compartidas/${api.slug}`}
                        className="inline-flex items-center gap-1 font-heading text-xs font-semibold text-[#CC0E35] hover:underline dark:text-[#F43F5E]"
                      >
                        <span>Ver API</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
