import { CmsComponentCodeBlock } from "@/components/ui-kit/CmsComponentCodeBlock";
import { SidebarKitUi } from "@/components/ui-kit/SidebarKitUi";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { listarComponentes } from "@/lib/actions/cms";
import type { ComponenteUI } from "@/types/cms";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Galería de Componentes y Tokens | Kit UI Bogotá — Alcaldía de Bogotá",
  description:
    "Sistema de diseño, tokens institucionales y galería de componentes accesibles publicados en el CMS de la Alcaldía de Bogotá para servicios dirigidos a la ciudadanía.",
};

const BASE_DESIGN_TOKENS = [
  {
    token: "--color-bg-main",
    value: "#FFFFFF",
    usage: "Superficie base neutra para lectura continua y formularios.",
  },
  {
    token: "--color-surface-muted",
    value: "#F8F9FA",
    usage: "Encabezados de tabla, migas de pan y áreas de navegación secundaria.",
  },
  {
    token: "--color-border",
    value: "#E5E7EB",
    usage: "Líneas divisorias finas de 1px sin sombras pesadas ni tarjetas anidadas.",
  },
  {
    token: "--color-text-main",
    value: "#1E1E1E",
    usage: "Texto editorial principal con relación de contraste WCAG 2.2 AAA.",
  },
  {
    token: "--color-primary",
    value: "#CC0E35",
    usage: "Rojo Bogotá reservado exclusivamente como acento interactivo y foco de teclado.",
  },
  {
    token: "--font-montserrat / --font-work-sans",
    value: "Montserrat · Work Sans · Monospace",
    usage: "Jerarquía tipográfica para encabezados, cuerpo editorial y contratos técnicos.",
  },
];

const FALLBACK_BASE_COMPONENTS: ComponenteUI[] = [
  {
    id: "fallback-button-bogota",
    slug: "button-bogota",
    nombre: "ButtonBogota",
    categoria: "Formularios",
    descripcion:
      "Botón institucional accesible (mínimo 44×44 px) con variantes primaria (#CC0E35), secundaria neutra y soporte de estado ocupado para trámites de la ciudadanía.",
    estado: "Publicado",
    propsTabla: [
      {
        nombre: "variant",
        tipo: '"primary" | "outline" | "ghost"',
        requerido: false,
        descripcion: "Define la jerarquía visual respetando el 90 % de superficies neutras.",
      },
      {
        nombre: "isLoading",
        tipo: "boolean",
        requerido: false,
        descripcion: "Evita radicaciones duplicadas y expone aria-busy.",
      },
      {
        nombre: "children",
        tipo: "React.ReactNode",
        requerido: true,
        descripcion: "Texto claro iniciado con verbo de acción.",
      },
    ],
    codigoTsx: `export function ButtonBogota({
  variant = "primary",
  isLoading = false,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost";
  isLoading?: boolean;
}) {
  const tone =
    variant === "primary"
      ? "bg-[#CC0E35] text-white hover:bg-[#a80b2b]"
      : "border border-[#E5E7EB] bg-white text-[#1E1E1E] hover:bg-[#F8F9FA]";
  return (
    <button
      type="button"
      disabled={props.disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={\`inline-flex min-h-[44px] items-center justify-center rounded-[5px] px-5 py-2.5 font-heading text-sm font-semibold transition-colors \${tone}\`}
      {...props}
    >
      {children}
    </button>
  );
}`,
    fechaActualizacion: "2026-11-20T14:00:00.000Z",
  },
  {
    id: "fallback-input-bogota",
    slug: "input-bogota",
    nombre: "InputBogota",
    categoria: "Formularios",
    descripcion:
      "Campo de formulario accesible con etiqueta explícita, instrucción persistente y mensaje de error accionable orientado a la ciudadanía.",
    estado: "Publicado",
    propsTabla: [
      {
        nombre: "id",
        tipo: "string",
        requerido: true,
        descripcion: "Identificador enlazado con <label htmlFor>.",
      },
      {
        nombre: "label",
        tipo: "string",
        requerido: true,
        descripcion: "Nombre claro del dato solicitado.",
      },
      {
        nombre: "errorMessage",
        tipo: "string",
        requerido: false,
        descripcion: "Indicación concreta para corregir el valor ingresado.",
      },
    ],
    codigoTsx: `export function InputBogota({
  id,
  label,
  errorMessage,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  errorMessage?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-sans text-sm font-semibold text-[#1E1E1E] dark:text-gray-50">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(errorMessage)}
        className="min-h-[44px] rounded-[5px] border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
        {...props}
      />
      {errorMessage && <p className="text-xs font-medium text-[#CC0E35] dark:text-[#F43F5E]">{errorMessage}</p>}
    </div>
  );
}`,
    fechaActualizacion: "2026-11-21T10:30:00.000Z",
  },
];

