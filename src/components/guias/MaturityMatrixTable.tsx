"use client";

import { useEffect, useId, useRef, useState } from "react";

export interface MaturityLevelSpec {
  id: string;
  tabLabel: string;
  level: string;
  name: string;
  summary: string;
  dimensions: {
    label: string;
    value: string;
  }[];
}

const MATURITY_LEVELS: MaturityLevelSpec[] = [
  {
    id: "nivel-1",
    tabLabel: "Nivel 1: Electrónica",
    level: "Nivel 1",
    name: "Electrónica",
    summary:
      "Publicación clara de información del trámite en línea sin exigir registro previo a la ciudadanía.",
    dimensions: [
      {
        label: "Intercambio de Datos",
        value: "Consulta informativa unidireccional con ficha pública actualizada.",
      },
      {
        label: "Arquitectura",
        value: "Publicación independiente sin consumo de Soluciones Compartidas.",
      },
      {
        label: "Autenticación y Seguridad",
        value: "Acceso público abierto o llave de aplicación para consultas básicas.",
      },
      {
        label: "Interacción de Procesos",
        value: "Procesos informativos y radicación asistida o parcialmente manual.",
      },
      {
        label: "Gobernanza / SLA",
        value: "Responsabilidad operativa exclusiva de la entidad publicadora.",
      },
    ],
  },
  {
    id: "nivel-2",
    tabLabel: "Nivel 2: Interoperable",
    level: "Nivel 2",
    name: "Interoperable",
    summary:
      "Nivel mínimo de homologación en el Portal Transaccional con consumo de APIs estándar y sesión única.",
    dimensions: [
      {
        label: "Intercambio de Datos",
        value: "Lectura y escritura estructurada de datos entre sistemas distritales.",
      },
      {
        label: "Arquitectura",
        value: "Servicios web y APIs RESTful documentadas bajo OpenAPI 3.1.",
      },
      {
        label: "Autenticación y Seguridad",
        value: "Inicio de sesión federado OAuth 2.0 / OIDC con trazabilidad de acceso.",
      },
      {
        label: "Interacción de Procesos",
        value: "Invocación controlada punto a punto y formularios digitales validados.",
      },
      {
        label: "Gobernanza / SLA",
        value: "Responsabilidad compartida básica con acuerdos de servicio entre entidades.",
      },
    ],
  },
  {
    id: "nivel-3",
    tabLabel: "Nivel 3: Automatizada",
    level: "Nivel 3",
    name: "Automatizada",
    summary:
      "Trámites de alto impacto con principio de una sola vez, pagos distritales integrados y sincronización en vivo.",
    dimensions: [
      {
        label: "Intercambio de Datos",
        value: "Sincronización continua de estados y validaciones automáticas entre entidades.",
      },
      {
        label: "Arquitectura",
        value: "API Gateway distrital, arquitectura orientada a eventos y bus de integración.",
      },
      {
        label: "Autenticación y Seguridad",
        value: "Autenticación única federada OIDC + PKCE, mTLS y control de acceso por roles.",
      },
      {
        label: "Interacción de Procesos",
        value: "Orquestación distribuida bajo el principio de una sola vez (cero fotocopias).",
      },
      {
        label: "Gobernanza / SLA",
        value: "Responsabilidad compartida con acuerdos de disponibilidad del 99.9%.",
      },
    ],
  },
  {
    id: "nivel-4",
    tabLabel: "Nivel 4: Proactiva",
    level: "Nivel 4",
    name: "Proactiva",
    summary:
      "Servicios anticipatorios que operan sobre credenciales verificables y soluciones transversales reutilizables.",
    dimensions: [
      {
        label: "Intercambio de Datos",
        value: "Servicios proactivos en tiempo real con depósito automático en Carpeta de la Ciudadanía.",
      },
      {
        label: "Arquitectura",
        value: "Soluciones Compartidas de la Alcaldía de Bogotá y micro-frontends desacoplados.",
      },
      {
        label: "Autenticación y Seguridad",
        value: "Credenciales Verificables W3C en Billetera Digital con divulgación selectiva.",
      },
      {
        label: "Interacción de Procesos",
        value: "Atención continua y anticipatoria centrada en los eventos de vida de la ciudadanía.",
      },
      {
        label: "Gobernanza / SLA",
        value: "Operación conjunta y monitoreo continuo coordinado por la Alcaldía de Bogotá.",
      },
    ],
  },
];

