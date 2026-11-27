import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bogotá Stack | Estándar de Diseño e Interoperabilidad Distrital",
  description:
    "Arquitectura compartida, sistema de diseño y lineamientos técnicos de la Alcaldía de Bogotá para servicios digitales dirigidos a la ciudadanía.",
};

const ROLE_PROFILES = [
  {
    title: "Estrategia y toma de decisiones",
    subtitle: "Gobernanza, priorización y alineación institucional",
    points: [
      "Niveles de madurez y modelo de integración al Portal Transaccional.",
      "Índice de Adopción e Integración (IAI) para medir el avance de cada entidad.",
      "Reutilización de capacidades compartidas para optimizar presupuesto y tiempos.",
    ],
    cta: "Consultar guía de integración",
    href: "/guias-de-vinculacion/integracion-distrital",
  },
  {
    title: "Diseño UX/UI y Redacción",
    subtitle: "Experiencia coherente, accesible y en Lenguaje Claro",
    points: [
      "Cinco momentos de experiencia centrados en las necesidades de la ciudadanía.",
      "Tokens y componentes accesibles WCAG 2.2 AA listos en el Kit UI.",
      "Reglas de Lenguaje Claro y formularios bajo el principio de una sola vez.",
    ],
    cta: "Explorar diseño y Kit UI",
    href: "/guias-de-vinculacion/diseno-y-usabilidad",
  },
  {
    title: "Desarrollo e Implementación",
    subtitle: "Integración segura, interoperable y basada en estándares",
    points: [
      "Autenticación federada OIDC + PKCE y Credenciales Verificables W3C.",
      "Integración vía API REST con pagos distritales, notificaciones y firma digital.",
      "Contratos OpenAPI 3.1 y lineamientos técnicos de interoperabilidad.",
    ],
    cta: "Ver soluciones compartidas",
    href: "/soluciones-compartidas",
  },
];

const CORE_MODULES = [
  {
    title: "Guías de Vinculación",
    description:
      "Lineamientos de vinculación al Portal Transaccional, niveles de madurez y repositorio normativo vigente.",
    href: "/guias-de-vinculacion",
    cta: "Consultar guías",
  },
  {
    title: "Soluciones Compartidas",
    description:
      "Capacidades transversales listas para integrar mediante API REST: pagos distritales, notificaciones, firma digital e identidad.",
    href: "/soluciones-compartidas",
    cta: "Explorar soluciones",
  },
  {
    title: "Kit UI",
    description:
      "Sistema de diseño institucional con tokens cromáticos, tipografía accesible y componentes listos para producción.",
    href: "/kit-ui",
    cta: "Abrir Kit UI",
  },
  {
    title: "IA Distrital",
    description:
      "Arquitectura de recuperación sobre fuentes oficiales, gobernanza de datos bajo Ley 1581 y ruta de adopción institucional.",
    href: "/ia-distrital",
    cta: "Conocer arquitectura",
  },
];

const DISTRICT_METRICS = [
  {
    value: "40+",
    title: "Entidades Distritales",
    label: "Articuladas bajo estándares comunes de arquitectura, diseño e interoperabilidad.",
  },
  {
    value: "1.326",
    title: "Trámites y servicios",
    label: "Catalogados para simplificar la atención digital dirigida a la ciudadanía.",
  },
  {
    value: "34",
    title: "Acuerdos de interoperabilidad",
    label: "Habilitados para el intercambio seguro de información entre entidades.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#1E1E1E]">
      {/* 1. Hero Editorial Limpio */}
      <section className="border-b border-[#E5E7EB] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-5xl sm:leading-[1.12]">
            Estándar de diseño e interoperabilidad para los servicios digitales de Bogotá
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Guías técnicas, capacidades compartidas y componentes accesibles de la Alcaldía de
            Bogotá para construir trámites coherentes centrados en la ciudadanía.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/empezar"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[5px] bg-[#CC0E35] px-6 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#A60B2B]"
            >
              Empezar integración
            </Link>
            <Link
              href="/kit-ui"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[5px] border border-[#E5E7EB] bg-white px-6 py-2.5 font-heading text-sm font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA]"
            >
              Explorar Kit UI
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Bloque "Diseña, Construye e Integra" (Rutas por perfil) */}
      <section
        aria-labelledby="rutas-por-perfil"
        className="border-b border-[#E5E7EB] bg-[#F8F9FA] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-[#E5E7EB] pb-4">
            <h2 id="rutas-por-perfil" className="font-heading text-2xl font-bold text-[#1E1E1E]">
              Diseña, Construye e Integra
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-gray-600">
              Selecciona la ruta de trabajo según el rol de tu equipo en la Alcaldía de Bogotá para
              adoptar Bogotá Stack en cada fase del ciclo de vida del servicio.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ROLE_PROFILES.map((profile) => (
              <div
                key={profile.title}
                className="flex flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-6"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#1E1E1E]">{profile.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">{profile.subtitle}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-[#E5E7EB] pt-4 text-sm leading-relaxed text-gray-600">
                    {profile.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E1E1E]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#E5E7EB] pt-4">
                  <Link
                    href={profile.href}
                    className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#CC0E35] hover:underline"
                  >
                    <span>{profile.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Módulos Principales (Grilla 2x2 Limpia) */}
      <section
        aria-labelledby="modulos-principales"
        className="border-b border-[#E5E7EB] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-[#E5E7EB] pb-4">
            <h2 id="modulos-principales" className="font-heading text-2xl font-bold text-[#1E1E1E]">
              Módulos del ecosistema
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Documentación técnica, bloques reutilizables y activos de interfaz de la Alcaldía de
              Bogotá.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_MODULES.map((mod) => (
              <div
                key={mod.href}
                className="flex flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-6 transition-colors hover:border-gray-300"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#1E1E1E]">{mod.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={mod.href}
                    className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#CC0E35] hover:underline"
                  >
                    <span>{mod.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bloque Institucional: Diseñado para las entidades distritales de Bogotá */}
      <section
        aria-labelledby="entidades-distritales"
        className="bg-[#F8F9FA] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-wide text-[#CC0E35] uppercase">
              Alcaldía de Bogotá
            </p>
            <h2
              id="entidades-distritales"
              className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl"
            >
              Diseñado para las entidades distritales de Bogotá
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              Bogotá Stack consolida en una sola base técnica los estándares de diseño,
              interoperabilidad y servicios compartidos de la Alcaldía de Bogotá, evitando desarrollos
              duplicados y garantizando una atención digital simple, transparente y consistente para
              toda la ciudadanía.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#E5E7EB] rounded-[8px] border border-[#E5E7EB] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {DISTRICT_METRICS.map((metric) => (
              <div key={metric.title} className="p-6">
                <p className="font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 font-heading text-sm font-semibold text-[#1E1E1E]">
                  {metric.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-gray-600">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
