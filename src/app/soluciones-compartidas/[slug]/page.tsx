import { ApiReferenceSidebar } from "@/components/api-reference/ApiReferenceSidebar";
import { CromaApiCodePanel } from "@/components/api-reference/CromaApiCodePanel";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { listarApis, obtenerApiPublicadaPorSlug } from "@/lib/actions/cms";
import type { EspecificacionAPI } from "@/types/cms";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface ApiDetailPageProps {
  params: {
    slug: string;
  };
}

interface HttpStatusCodeRow {
  code: string;
  label: string;
  description: string;
}

function formatLocationLabel(ubicacion: string): string {
  const norm = (ubicacion || "body").trim().toLowerCase();
  if (norm === "header") return "Header";
  if (norm === "path") return "Path";
  if (norm === "query") return "Query";
  return "Body";
}

function buildHttpResponseRows(api: EspecificacionAPI): HttpStatusCodeRow[] {
  return [
    {
      code: "200",
      label: "OK",
      description: `Operación procesada correctamente por ${api.nombreServicio}. Devuelve el objeto JSON firmado bajo el contrato OpenAPI 3.1 de la Alcaldía de Bogotá.`,
    },
    {
      code: "400",
      label: "Bad Request",
      description:
        "Estructura JSON malformada o ausencia de cabeceras y parámetros obligatorios en la solicitud enviada.",
    },
    {
      code: "401",
      label: "Unauthorized",
      description:
        "Certificado mutuo mTLS ausente o token OAuth 2.0 Bearer expirado o sin alcance autorizado.",
    },
    {
      code: "422",
      label: "Unprocessable Entity",
      description:
        "Regla de validación funcional incumplida (identificador inactivo, referencia duplicada o formato inválido para el trámite).",
    },
    {
      code: "500",
      label: "Internal Server Error",
      description:
        "Fallo inesperado en el servicio transaccional. Se recomienda aplicar reintento con retroceso exponencial conservando Idempotency-Key.",
    },
  ];
}

export async function generateMetadata({ params }: ApiDetailPageProps): Promise<Metadata> {
  const api = await obtenerApiPublicadaPorSlug(params.slug);

  if (!api) {
    return {
      title: "Especificación de API no disponible | Alcaldía de Bogotá",
      description:
        "El endpoint consultado no se encuentra publicado en el catálogo oficial de la Alcaldía de Bogotá.",
    };
  }

  return {
    title: `${api.nombreServicio} (${api.metodo} ${api.endpoint}) | Alcaldía de Bogotá`,
    description: api.descripcion,
  };
}

