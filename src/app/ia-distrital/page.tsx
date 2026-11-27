import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "IA Distrital | Alcaldía de Bogotá",
  description:
    "Arquitectura de recuperación sobre fuentes oficiales, gobernanza bajo la Ley 1581 de 2012 y ruta de adopción de Inteligencia Artificial para entidades distritales.",
};

const RAG_SOURCES = [
  {
    code: "01",
    title: "Normativa Distrital Vigente",
    description:
      "Decretos, resoluciones y acuerdos del Distrito indexados con trazabilidad directa al documento fuente oficial.",
  },
  {
    code: "02",
    title: "Catálogo de Trámites y Servicios",
    description:
      "Requisitos actualizados, tarifas, tiempos de respuesta y canales de atención dirigidos a la ciudadanía.",
  },
  {
    code: "03",
    title: "Contratos de Interoperabilidad",
    description:
      "Especificaciones OpenAPI 3.1, esquemas de datos y capacidades compartidas entre las entidades distritales.",
  },
  {
    code: "04",
    title: "Estándares de Diseño y Lenguaje Claro",
    description:
      "Patrones accesibles del Kit UI Bogotá y reglas editoriales para orientar con precisión a la ciudadanía.",
  },
];

const GOVERNANCE_CONTROLS = [
  {
    control: "Protección de datos personales (Ley 1581 de 2012)",
    requirement:
      "Anonimización obligatoria en origen; queda prohibido enviar información personal identificable de la ciudadanía a motores externos.",
  },
  {
    control: "Cero entrenamiento con información institucional",
    requirement:
      "Los datos consultados por las entidades operan en sesiones aisladas sin retención para reentrenar modelos de terceros.",
  },
  {
    control: "Verificabilidad y citación de fuentes",
    requirement:
      "Toda respuesta generada mediante recuperación aumentada incluye la referencia exacta a la norma o guía distrital.",
  },
  {
    control: "Supervisión humana en decisiones públicas",
    requirement:
      "La IA actúa exclusivamente como asistente de apoyo; ningún acto administrativo se emite sin revisión de una persona servidora pública.",
  },
];

const ADOPTION_STEPS = [
  {
    step: "Paso 01",
    title: "Definición del caso de uso",
    detail:
      "Identificación del problema operativo o de atención a la ciudadanía y medición del beneficio esperado.",
  },
  {
    step: "Paso 02",
    title: "Evaluación de privacidad y datos",
    detail:
      "Verificación de cumplimiento de la Ley 1581 de 2012 y clasificación de las fuentes documentales autorizadas.",
  },
  {
    step: "Paso 03",
    title: "Integración con el índice RAG distrital",
    detail:
      "Conexión segura mediante credenciales de servidor y ajuste de umbrales de precisión documental.",
  },
  {
    step: "Paso 04",
    title: "Validación de calidad y despliegue",
    detail:
      "Pruebas de exactitud, revisión de Lenguaje Claro y acompañamiento continuo vía bogotastack@alcaldiabogota.co.",
  },
];

export default function IADistritalLandingPage() {
  return (
    <div className="min-h-screen w-full bg-white text-[#1E1E1E]">
      {/* 1. Hero Ejecutivo con CTA Único */}
      <section className="border-b border-[#E5E7EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase">
            Inteligencia Artificial Pública · Alcaldía de Bogotá
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-5xl sm:leading-[1.12]">
            IA Distrital con fuentes verificables y privacidad por diseño
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            Infraestructura compartida de generación aumentada por recuperación (RAG) para apoyar a
            los equipos distritales y mejorar la orientación digital a la ciudadanía.
          </p>

          <div className="mt-8">
            <Link
              href="/ia-distrital/recomendador"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[5px] bg-[#CC0E35] px-6 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#A60B2B]"
            >
              Evaluar proyecto en el recomendador
            </Link>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {/* 2. Arquitectura RAG Distrital (4 Fuentes Oficiales en Grilla Limpia) */}
        <section aria-labelledby="rag-heading" className="space-y-6">
          <div className="border-b border-[#E5E7EB] pb-4">
            <h2 id="rag-heading" className="font-heading text-2xl font-bold text-[#1E1E1E]">
              Arquitectura RAG Distrital: cuatro fuentes oficiales
            </h2>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-gray-600">
              El motor consulta exclusivamente repositorios institucionales curados por la
              Alcaldía de Bogotá para evitar respuestas sin sustento normativo.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {RAG_SOURCES.map((source) => (
              <div
                key={source.code}
                className="rounded-[8px] border border-[#E5E7EB] bg-white p-6"
              >
                <span className="font-mono text-xs font-semibold text-gray-500">
                  Fuente {source.code}
                </span>
                <h3 className="mt-1 font-heading text-lg font-bold text-[#1E1E1E]">
                  {source.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{source.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Gobernanza y Protección de Datos (Ley 1581) */}
        <section
          aria-labelledby="governance-heading"
          className="space-y-6 border-t border-[#E5E7EB] pt-12"
        >
          <div>
            <h2 id="governance-heading" className="font-heading text-2xl font-bold text-[#1E1E1E]">
              Gobernanza y protección de datos (Ley 1581 de 2012)
            </h2>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-gray-600">
              Controles técnicos y jurídicos obligatorios para toda entidad del Distrito que
              incorpore capacidades generativas.
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-label="Controles de gobernanza y Ley 1581"
            className="overflow-x-auto rounded-[6px] border border-[#E5E7EB]"
          >
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
                  <th scope="col" className="w-64 px-4 py-3">
                    Principio de Gobernanza
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Control Aplicado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {GOVERNANCE_CONTROLS.map((row) => (
                  <tr key={row.control} className="align-top">
                    <td className="px-4 py-3.5 font-medium text-[#1E1E1E]">{row.control}</td>
                    <td className="px-4 py-3.5 text-gray-600">{row.requirement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Ruta de Adopción en 4 Pasos */}
        <section
          aria-labelledby="roadmap-heading"
          className="space-y-6 border-t border-[#E5E7EB] pt-12"
        >
          <div>
            <h2 id="roadmap-heading" className="font-heading text-2xl font-bold text-[#1E1E1E]">
              Ruta de adopción en cuatro pasos
            </h2>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-gray-600">
              Proceso estandarizado para vincular asistentes o flujos de consulta documental en las
              entidades distritales.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADOPTION_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-[#F8F9FA] p-5"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#CC0E35]">
                    {item.step}
                  </span>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-[#1E1E1E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="pt-2 text-sm text-gray-600">
            Para iniciar una mesa técnica de adopción, escribe a{" "}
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
