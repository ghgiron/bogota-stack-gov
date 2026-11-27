import { GuideTocAside, type TocItem } from "@/components/guias/GuideTocAside";
import { GuidesSidebarNav } from "@/components/guias/GuidesSidebarNav";
import { VerticalStepperPlayground } from "@/components/guias/VerticalStepperPlayground";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getGuiaBySlug, getGuias } from "@/lib/firebase/db";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guía 1.2: Diseño y Usabilidad | Bogotá Stack",
  description:
    "Estándar distrital de diseño centrado en la ciudadanía, cinco momentos de experiencia, principio de una sola vez y escritura clara en el Portal Transaccional.",
};

const TOC_ITEMS: TocItem[] = [
  { id: "contexto-ciudadania", label: "Contexto de la ciudadanía" },
  { id: "principios-diseno", label: "Principios de diseño público" },
  { id: "momentos-experiencia", label: "Momentos de experiencia" },
  { id: "stepper-transaccional", label: "Navegación paso a paso" },
  { id: "principios-transaccionales", label: "Una sola vez y autoguardado" },
  { id: "redaccion-comparativa", label: "Qué hacer y qué evitar" },
];

const DESIGN_PRINCIPLES = [
  {
    code: "01",
    name: "Priorizar la lógica de la ciudadanía",
    rule: "Estructurar el trámite según la necesidad real de las personas, nunca según el organigrama interno de la entidad.",
  },
  {
    code: "02",
    name: "Usar lenguaje claro",
    rule: "Eliminar tecnicismos legales y siglas opacas en títulos, etiquetas de campos y mensajes del sistema.",
  },
  {
    code: "03",
    name: "Informar condiciones desde el inicio",
    rule: "Mostrar tarifa exacta, tiempo de respuesta y requisitos antes de exigir inicio de sesión.",
  },
  {
    code: "04",
    name: "Reducir pasos innecesarios",
    rule: "Suprimir pantallas de bienvenida decorativas, pasos redundantes y capturas manuales duplicadas.",
  },
  {
    code: "05",
    name: "Ofrecer retroalimentación accionable",
    rule: "Indicar ante cualquier fallo qué ocurrió exactamente y cómo corregirlo sin perder los datos ingresados.",
  },
  {
    code: "06",
    name: "Cumplir la promesa digital",
    rule: "Si el servicio es en línea, resolverlo íntegramente sin exigir radicación física posterior.",
  },
];

const MOMENTS_TABLE = [
  {
    step: "0. Conozco",
    access: "Público sin clave",
    description: "Ficha informativa con requisitos, tarifa, duración estimada y acceso directo al trámite.",
  },
  {
    step: "1. Preparo",
    access: "Inicio de sesión",
    description: "Autenticación única distrital y validación automática de condiciones habilitantes.",
  },
  {
    step: "2. Hago mi solicitud",
    access: "Transaccional",
    description: "Formulario paso a paso con datos precargados y pasarela de pagos integrada.",
  },
  {
    step: "3. Gestiono",
    access: "Seguimiento",
    description: "Consulta de avance, agendamiento, subsanaciones y avisos multicanal.",
  },
  {
    step: "4. Respuesta",
    access: "Cierre",
    description: "Descarga del documento oficial firmado y depósito automático en la carpeta personal.",
  },
];

const WRITING_COMPARISONS = [
  {
    caseName: "Instrucciones de formulario",
    avoid: "El solicitante deberá consignar la información requerida en los acápites so pena de rechazo.",
    apply: "Ingresa tus datos de contacto y verifica tu correo para recibir el estado de tu solicitud.",
  },
  {
    caseName: "Validación de archivos",
    avoid: "Error 413: El archivo cargado excede el límite multipart configurado en el servidor.",
    apply: "Tu PDF pesa 12 MB y el máximo permitido es 10 MB. Comprímelo y vuelve a adjuntarlo.",
  },
  {
    caseName: "Confirmación de envío",
    avoid: "Petición registrada con código alfanumérico 2026-ER-0098432 en gestión documental.",
    apply: "Recibimos tu solicitud con radicado 2026-ER-0098432. Te responderemos antes del 28 de agosto.",
  },
];