const INTERACTIVE_FOUNDATION_LINKS = [
  { label: "Paleta y Contraste", href: "/kit-ui/colores" },
  { label: "Tipografía (Montserrat / Work Sans)", href: "/kit-ui/tipografia" },
  { label: "Grilla y Espaciados", href: "/kit-ui/espaciados" },
  { label: "Playground de Botones", href: "/kit-ui/componentes/botones" },
  { label: "Playground de Inputs", href: "/kit-ui/componentes/inputs" },
  { label: "Playground de Selectores", href: "/kit-ui/componentes/dropdowns" },
];

export default async function KitUiIndexPage() {
  const cmsComponentesPublicados = await listarComponentes({ estado: "Publicado" });

  // Combinar registros publicados del CMS con fallback base si aún existen pocos documentos
  const slugsPresentes = new Set(cmsComponentesPublicados.map((c) => c.slug));
  const componentesGaleria: ComponenteUI[] =
    cmsComponentesPublicados.length >= 3
      ? cmsComponentesPublicados
      : [
          ...cmsComponentesPublicados,
          ...FALLBACK_BASE_COMPONENTS.filter((fb) => !slugsPresentes.has(fb.slug)),
        ];

  return (
    <div className="min-h-screen w-full bg-white text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      {/* Migas de pan */}
      <div className="border-b border-[#E5E7EB] bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 text-xs text-gray-600 sm:px-6 lg:px-8 dark:text-gray-400">
          <Link href="/" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1E1E1E] dark:text-gray-50">Kit UI Bogotá</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          {/* Navegación Lateral del Sistema de Diseño */}
          <SidebarKitUi />

          {/* Columna Principal de Especificación (superficies neutras, cero tarjetas anidadas) */}
          <article className="min-w-0 flex-1 space-y-12">
            <header className="border-b border-[#E5E7EB] pb-8 dark:border-gray-800">
              <p className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                Sistema de Diseño Institucional · Alcaldía de Bogotá
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl dark:text-gray-50">
                Kit UI Bogotá
              </h1>
              <p className="mt-3 max-w-3xl font-sans text-base leading-relaxed text-gray-600 dark:text-gray-400">
                Tokens cromáticos, pautas tipográficas y componentes React/TSX accesibles bajo WCAG
                2.2 AA publicados por la Alcaldía de Bogotá para construir servicios digitales
                claros y consistentes para la ciudadanía.
              </p>

              {/* Accesos directos sobrios a fundamentos y playgrounds */}
              <div className="mt-6 flex flex-wrap gap-2">
                {INTERACTIVE_FOUNDATION_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1.5 font-heading text-xs font-semibold text-[#1E1E1E] transition-colors hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </header>

            {/* 1. Tokens Base del Kit UI Bogotá */}
            <section aria-labelledby="tokens-heading" className="space-y-4">
              <div>
                <h2 id="tokens-heading" className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50">
                  1. Tokens base de diseño
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  90 % superficies neutras para lectura descansada y 10 % de acento Rojo Bogotá
                  reservado a acciones primarias e indicadores de estado activo.
                </p>
              </div>

              <ScrollReveal>
                <div
                  tabIndex={0}
                  role="region"
                  aria-labelledby="tokens-heading"
                  className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827]"
                >
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                      <th scope="col" className="w-64 px-4 py-3">
                        Token
                      </th>
                      <th scope="col" className="w-56 px-4 py-3">
                        Valor Oficial
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Aplicación en Interfaz
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-[#111827]">
                    {BASE_DESIGN_TOKENS.map((t) => (
                      <tr key={t.token} className="align-top">
                        <th
                          scope="row"
                          className="px-4 py-3 font-mono text-xs font-semibold text-[#1E1E1E] dark:text-gray-50"
                        >
                          {t.token}
                        </th>
                        <td className="px-4 py-3 font-mono text-xs text-gray-700 dark:text-gray-300">
                          <span className="inline-flex items-center gap-2">
                            {t.value.startsWith("#") && (
                              <span
                                aria-hidden="true"
                                style={{ backgroundColor: t.value }}
                                className="inline-block h-3.5 w-3.5 shrink-0 rounded-[3px] border border-gray-300 dark:border-gray-700"
                              />
                            )}
                            <span>{t.value}</span>
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                          {t.usage}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              </ScrollReveal>
            </section>

            {/* 2. Galería de Componentes Publicados desde Firestore (`componentes_ui`) */}
            <section
              aria-labelledby="cms-components-heading"
              className="space-y-8 border-t border-[#E5E7EB] pt-10 dark:border-gray-800"
            >
              <div className="space-y-3">
                <h2
                  id="cms-components-heading"
                  className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-gray-50"
                >
                  2. Componentes publicados ({componentesGaleria.length})
                </h2>
                <p className="max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  Especificaciones técnicas sincronizadas en tiempo real con la colección{" "}
                  <code className="font-mono text-xs text-[#1E1E1E] dark:text-gray-50">componentes_ui</code>. Cada
                  bloque incluye contrato de propiedades e implementación TSX lista para copiar.
                </p>

                {/* Índice rápido de anclas */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {componentesGaleria.map((comp) => (
                    <a
                      key={comp.id}
                      href={`#${comp.slug}`}
                      className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 font-mono text-xs text-[#1E1E1E] transition-colors hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
                    >
                      {comp.nombre}
                    </a>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[#E5E7EB] dark:divide-gray-800">
                {componentesGaleria.map((comp) => (
                  <ScrollReveal
                    key={comp.id}
                    className="scroll-mt-28 py-10 first:pt-2 last:pb-0"
                  >
                    <div id={comp.slug} className="space-y-5">
                    {/* Encabezado del componente */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-heading text-xl font-bold text-[#1E1E1E] dark:text-gray-50">
                          {comp.nombre}
                        </h3>
                        <span className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-sans text-xs font-medium text-gray-600 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400">
                          {comp.categoria}
                        </span>
                      </div>
                      <p className="max-w-3xl font-sans text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                        {comp.descripcion}
                      </p>
                    </div>

                    {/* Tabla limpia de Props (`propsTabla`) */}
                    <div className="space-y-2">
                      <h4 className="font-heading text-xs font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
                        Propiedades (Props)
                      </h4>
                      {comp.propsTabla.length > 0 ? (
                        <div
                          tabIndex={0}
                          role="region"
                          aria-label={`Propiedades de ${comp.nombre}`}
                          className="overflow-x-auto rounded-[6px] border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#111827]"
                        >
                          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                            <thead>
                              <tr className="border-b border-gray-200 bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50">
                                <th scope="col" className="w-44 px-4 py-2.5">
                                  Propiedad
                                </th>
                                <th scope="col" className="w-56 px-4 py-2.5">
                                  Tipo
                                </th>
                                <th scope="col" className="w-28 px-4 py-2.5">
                                  Requerido
                                </th>
                                <th scope="col" className="px-4 py-2.5">
                                  Descripción
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-[#111827]">
                              {comp.propsTabla.map((prop) => (
                                <tr key={prop.nombre} className="align-top">
                                  <th
                                    scope="row"
                                    className="px-4 py-2.5 font-mono text-xs font-semibold text-[#1E1E1E] dark:text-gray-50"
                                  >
                                    {prop.nombre}
                                  </th>
                                  <td className="px-4 py-2.5 font-mono text-xs text-gray-700 dark:text-gray-300">
                                    {prop.tipo}
                                  </td>
                                  <td className="px-4 py-2.5 text-xs">
                                    {prop.requerido ? (
                                      <span className="font-semibold text-[#CC0E35] dark:text-[#F43F5E]">Sí</span>
                                    ) : (
                                      <span className="text-gray-500 dark:text-gray-400">No</span>
                                    )}
                                  </td>
                                  <td className="px-4 py-2.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                                    {prop.descripcion}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Componente autónomo sin propiedades obligatorias externas.
                        </p>
                      )}
                    </div>

                    {/* Bloque de código TSX con botón de copiar */}
                    <div className="space-y-2">
                      <h4 className="font-heading text-xs font-bold tracking-wider text-[#1E1E1E] uppercase dark:text-gray-50">
                        Implementación TSX
                      </h4>
                      <CmsComponentCodeBlock
                        componentName={comp.nombre}
                        codigoTsx={comp.codigoTsx}
                        codigoCssOpcional={comp.codigoCssOpcional}
                      />
                    </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