export default function MaturityMatrixTable() {
  const [selectedIndex, setSelectedIndex] = useState<number>(1);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Sincronizar pestaña activa cuando el navegador revela un panel oculto con "Find in page" (beforematch)
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      const onBeforeMatch = () => setSelectedIndex(idx);
      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", onBeforeMatch));
    });
    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const selectTab = (index: number, moveFocus = false) => {
    setSelectedIndex(index);
    const target = tabRefs.current[index];
    if (target) {
      if (moveFocus) target.focus();
      target.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = MATURITY_LEVELS.length;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab((index + 1) % total, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab((index - 1 + total) % total, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(total - 1, true);
    }
  };

  return (
    <div className="w-full space-y-4">
      <div className="rounded-[8px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]">
        {/* Lista de pestañas en una sola fila con desplazamiento suave si falta espacio */}
        <div
          role="tablist"
          aria-label="Niveles de Madurez Distrital"
          {...({ focusgroup: "tablist nomemory" } as React.HTMLAttributes<HTMLDivElement>)}
          className="no-scrollbar flex overflow-x-auto border-b border-[#E5E7EB] bg-[#F8F9FA] px-2 dark:border-gray-800 dark:bg-[#111827]"
        >
          {MATURITY_LEVELS.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            const tabId = `${baseId}-tab-${item.id}`;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                {...(isSelected
                  ? ({ focusgroupstart: "" } as React.ButtonHTMLAttributes<HTMLButtonElement>)
                  : {})}
                onClick={() => selectTab(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`bogota-tab min-h-[44px] flex-none whitespace-nowrap px-4 py-3 font-heading text-xs sm:text-sm transition-colors ${
                  isSelected ? "text-[#CC0E35] dark:text-[#F43F5E]" : "text-gray-600 hover:text-[#1E1E1E] dark:text-gray-400 dark:hover:text-gray-50"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Paneles de contenido: sin padding/borde/gap en el propio tabpanel por compatibilidad con hidden="until-found" */}
        <div>
          {MATURITY_LEVELS.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            const tabId = `${baseId}-tab-${item.id}`;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  panelRefs.current[idx] = el;
                }}
                role="tabpanel"
                aria-labelledby={tabId}
                tabIndex={isSelected ? 0 : undefined}
                hidden={!isSelected ? ("until-found" as unknown as boolean) : undefined}
              >
                <div className="p-5 sm:p-6">
                  <div className="border-b border-[#E5E7EB] pb-4 dark:border-gray-800">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                        {item.level}
                      </span>
                      <span aria-hidden="true" className="text-gray-300">
                        ·
                      </span>
                      <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-gray-50">{item.name}</h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{item.summary}</p>
                  </div>

                  {/* Ficha limpia de 2 columnas con las 5 dimensiones */}
                  <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {item.dimensions.map((dim, dIdx) => (
                      <div
                        key={dim.label}
                        className={`rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 dark:border-gray-800 dark:bg-[#111827] ${
                          dIdx === item.dimensions.length - 1 ? "sm:col-span-2" : ""
                        }`}
                      >
                        <dt className="font-heading text-xs font-bold tracking-wide text-[#1E1E1E] uppercase dark:text-gray-50">
                          {dim.label}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                          {dim.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="border-l-2 border-[#CC0E35] bg-[#F8F9FA] py-3 pr-4 pl-4 text-xs leading-relaxed text-gray-600 dark:border-[#F43F5E] dark:bg-[#111827] dark:text-gray-400">
        <strong className="font-semibold text-[#1E1E1E] dark:text-gray-50">Nivel mínimo distrital:</strong> Las
        entidades de la Alcaldía de Bogotá deben alcanzar al menos <strong>Nivel 2</strong> para
        homologación, y <strong>Nivel 3 o 4</strong> para trámites de alto impacto dirigidos a la
        ciudadanía (Decreto Distrital 640 de 2025).
      </p>
    </div>
  );
}