export default async function GuiaDisenoUsabilidadPage() {
  const [cmsGuia, allGuias] = await Promise.all([
    getGuiaBySlug("diseno-y-usabilidad"),
    getGuias({ status: "Publicado" }),
  ]);

  if (cmsGuia && cmsGuia.estado !== "Publicado" && cmsGuia.status !== "Publicado") {
    notFound();
  }

  const prevGuide = allGuias.find((g) => g.slug === "integracion-distrital" || g.number === "1.1");
  const nextGuide = allGuias.find((g) => g.slug === "lenguaje-claro" || g.number === "1.3");

  return (
    <div className="min-h-screen w-full bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8 dark:text-gray-400">
          <Link href="/" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/guias-de-vinculacion" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Guías de Vinculación
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E] dark:text-gray-50">1.2 Diseño y Usabilidad</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <GuidesSidebarNav activeGuideSlug="diseno-y-usabilidad" guides={allGuias} />

          <article className="min-w-0 flex-1 space-y-12">
            <header className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">Guía 1.2</p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
                Diseño y Usabilidad en el Portal Transaccional
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
                Lineamientos de arquitectura de información, navegación en dos dimensiones y
                simplificación transaccional validados con la ciudadanía en Bogotá D.C.
              </p>
            </header>

            <section id="contexto-ciudadania" tabIndex={-1} className="scroll-mt-28 space-y-3">
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                1. Contexto de la ciudadanía
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                La investigación de campo del Laboratorio de Innovación Pública demuestra que el 80%
                de las visitas llega directamente desde buscadores a páginas internas de trámites.
                Por ello, cada servicio debe presentar una estructura predecible sin exigir cuentas
                previas para consultar requisitos.
              </p>
            </section>

            <ScrollReveal>
              <section
                id="principios-diseno"
                tabIndex={-1}
                className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
              >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                2. Principios rectores de diseño público
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Reglas obligatorias para todo equipo de diseño y desarrollo de las entidades
                distritales al estructurar servicios digitales.
              </p>

              <div
                tabIndex={0}
                role="region"
                aria-label="Principios de diseño público"
                className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] dark:border-gray-800"
              >
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                      <th scope="col" className="w-16 px-4 py-3">
                        #
                      </th>
                      <th scope="col" className="w-64 px-4 py-3">
                        Principio
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Aplicación en interfaz
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] bg-white dark:divide-gray-800 dark:bg-[#111827]">
                    {DESIGN_PRINCIPLES.map((item) => (
                      <tr key={item.code} className="align-top">
                        <td className="px-4 py-3 font-mono text-xs text-gray-500 dark:text-gray-400">{item.code}</td>
                        <td className="px-4 py-3 font-medium text-[#1E1E1E] dark:text-gray-50">{item.name}</td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{item.rule}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            </ScrollReveal>

            <ScrollReveal>
            <section
              id="momentos-experiencia"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                3. Eje horizontal: cinco momentos de experiencia
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                El modelo de navegación estandariza cinco momentos continuos para que la ciudadanía
                reconozca en qué etapa se encuentra sin importar qué entidad opere el trámite.
              </p>

              <div
                tabIndex={0}
                role="region"
                aria-label="Cinco momentos de experiencia"
                className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] dark:border-gray-800"
              >
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                      <th scope="col" className="w-44 px-4 py-3">
                        Momento
                      </th>
                      <th scope="col" className="w-40 px-4 py-3">
                        Condición
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Descripción
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] bg-white dark:divide-gray-800 dark:bg-[#111827]">
                    {MOMENTS_TABLE.map((m) => (
                      <tr key={m.step} className="align-top">
                        <td className="px-4 py-3 font-medium text-[#1E1E1E] dark:text-gray-50">{m.step}</td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{m.access}</td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{m.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            </ScrollReveal>

            <ScrollReveal>
            <section
              id="stepper-transaccional"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                4. Eje vertical: navegación paso a paso
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Cuando un formulario supera cinco campos o incluye soportes técnicos, debe dividirse
                en secciones progresivas con estados claros: completado, en curso, pendiente y
                subsanación.
              </p>
              <VerticalStepperPlayground />
            </section>
            </ScrollReveal>

            <ScrollReveal>
            <section
              id="principios-transaccionales"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                5. Principio de una sola vez y persistencia asíncrona
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                La ciudadanía no debe digitar información ni cargar certificados que las entidades
                públicas ya custodian. Los campos verificados se precargan en solo lectura y cada
                avance se guarda automáticamente para permitir retomar la solicitud en cualquier
                momento.
              </p>
            </section>
            </ScrollReveal>

            <ScrollReveal>
            <section
              id="redaccion-comparativa"
              tabIndex={-1}
              className="scroll-mt-28 space-y-4 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
            >
              <h2 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                6. Escritura de interfaz: qué evitar y qué aplicar
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Ejemplos prácticos de redacción directa orientada a la ciudadanía en formularios,
                errores y radicaciones.
              </p>

              <div
                tabIndex={0}
                role="region"
                aria-label="Comparativa de redacción en interfaz"
                className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] dark:border-gray-800"
              >
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                      <th scope="col" className="w-40 px-4 py-3">
                        Contexto
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Qué evitar
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Qué hacer (Lenguaje claro)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] bg-white dark:divide-gray-800 dark:bg-[#111827]">
                    {WRITING_COMPARISONS.map((row) => (
                      <tr key={row.caseName} className="align-top">
                        <td className="px-4 py-3 font-medium text-[#1E1E1E] dark:text-gray-50">{row.caseName}</td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.avoid}</td>
                        <td className="px-4 py-3 text-[#1E1E1E] dark:text-gray-50">{row.apply}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            </ScrollReveal>

            <nav
              aria-label="Navegación secuencial entre guías"
              className="grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2 dark:border-gray-800"
            >
              {prevGuide ? (
                <Link
                  href={`/guias-de-vinculacion/${prevGuide.slug}`}
                  className="flex items-center gap-3 rounded-[6px] border border-[#E5E7EB] p-4 transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:hover:bg-gray-800"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-gray-500 uppercase dark:text-gray-400">Anterior</span>
                    <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E] dark:text-gray-50">
                      {prevGuide.numeroIdentificador || prevGuide.number}{" "}
                      {prevGuide.titulo || prevGuide.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextGuide ? (
                <Link
                  href={`/guias-de-vinculacion/${nextGuide.slug}`}
                  className="flex items-center justify-between gap-3 rounded-[6px] border border-[#E5E7EB] p-4 text-right transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:hover:bg-gray-800"
                >
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] text-gray-500 uppercase dark:text-gray-400">Siguiente</span>
                    <span className="block truncate font-heading text-sm font-semibold text-[#1E1E1E] dark:text-gray-50">
                      {nextGuide.numeroIdentificador || nextGuide.number}{" "}
                      {nextGuide.titulo || nextGuide.title}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400" aria-hidden="true" />
                </Link>
              ) : (
                <div />
              )}
            </nav>
          </article>

          <GuideTocAside items={TOC_ITEMS} />
        </div>
      </div>
    </div>
  );
}