export default async function ApiReferenceDetailPage({ params }: ApiDetailPageProps) {
  const [api, apisPublicadas] = await Promise.all([
    obtenerApiPublicadaPorSlug(params.slug),
    listarApis({ estado: "Publicado" }),
  ]);

  if (!api) {
    notFound();
  }

  const cleanEndpoint = api.endpoint.startsWith("/") ? api.endpoint : `/${api.endpoint}`;
  const responseRows = buildHttpResponseRows(api);

  return (
    <div className="min-h-screen w-full bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      {/* Migas de pan institucionales */}
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-[1380px] items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8 dark:text-gray-400">
          <Link href="/" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/soluciones-compartidas" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Soluciones Compartidas
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate font-medium text-[#1E1E1E] dark:text-gray-50">{api.nombreServicio}</span>
        </div>
      </div>

      {/* Layout de 3 Columnas (Navegación Izquierda · Especificación Central · Panel Croma Derecho) */}
      <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          {/* Columna 1: Árbol de endpoints agrupados por categoría */}
          <ApiReferenceSidebar apis={apisPublicadas} activeSlug={api.slug} />

          {/* Columna 2: Especificación Técnica Central */}
          <article className="min-w-0 flex-1 space-y-10">
            <header className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800">
              <p className="font-heading text-xs font-bold tracking-wider text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                {api.categoria} · Alcaldía de Bogotá
              </p>

              {/* Badge de método HTTP + ruta del endpoint en fuente monoespaciada */}
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <span className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 font-mono text-xs font-bold text-[#1E1E1E] uppercase dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                  {api.metodo}
                </span>
                <code className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1 font-mono text-xs font-semibold text-[#1E1E1E] sm:text-sm dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                  {cleanEndpoint}
                </code>
                <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                  https://api.alcaldiabogota.gov.co
                </span>
              </div>

              <h1 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl dark:text-gray-50">
                {api.nombreServicio}
              </h1>

              <p className="mt-3 max-w-3xl font-sans text-sm leading-relaxed text-gray-600 sm:text-base dark:text-gray-400">
                {api.descripcion}
              </p>
            </header>

            {/* Tabla 1: Parámetros y Campos del Request */}
            <ScrollReveal>
            <section aria-labelledby="request-params-heading" className="space-y-4">
              <div>
                <h2
                  id="request-params-heading"
                  className="font-heading text-xl font-bold text-[#1E1E1E] dark:text-gray-50"
                >
                  Parámetros y Campos del Request
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Cabeceras, parámetros de ruta y atributos esperados al invocar el servicio bajo{" "}
                  <code className="font-mono text-xs text-[#1E1E1E] dark:text-gray-50">api.alcaldiabogota.gov.co</code>.
                </p>
              </div>

              {api.parametros.length > 0 ? (
                <div
                  tabIndex={0}
                  role="region"
                  aria-labelledby="request-params-heading"
                  className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827]"
                >
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                        <th scope="col" className="px-4 py-3">
                          Nombre
                        </th>
                        <th scope="col" className="w-28 px-4 py-3">
                          Ubicación
                        </th>
                        <th scope="col" className="w-36 px-4 py-3">
                          Tipo
                        </th>
                        <th scope="col" className="w-28 px-4 py-3">
                          Requerido
                        </th>
                        <th scope="col" className="px-4 py-3">
                          Descripción
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-[#111827]">
                      {api.parametros.map((param) => (
                        <tr key={`${param.ubicacion}-${param.nombre}`} className="align-top">
                          <th
                            scope="row"
                            className="px-4 py-3 font-mono text-xs font-semibold text-[#1E1E1E] whitespace-nowrap dark:text-gray-50"
                          >
                            {param.nombre}
                          </th>
                          <td className="px-4 py-3 font-mono text-xs text-gray-600 dark:text-gray-400">
                            {formatLocationLabel(param.ubicacion)}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-gray-700 dark:text-gray-300">
                            {param.tipo}
                          </td>
                          <td className="px-4 py-3 text-xs">
                            {param.requerido ? (
                              <span className="font-semibold text-[#CC0E35] dark:text-[#F43F5E]">Sí</span>
                            ) : (
                              <span className="text-gray-500 dark:text-gray-400">No</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                            {param.descripcion}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="rounded-[6px] border border-gray-200 bg-[#F8F9FA] px-4 py-3 text-sm text-gray-600 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400">
                  Este endpoint no requiere parámetros adicionales en la solicitud más allá de la
                  autenticación mTLS institucional.
                </p>
              )}
            </section>
            </ScrollReveal>

            {/* Tabla 2: Códigos de Respuesta HTTP */}
            <ScrollReveal delayMs={50}>
            <section
              aria-labelledby="http-responses-heading"
              className="space-y-4 border-t border-[#E5E7EB] pt-8 dark:border-gray-800"
            >
              <div>
                <h2
                  id="http-responses-heading"
                  className="font-heading text-xl font-bold text-[#1E1E1E] dark:text-gray-50"
                >
                  Códigos de Respuesta HTTP
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Estados HTTP deterministas para gestionar respuestas exitosas, errores de
                  validación y mensajes claros dirigidos a la ciudadanía.
                </p>
              </div>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="http-responses-heading"
                className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827]"
              >
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                      <th scope="col" className="w-24 px-4 py-3">
                        Código
                      </th>
                      <th scope="col" className="w-48 px-4 py-3">
                        Estado
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Descripción
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-[#111827]">
                    {responseRows.map((row) => (
                      <tr key={row.code} className="align-top">
                        <th
                          scope="row"
                          className="px-4 py-3 font-mono text-xs font-bold text-[#1E1E1E] dark:text-gray-50"
                        >
                          {row.code}
                        </th>
                        <td className="px-4 py-3 font-mono text-xs text-gray-700 dark:text-gray-300">{row.label}</td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                          {row.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            </ScrollReveal>
          </article>

          {/* Columna 3: Panel de Código Interactivo Estilo Croma */}
          <CromaApiCodePanel api={api} />
        </div>
      </div>
    </div>
  );
}
