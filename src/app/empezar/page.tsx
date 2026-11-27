import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Empezar con Bogotá Stack | Alcaldía de Bogotá",
  description:
    "Ruta de adopción por perfil, habilitadores técnicos y principios obligatorios para integrar servicios digitales orientados a la ciudadanía.",
};

const ROLE_ROUTES = [
  {
    role: "Dirección y Planeación",
    goal: "Alinear los proyectos de transformación digital con el Decreto Distrital 640 de 2025 y optimizar costos mediante capacidades reutilizables.",
    linkLabel: "Ver niveles de madurez",
    href: "/guias-de-vinculacion/integracion-distrital#niveles-madurez",
  },
  {
    role: "Diseño UX/UI y Contenidos",
    goal: "Aplicar los cinco momentos de experiencia, los componentes accesibles del Kit UI y la guía de Lenguaje Claro para la ciudadanía.",
    linkLabel: "Abrir Guía de Diseño",
    href: "/guias-de-vinculacion/diseno-y-usabilidad",
  },
  {
    role: "Ingeniería y Arquitectura",
    goal: "Integrar inicio de sesión único OIDC, pasarela de pagos distritales, notificaciones y contratos OpenAPI 3.1.",
    linkLabel: "Explorar Soluciones Compartidas",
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
    <div className="min-h-screen w-full bg-white text-[#1E1E1E]">
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA]">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-[#CC0E35]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E]">Empezar</span>
        </div>
      </div>

      <main className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        <header id="sobre-bogota-stack" className="border-b border-[#E5E7EB] pb-8">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl">
            Primeros pasos con Bogotá Stack
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            Bogotá Stack reúne los lineamientos de diseño, interoperabilidad y capacidades
            compartidas de la Alcaldía de Bogotá para unificar la experiencia digital de la
            ciudadanía y reducir tiempos de implementación en las entidades.
          </p>
        </header>

        {/* Rutas por Perfil (Grilla limpia sin scroll horizontal) */}
        <section id="rutas-adopcion" aria-labelledby="perfiles-heading" className="space-y-5">
          <div>
            <h2 id="perfiles-heading" className="font-heading text-2xl font-bold text-[#1E1E1E]">
              Rutas de adopción según tu rol
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Selecciona el punto de entrada correspondiente a la responsabilidad de tu equipo.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ROLE_ROUTES.map((item) => (
              <div
                key={item.role}
                className="flex flex-col justify-between rounded-[8px] border border-[#E5E7EB] bg-white p-5"
              >
                <div>
                  <h3 className="font-heading text-base font-bold text-[#1E1E1E]">{item.role}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.goal}</p>
                </div>
                <div className="mt-5 border-t border-[#E5E7EB] pt-3">
                  <Link
                    href={item.href}
                    className="font-heading text-xs font-semibold text-[#CC0E35] hover:underline"
                  >
                    {item.linkLabel} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Principios Obligatorios */}
        <section
          id="principios-mandatorios"
          aria-labelledby="principios-heading"
          className="space-y-5 border-t border-[#E5E7EB] pt-10"
        >
          <div>
            <h2 id="principios-heading" className="font-heading text-2xl font-bold text-[#1E1E1E]">
              Principios obligatorios de integración
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Criterios transversales exigidos a todo servicio digital vinculado al Portal
              Transaccional.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MANDATORY_PRINCIPLES.map((p) => (
              <div key={p.code} className="rounded-[8px] border border-[#E5E7EB] bg-white p-5">
                <span className="font-mono text-xs font-semibold text-gray-500">
                  Principio {p.code}
                </span>
                <h3 className="mt-1 font-heading text-base font-bold text-[#1E1E1E]">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.detail}</p>
              </div>
            ))}
          </div>

          <p className="pt-2 text-sm text-gray-600">
            ¿Requieres acompañamiento para iniciar la vinculación de tu entidad? Escribe a{" "}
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
