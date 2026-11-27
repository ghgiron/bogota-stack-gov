import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Empezar con Bogotá Stack | Alcaldía de Bogotá",
  description:
    "Ruta de adopción por perfil, habilitadores técnicos y principios obligatorios para integrar servicios digitales orientados a la ciudadanía.",
};

const ROLE_ROUTES = [
  {
    role: "Toma de decisiones",
    goal: "Integrar lineamientos y recursos para la transformación digital de la Alcaldía de Bogotá, optimizando costos mediante capacidades reutilizables.",
    linkLabel: "Conocer más",
    href: "/guias-de-vinculacion/integracion-distrital#niveles-madurez",
  },
  {
    role: "Diseño UX/UI y Contenidos",
    goal: "Aplicar los cinco momentos de experiencia, los componentes accesibles del Kit UI y la guía de Lenguaje Claro para la ciudadanía.",
    linkLabel: "Conocer más",
    href: "/guias-de-vinculacion/diseno-y-usabilidad",
  },
  {
    role: "Ingeniería y Arquitectura",
    goal: "Integrar trámites y servicios, autenticación descentralizada, APIs y Building Blocks distritales.",
    linkLabel: "Conocer más",
    href: "/soluciones-compartidas",
  },
];

const MANDATORY_PRINCIPLES = [
  {
    code: "01",
    name: "La información viaja, no la ciudadanía",
    detail:
      "Ningún trámite solicita certificados o datos que otra entidad distrital ya posea; la validación ocurre automáticamente entre sistemas.",
  },
  {
    code: "02",
    name: "Orientación clara y recuperación ante errores",
    detail:
      "Ante cualquier validación fallida se informa qué ocurrió, cómo resolverlo y se preserva el avance diligenciado.",
  },
  {
    code: "03",
    name: "Trazabilidad completa de la solicitud",
    detail:
      "La ciudadanía conoce en todo momento el número de radicado, la etapa actual del trámite y la fecha estimada de respuesta.",
  },
];

export default function EmpezarPage() {
  return (
    <div className="min-h-screen w-full max-w-full bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      <div className="w-full border-b border-[#E5E7EB] bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8 dark:text-gray-400">
          <Link href="/" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E] dark:text-gray-50">Empezar</span>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        <header
          id="sobre-bogota-stack"
          className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800"
        >
          <h1 className="font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
            Primeros pasos con Bogotá Stack
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Bogotá Stack reúne los lineamientos de diseño, interoperabilidad y capacidades
            compartidas de la Alcaldía de Bogotá para unificar la experiencia digital de la
            ciudadanía y reducir tiempos de implementación en las entidades.
          </p>
        </header>

        {/* Rutas por Perfil */}
        <section id="rutas-adopcion" aria-labelledby="perfiles-heading" className="space-y-5">
          <ScrollReveal>
            <h2
              id="perfiles-heading"
              className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50"
            >
              Rutas de adopción según tu rol
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Selecciona el punto de entrada correspondiente a la responsabilidad de tu equipo.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ROLE_ROUTES.map((item, idx) => (
              <ScrollReveal key={item.role} delayMs={idx * 65} className="flex">
                <div className="flex w-full min-w-0 flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-5 dark:border-gray-800 dark:bg-[#111827]">
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">
                      {item.role}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {item.goal}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#E5E7EB] pt-3 dark:border-gray-800">
                    <Link
                      href={item.href}
                      className="font-heading text-xs font-semibold text-[#CC0E35] hover:underline dark:text-[#F43F5E]"
                    >
                      {item.linkLabel} →
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Principios Obligatorios */}
        <section
          id="principios-mandatorios"
          aria-labelledby="principios-heading"
          className="space-y-5 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
        >
          <ScrollReveal>
            <h2
              id="principios-heading"
              className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50"
            >
              Principios obligatorios de integración
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Criterios transversales exigidos a todo servicio digital vinculado al Portal
              Transaccional.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MANDATORY_PRINCIPLES.map((p, idx) => (
              <ScrollReveal key={p.code} delayMs={idx * 65} className="flex">
                <div className="w-full min-w-0 rounded-[8px] border border-[#E5E7EB] bg-white p-5 dark:border-gray-800 dark:bg-[#111827]">
                  <span className="font-mono text-xs font-semibold text-gray-500 dark:text-gray-400">
                    Principio {p.code}
                  </span>
                  <h3 className="mt-1 font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {p.detail}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delayMs={80}>
            <p className="pt-2 text-sm text-gray-600 dark:text-gray-400">
              ¿Requieres acompañamiento para iniciar la vinculación de tu entidad? Escribe a{" "}
              <a
                href="mailto:bogotastack@alcaldiabogota.gov.co"
                className="break-all font-medium text-[#CC0E35] underline dark:text-[#F43F5E]"
              >
                bogotastack@alcaldiabogota.gov.co
              </a>
              .
            </p>
          </ScrollReveal>
        </section>
      </div>
    </div>
  );
}
