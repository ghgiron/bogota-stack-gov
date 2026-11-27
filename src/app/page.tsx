import { HeroAnimatedTitle } from "@/components/home/HeroAnimatedTitle";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bogotá Stack | Biblioteca de Recursos y Documentación Técnica",
  description:
    "Biblioteca de recursos, documentación estratégica y técnica de la Alcaldía de Bogotá para servicios digitales dirigidos a la ciudadanía.",
};

const ROLE_PROFILES = [
  {
    title: "Estrategia y toma de decisiones",
    subtitle: "Gobernanza, priorización y alineación institucional",
    points: [
      "Guías de vinculación al Portal Transaccional y normatividad.",
      "Guías y herramientas de interoperabilidad para la integración de sistemas distritales.",
    ],
    cta: "Consultar guía de integración",
    href: "/guias-de-vinculacion/integracion-distrital",
  },
  {
    title: "Diseño UX/UI, lenguaje claro",
    subtitle: "Experiencia coherente, accesible y en Lenguaje Claro",
    points: [
      "Cinco momentos de experiencia en trámites transaccionales.",
      "Tokens y componentes accesibles listos en el Kit UI.",
      "Pautas de redacción y lenguaje claro para trámites distritales.",
    ],
    cta: "Explorar diseño y Kit UI",
    href: "/guias-de-vinculacion/diseno-y-usabilidad",
  },
  {
    title: "Desarrollo e Implementación",
    subtitle: "Integración segura, interoperable y basada en estándares",
    points: [
      "Autenticación descentralizada con credenciales verificables y federada.",
      "Building Blocks transversales: pagos, mensajería y consentimiento.",
      "SDK de Interoperabilidad para el intercambio seguro entre entidades.",
    ],
    cta: "Ver Soluciones Compartidas",
    href: "/soluciones-compartidas",
  },
];

const CORE_MODULES = [
  {
    title: "Guías de vinculación y uso",
    description:
      "Guías para la vinculación al Portal Transaccional, normatividad y herramientas para la integración de trámites, servicios y sistemas distritales.",
    href: "/guias-de-vinculacion",
    cta: "Consultar guías",
  },
  {
    title: "Soluciones Compartidas",
    description:
      "SDK de Interoperabilidad, Building Blocks y Autenticación (descentralizada con credenciales verificables y federada).",
    href: "/soluciones-compartidas",
    cta: "Explorar soluciones",
  },
  {
    title: "Kit UI",
    description:
      "Sistema de diseño institucional con tokens de diseño, tipografía accesible y componentes listos para usar.",
    href: "/kit-ui",
    cta: "Abrir Kit UI",
  },
  {
    title: "IA Distrital",
    description:
      "Casos de uso de Inteligencia Artificial con gobernanza de datos en la Alcaldía de Bogotá.",
    href: "/ia-distrital",
    cta: "Conocer arquitectura",
  },
];

const DISTRICT_METRICS = [
  {
    value: "23+",
    title: "Entidades Distritales",
    label: "Articuladas bajo estándares comunes de arquitectura, diseño e interoperabilidad.",
  },
  {
    value: "1.326",
    title: "Trámites y servicios",
    label: "Catalogados para simplificar la atención dirigida a la ciudadanía.",
  },
  {
    value: "24",
    title: "Acuerdos de interoperabilidad",
    label: "Habilitados para el intercambio seguro de información entre entidades.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full max-w-full flex-col bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      {/* 1. Hero Editorial Limpio con Título Animado y Palabras Rotativas */}
      <section className="w-full border-b border-[#E5E7EB] bg-white py-14 sm:py-24 dark:border-gray-800 dark:bg-[#0B0F17]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <HeroAnimatedTitle />

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-400">
            Biblioteca de recursos, documentación estratégica y técnica de la Alcaldía de Bogotá
            con Soluciones Compartidas y componentes accesibles para construir trámites coherentes
            centrados en la ciudadanía.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/empezar"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[5px] bg-[#CC0E35] px-6 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#A60B2B] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
            >
              Empezar
            </Link>
            <Link
              href="/soluciones-compartidas#building-blocks"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[5px] border border-[#E5E7EB] bg-white px-6 py-2.5 font-heading text-sm font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
            >
              Building Blocks
            </Link>
            <Link
              href="/soluciones-compartidas#sdk"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[5px] border border-[#E5E7EB] bg-white px-6 py-2.5 font-heading text-sm font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
            >
              SDK de Interoperabilidad
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Bloque "Estándar de diseño e interoperabilidad" (Rutas por perfil) */}
      <section
        aria-labelledby="rutas-por-perfil"
        className="w-full border-b border-[#E5E7EB] bg-[#F8F9FA] py-16 sm:py-20 dark:border-gray-800 dark:bg-[#0F1623]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 border-b border-[#E5E7EB] pb-4 dark:border-gray-800">
            <h2
              id="rutas-por-perfil"
              className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50"
            >
              Estándar de diseño e interoperabilidad
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Selecciona la ruta de trabajo según el rol de tu equipo.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ROLE_PROFILES.map((profile, idx) => (
              <ScrollReveal key={profile.title} delayMs={idx * 70} className="flex">
                <div className="flex w-full min-w-0 flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-6 dark:border-gray-800 dark:bg-[#111827]">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
                      {profile.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                      {profile.subtitle}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#E5E7EB] pt-4 text-sm leading-relaxed text-gray-600 dark:border-gray-800 dark:text-gray-300">
                      {profile.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E1E1E] dark:bg-gray-400"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[#E5E7EB] pt-4 dark:border-gray-800">
                    <Link
                      href={profile.href}
                      className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#CC0E35] hover:underline dark:text-[#F43F5E]"
                    >
                      <span>{profile.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Módulos Principales (Grilla 2x2 Limpia) */}
      <section
        aria-labelledby="modulos-principales"
        className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-20 dark:border-gray-800 dark:bg-[#0B0F17]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 border-b border-[#E5E7EB] pb-4 dark:border-gray-800">
            <h2
              id="modulos-principales"
              className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50"
            >
              Guías y documentación técnica
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_MODULES.map((mod, idx) => (
              <ScrollReveal key={mod.href} delayMs={idx * 60} className="flex">
                <div className="flex w-full min-w-0 flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-6 transition-colors hover:border-gray-300 dark:border-gray-800 dark:bg-[#111827] dark:hover:border-gray-700">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">
                      {mod.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href={mod.href}
                      className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#CC0E35] hover:underline dark:text-[#F43F5E]"
                    >
                      <span>{mod.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bloque Institucional: Diseñado para las entidades distritales de Bogotá */}
      <section
        aria-labelledby="entidades-distritales"
        className="w-full bg-[#F8F9FA] py-16 sm:py-20 dark:bg-[#0F1623]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-wide text-[#CC0E35] uppercase dark:text-[#F43F5E]">
              Alcaldía de Bogotá
            </p>
            <h2
              id="entidades-distritales"
              className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl dark:text-gray-50"
            >
              Diseñado para las entidades distritales de Bogotá
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base dark:text-gray-400">
              Bogotá Stack consolida en una sola base técnica los estándares de diseño,
              interoperabilidad y servicios compartidos de la Alcaldía de Bogotá, evitando desarrollos
              duplicados y garantizando una atención digital simple, transparente y consistente para
              toda la ciudadanía.
            </p>
          </ScrollReveal>

          <ScrollReveal delayMs={80} className="mt-10">
            <div className="grid grid-cols-1 divide-y divide-[#E5E7EB] rounded-[8px] border border-[#E5E7EB] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-gray-800 dark:border-gray-800 dark:bg-[#111827]">
              {DISTRICT_METRICS.map((metric) => (
                <div key={metric.title} className="min-w-0 p-6">
                  <p className="font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] tabular-nums dark:text-gray-50">
                    {metric.value}
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-[#1E1E1E] dark:text-gray-100">
                    {metric.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
