"use client";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Compass,
  Layers,
  type LucideIcon,
  Rocket,
  Users,
} from "lucide-react";
import type React from "react";
import { useState } from "react";

export interface IntegracionDiagramProps {
  title?: string;
  caption?: string;
}

/* ========================================================================== */
/* 1. DIAGRAMA INTERACTIVO: FASES DEL CICLO DE INTEGRACIÓN (FASES 0 A 5)      */
/* ========================================================================== */

interface CyclePhase {
  fase: string;
  nombre: string;
  proposito: string;
  criteriosSalida: string[];
  participantes: string;
  icon: LucideIcon;
}

const CYCLE_PHASES: CyclePhase[] = [
  {
    fase: "0",
    nombre: "Priorización",
    proposito:
      "Cruce de información entre los equipos de trámites y experiencia ciudadana digital.",
    criteriosSalida: [
      "Entidades y trámites de alto impacto priorizados para acompañamiento en clínica de trámites e integración al portal.",
    ],
    participantes:
      "Equipos internos de trámites, equipo de experiencia ciudadana digital, equipo de acompañamiento técnico de integración.",
    icon: Compass,
  },
  {
    fase: "1",
    nombre: "Sensibilización",
    proposito: "Alinear a la entidad con el modelo del Portal y su alcance.",
    criteriosSalida: [
      "Sesión de sensibilización ejecutada con la entidad.",
      "Interlocutores técnico y jurídico identificados.",
      "Oferta (trámite, OPA, servicio, CAIP) candidatos priorizados, con código SUIT cuando aplica.",
      "Equipo técnico de integración conformado (OTIC, negocio y jurídico).",
    ],
    participantes:
      "Entidades distritales (secretarios(as), Directores(as) o máximos responsables); Jefes(as) de Servicio a la Ciudadanía y responsables de transformación digital; convoca Secretaría General – Subsecretaría de Servicio a la Ciudadanía y DSDSC.",
    icon: Users,
  },
  {
    fase: "2",
    nombre: "Levantamiento",
    proposito: "Entender el trámite y su soporte tecnológico actual.",
    criteriosSalida: [
      "Cuestionario técnico diligenciado.",
      "Revisión de aspectos como lenguaje claro y/o posibilidades de racionalización de pasos conforme a las guías existentes.",
      "Pasos funcionales documentados, incluida la aplicabilidad del paso de prerrequisitos.",
      "Inventario de servicios y catálogos levantado y modelo de autenticación identificado.",
      "Flujos y mockups iniciales validados contra el KIT UI y criterios UX dispuestos en la biblioteca del proyecto.",
      "Building Blocks candidatos identificados, información técnica recibida y trámite aprobado por la entidad.",
      "Historia de usuario creada y aprobada, con su lista de entregables.",
    ],
    participantes:
      "Jefes(as) de Servicio a la Ciudadanía, líderes funcionales y responsables de transformación digital de la entidad; OTIC y arquitectos empresariales.",
    icon: ClipboardCheck,
  },
  {
    fase: "3",
    nombre: "Desarrollo",
    proposito: "Construir y probar internamente la integración bajo el estándar del Portal.",
    criteriosSalida: [
      "Trámite del acuerdo de interoperabilidad y su anexo técnico iniciado, en paralelo al desarrollo, con participación multidisciplinaria (jurídica, OTIC, servicio al ciudadano, planeación).",
      "Pruebas de QA realizadas y documentadas.",
      "Integración construida, documentada y validada técnicamente en ambiente de pruebas.",
    ],
    participantes:
      "OTIC para revisión de avances y alineación de definiciones; equipo de integración y desarrollo (desarrolladores, QA, analistas, líderes de equipo); equipos de UX, diseño de servicios, accesibilidad y lenguaje claro.",
    icon: Code2,
  },
  {
    fase: "4",
    nombre: "Pruebas con la entidad",
    proposito:
      "Validar de extremo a extremo con datos reales de prueba y realizar espacios de validación con ciudadanos o usuarios representativos, previo a la puesta en producción, para evaluar la comprensión, la facilidad de uso y la experiencia durante la realización del trámite.",
    criteriosSalida: [
      "Flujo completo recorrido de extremo a extremo.",
      "Resultados de la validación con usuarios documentados y ajustes incorporados.",
      "Catálogos validados con datos reales de prueba.",
      "Casos de error controlados.",
    ],
    participantes:
      "Equipo de integración y desarrollo y equipos UX; jefes(as) de Servicio a la Ciudadanía como validadores funcionales.",
    icon: CheckCircle2,
  },
  {
    fase: "5",
    nombre: "Producción",
    proposito:
      "Disponer el trámite a la ciudadanía, una vez autorizada su puesta en producción, condicionada al cumplimiento y aprobación de los criterios mínimos de integración y de las pruebas funcionales y técnicas.",
    criteriosSalida: [
      "Acuerdo de interoperabilidad y anexo técnico de intercambio de datos suscritos.",
      "Observabilidad activa y plan de soporte definido.",
      "Puesta en producción aprobada por la SGAMB y despliegue en ambiente de producción.",
      "Campaña de comunicación entre la SSC y la entidad integrada (transferencia de conocimiento, divulgación y orientación para la ciudadanía).",
    ],
    participantes:
      "Secretarios(as)/directores(as) de la entidad (suscripción de acuerdos); OTIC; Secretaría General – Subsecretaría de Servicio a la Ciudadanía y DSDSC; Equipo de integración y desarrollo; equipo de comunicaciones.",
    icon: Rocket,
  },
];

export const DiagramaCicloIntegracion: React.FC<IntegracionDiagramProps> = ({
  title = "Fases del ciclo de integración",
  caption,
}) => {
  const [selectedFase, setSelectedFase] = useState<string>("0");
  const active = CYCLE_PHASES.find((p) => p.fase === selectedFase) || CYCLE_PHASES[0];
  const ActiveIcon = active.icon;

  return (
    <figure
      aria-label={title}
      className="w-full max-w-full rounded-[6px] border border-[#E5E7EB] bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-[#111827]"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading text-base font-bold text-[#1E1E1E] sm:text-lg dark:text-gray-50">
          {title}
        </h3>
        <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
          Selecciona una fase para inspeccionar su alcance
        </span>
      </div>

      {/* Selector de fases en grilla responsiva sin recortes ni scroll oculto */}
      <div
        role="group"
        aria-label="Selector de fases del ciclo de integración"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
      >
        {CYCLE_PHASES.map((phase, idx) => {
          const isActive = phase.fase === active.fase;
          const Icon = phase.icon;
          return (
            <button
              key={phase.fase}
              type="button"
              onClick={() => setSelectedFase(phase.fase)}
              aria-pressed={isActive}
              className={`group relative flex min-h-[76px] flex-col justify-between rounded-[6px] border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC0E35] ${
                isActive
                  ? "border-[#CC0E35] bg-[#CC0E35]/5 text-[#1E1E1E] dark:border-[#F43F5E] dark:bg-[#F43F5E]/10 dark:text-gray-50"
                  : "border-[#E5E7EB] bg-[#F8F9FA] text-gray-700 hover:border-gray-400 dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-300 dark:hover:border-gray-600"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`font-mono text-[11px] font-bold ${
                    isActive
                      ? "text-[#CC0E35] dark:text-[#F43F5E]"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  FASE {phase.fase}
                </span>
                <Icon
                  className={`h-3.5 w-3.5 ${
                    isActive
                      ? "text-[#CC0E35] dark:text-[#F43F5E]"
                      : "text-gray-400 dark:text-gray-500"
                  }`}
                  aria-hidden={true}
                />
              </div>
              <span className="mt-1.5 font-heading text-xs font-semibold leading-snug">
                {phase.nombre}
              </span>
              {idx < CYCLE_PHASES.length - 1 && (
                <ArrowRight
                  className="pointer-events-none absolute -right-2 top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 text-gray-300 lg:block dark:text-gray-700"
                  aria-hidden={true}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Panel de detalle de la fase seleccionada */}
      <div
        aria-live="polite"
        className="mt-5 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 sm:p-5 dark:border-gray-800 dark:bg-[#0B0F17]"
      >
        <div className="flex flex-wrap items-center gap-2.5 border-b border-[#E5E7EB] pb-3 dark:border-gray-800">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[5px] bg-[#CC0E35] text-white dark:bg-[#F43F5E]">
            <ActiveIcon className="h-4 w-4" aria-hidden={true} />
          </span>
          <div>
            <p className="font-mono text-[11px] font-semibold text-[#CC0E35] uppercase dark:text-[#F43F5E]">
              Fase {active.fase}
            </p>
            <h4 className="font-heading text-sm font-bold text-[#1E1E1E] sm:text-base dark:text-gray-50">
              {active.nombre}
            </h4>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div>
              <p className="font-heading text-xs font-semibold text-[#1E1E1E] uppercase dark:text-gray-200">
                Propósito
              </p>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm dark:text-gray-300">
                {active.proposito}
              </p>
            </div>
            <div>
              <p className="font-heading text-xs font-semibold text-[#1E1E1E] uppercase dark:text-gray-200">
                Dirigido a y participantes
              </p>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm dark:text-gray-300">
                {active.participantes}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-heading text-xs font-semibold text-[#1E1E1E] uppercase dark:text-gray-200">
              Criterio de salida
            </p>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-gray-600 sm:text-sm dark:text-gray-300">
              {active.criteriosSalida.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CC0E35] dark:bg-[#F43F5E]"
                    aria-hidden={true}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {caption && (
        <figcaption className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

/* ========================================================================== */
/* 2. DIAGRAMA INTERACTIVO: ESTRUCTURA COMÚN DE MOMENTOS (M1–M5) Y TIPOLOGÍAS */
/* ========================================================================== */

interface MomentoSpec {
  codigo: string;
  nombre: string;
  caracter: string;
  proposito: string;
  buildingBlocks: string[];
}

const MOMENTOS_COMUNES: MomentoSpec[] = [
  {
    codigo: "M1",
    nombre: "Conozco",
    caracter: "Previo al flujo",
    proposito:
      "Consulta de la ficha del trámite en el Portal (requisitos, costos, tiempo estimado) y botón de inicio. No captura datos ni constituye un paso del flujo.",
    buildingBlocks: ["Portal Transaccional"],
  },
  {
    codigo: "M2",
    nombre: "Preparo",
    caracter: "Opcional",
    proposito:
      "Momento previo al flujo que contempla, cuando aplique, la autenticación de la ciudadanía y la verificación de prerrequisitos, condiciones o criterios de elegibilidad.",
    buildingBlocks: ["Identidad y acceso", "Interoperabilidad"],
  },
  {
    codigo: "M3",
    nombre: "Mi solicitud",
    caracter: "Paso central",
    proposito:
      "Momento en el que la ciudadanía diligencia o confirma información y, cuando aplica, aporta documentos, otorga consentimientos o realiza pagos, aplicando los componentes y patrones definidos en el KIT UI.",
    buildingBlocks: [
      "Pagos",
      "Registros digitales",
      "Consentimiento",
      "Interoperabilidad",
      "EventStore",
    ],
  },
  {
    codigo: "M4",
    nombre: "Gestiono",
    caracter: "Según tipología",
    proposito:
      "Momento en el que se realizan las actuaciones necesarias para continuar o resolver el trámite y/o servicio, como citas, inspecciones, validaciones o gestiones a cargo de la entidad, permitiendo a la ciudadanía conocer el estado de su solicitud.",
    buildingBlocks: [
      "Flujo de trabajo (Workflow)",
      "Programación (Scheduler)",
      "Mensajería",
      "Interoperabilidad",
    ],
  },
  {
    codigo: "M5",
    nombre: "Respuesta",
    caracter: "Cierre",
    proposito:
      "Momento en el que se comunica o entrega a la ciudadanía el resultado del trámite y/o servicio y se confirma su finalización, incorporando capacidades de trazabilidad y encuesta de satisfacción.",
    buildingBlocks: [
      "Mensajería",
      "Firma electrónica",
      "Registros digitales",
      "Observabilidad",
      "EventStore",
      "Encuesta de satisfacción",
    ],
  },
];

interface TipologiaFlow {
  codigo: string;
  nombre: string;
  casoReferencia: string;
  momentosActivos: string[];
  enfasisM3: string;
}

const TIPOLOGIAS_FLOW: TipologiaFlow[] = [
  {
    codigo: "T1",
    nombre: "Consulta y descarga de documento",
    casoReferencia:
      "Certificado de estratificación (SDP), Certificado de estado de cuenta notarial (IDU), Duplicado de factura (EAAB), Certificado catastral (UAECD)",
    momentosActivos: ["M1", "M2", "M3", "M4", "M5"],
    enfasisM3: "Identificación de objeto (predio, cuenta, persona) y consulta interoperable",
  },
  {
    codigo: "T2",
    nombre: "Agendamiento de turno o cita",
    casoReferencia: "Esterilización canina y felina (IDPYBA)",
    momentosActivos: ["M1", "M2", "M3", "M4", "M5"],
    enfasisM3: "Verificación de prerrequisitos, disponibilidad y reserva de turno",
  },
  {
    codigo: "T3",
    nombre: "Consulta de estado y portafolio personal",
    casoReferencia: "Consulta del portafolio de servicios sociales (SDIS), Consulta RUA (SDG)",
    momentosActivos: ["M1", "M2", "M3", "M4", "M5"],
    enfasisM3: "Consulta de información, beneficios o servicios asociados",
  },
  {
    codigo: "T4",
    nombre: "Pago y obligaciones",
    casoReferencia:
      "Descarga de factura, ROP y certificados de pago (Hacienda), Pago compensatorio (IDU)",
    momentosActivos: ["M1", "M2", "M3", "M4", "M5"],
    enfasisM3: "Incluye paso de pago articulado con el Ecosistema Distrital de recaudo",
  },
  {
    codigo: "T5",
    nombre: "Solicitud con radicación y anexos",
    casoReferencia: "Legalización de documentos para estudiar en el exterior (SED)",
    momentosActivos: ["M1", "M2", "M3", "M5"],
    enfasisM3: "Incluye cargue de documentos y entrega de número de radicado",
  },
  {
    codigo: "T6",
    nombre: "Inscripción o registro",
    casoReferencia: "Salvando patas (Cuerpo de Bomberos de Bogotá)",
    momentosActivos: ["M1", "M2", "M3", "M4", "M5"],
    enfasisM3: "Acreditación de requisitos e incorporación con identificador de inscripción",
  },
];

export const DiagramaMomentosTipologias: React.FC<IntegracionDiagramProps> = ({
  title = "Estructura común de momentos (M1–M5) por tipología",
  caption,
}) => {
  const [selectedTipologia, setSelectedTipologia] = useState<string>("T1");
  const activeTip =
    TIPOLOGIAS_FLOW.find((t) => t.codigo === selectedTipologia) || TIPOLOGIAS_FLOW[0];

  return (
    <figure
      aria-label={title}
      className="w-full max-w-full rounded-[6px] border border-[#E5E7EB] bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-[#111827]"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading text-base font-bold text-[#1E1E1E] sm:text-lg dark:text-gray-50">
          {title}
        </h3>
        <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
          Filtra por tipología (T1–T6) para ver el flujo estándar
        </span>
      </div>

      {/* Selector de tipologías */}
      <div
        role="group"
        aria-label="Tipologías de trámite"
        className="mb-5 flex flex-wrap gap-2"
      >
        {TIPOLOGIAS_FLOW.map((tip) => {
          const isActive = tip.codigo === activeTip.codigo;
          return (
            <button
              key={tip.codigo}
              type="button"
              onClick={() => setSelectedTipologia(tip.codigo)}
              aria-pressed={isActive}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-[5px] border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC0E35] ${
                isActive
                  ? "border-[#CC0E35] bg-[#CC0E35] text-white dark:border-[#F43F5E] dark:bg-[#F43F5E] dark:text-[#0B0F17]"
                  : "border-[#E5E7EB] bg-[#F8F9FA] text-[#1E1E1E] hover:border-gray-400 dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-200 dark:hover:border-gray-600"
              }`}
            >
              <span className="font-mono font-bold">{tip.codigo}</span>
              <span className="hidden sm:inline">· {tip.nombre}</span>
            </button>
          );
        })}
      </div>

      {/* Contexto de la tipología activa */}
      <div
        aria-live="polite"
        className="mb-5 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] px-4 py-3 text-xs dark:border-gray-800 dark:bg-[#0B0F17]"
      >
        <p className="font-heading font-bold text-[#1E1E1E] dark:text-gray-50">
          {activeTip.codigo}. {activeTip.nombre}
        </p>
        <p className="mt-1 text-gray-600 dark:text-gray-300">
          <strong className="font-semibold text-[#1E1E1E] dark:text-gray-100">
            Casos de referencia:
          </strong>{" "}
          {activeTip.casoReferencia}
        </p>
        <p className="mt-1 text-gray-600 dark:text-gray-300">
          <strong className="font-semibold text-[#1E1E1E] dark:text-gray-100">
            Enfoque en flujo estándar:
          </strong>{" "}
          {activeTip.enfasisM3}
        </p>
      </div>

      {/* Cadena de 5 momentos completamente visible en grilla responsiva */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
        {MOMENTOS_COMUNES.map((m) => {
          const isIncluded = activeTip.momentosActivos.includes(m.codigo);
          return (
            <div
              key={m.codigo}
              className={`flex flex-col justify-between rounded-[6px] border p-3.5 transition-opacity ${
                isIncluded
                  ? "border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#0B0F17]"
                  : "border-dashed border-gray-200 bg-gray-50/60 opacity-50 dark:border-gray-800 dark:bg-[#0B0F17]/40"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-[4px] px-1.5 py-0.5 font-mono text-[11px] font-bold ${
                      isIncluded
                        ? "bg-[#CC0E35]/10 text-[#CC0E35] dark:bg-[#F43F5E]/15 dark:text-[#F43F5E]"
                        : "bg-gray-200 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                    }`}
                  >
                    {m.codigo}
                  </span>
                  <span className="text-[11px] text-gray-500 dark:text-gray-400">
                    {isIncluded ? m.caracter : "No aplica en flujo estándar"}
                  </span>
                </div>
                <h4 className="mt-2 font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
                  {m.nombre}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-gray-300">
                  {m.proposito}
                </p>
              </div>

              <div className="mt-3 border-t border-[#E5E7EB] pt-2.5 dark:border-gray-800">
                <p className="font-mono text-[10px] font-semibold text-gray-500 uppercase dark:text-gray-400">
                  Capacidades de referencia
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {m.buildingBlocks.map((bb) => (
                    <span
                      key={bb}
                      className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-1.5 py-0.5 text-[10px] font-medium text-gray-700 dark:border-gray-800 dark:bg-[#111827] dark:text-gray-300"
                    >
                      {bb}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {caption && (
        <figcaption className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

/* ========================================================================== */
/* 3. MATRIZ INTERACTIVA: ESTÁNDAR DE ASOCIACIÓN DE BUILDING BLOCKS (TABLA 5) */
/* ========================================================================== */

type EstadoAsociacion = "Obligatorio" | "Opcional" | "No aplica";

interface FilaAsociacionBb {
  bb: string;
  T1: EstadoAsociacion;
  T2: EstadoAsociacion;
  T3: EstadoAsociacion;
  T4: EstadoAsociacion;
  T5: EstadoAsociacion;
  T6: EstadoAsociacion;
}

const MATRIZ_ASOCIACION_BB: FilaAsociacionBb[] = [
  {
    bb: "Identidad y acceso",
    T1: "Opcional",
    T2: "Opcional",
    T3: "Opcional",
    T4: "Opcional",
    T5: "Opcional",
    T6: "Opcional",
  },
  {
    bb: "Interoperabilidad",
    T1: "Obligatorio",
    T2: "Obligatorio",
    T3: "Obligatorio",
    T4: "Obligatorio",
    T5: "Obligatorio",
    T6: "Obligatorio",
  },
  {
    bb: "Programación (Scheduler)",
    T1: "Opcional",
    T2: "Opcional",
    T3: "Opcional",
    T4: "Opcional",
    T5: "Opcional",
    T6: "Opcional",
  },
  {
    bb: "Flujo de trabajo (Workflow)",
    T1: "Opcional",
    T2: "Opcional",
    T3: "Opcional",
    T4: "Opcional",
    T5: "Opcional",
    T6: "Opcional",
  },
  {
    bb: "Pagos",
    T1: "No aplica",
    T2: "No aplica",
    T3: "No aplica",
    T4: "Obligatorio",
    T5: "No aplica",
    T6: "No aplica",
  },
  {
    bb: "Registros digitales",
    T1: "Opcional",
    T2: "Opcional",
    T3: "Opcional",
    T4: "Opcional",
    T5: "Opcional",
    T6: "Obligatorio",
  },
  {
    bb: "Mensajería",
    T1: "Opcional",
    T2: "Obligatorio",
    T3: "Opcional",
    T4: "Opcional",
    T5: "Opcional",
    T6: "Obligatorio",
  },
  {
    bb: "Consentimiento",
    T1: "Opcional",
    T2: "Obligatorio",
    T3: "Obligatorio",
    T4: "Obligatorio",
    T5: "Opcional",
    T6: "Obligatorio",
  },
  {
    bb: "EventStore",
    T1: "Obligatorio",
    T2: "Obligatorio",
    T3: "Obligatorio",
    T4: "Obligatorio",
    T5: "Obligatorio",
    T6: "Obligatorio",
  },
  {
    bb: "Observabilidad",
    T1: "Obligatorio",
    T2: "Obligatorio",
    T3: "Obligatorio",
    T4: "Obligatorio",
    T5: "Obligatorio",
    T6: "Obligatorio",
  },
  {
    bb: "Encuesta de satisfacción",
    T1: "Obligatorio",
    T2: "Obligatorio",
    T3: "Obligatorio",
    T4: "Obligatorio",
    T5: "Obligatorio",
    T6: "Obligatorio",
  },
];

const TIP_COLS: { key: keyof Omit<FilaAsociacionBb, "bb">; label: string }[] = [
  { key: "T1", label: "T1 Consulta" },
  { key: "T2", label: "T2 Agenda" },
  { key: "T3", label: "T3 Portafolio" },
  { key: "T4", label: "T4 Pago" },
  { key: "T5", label: "T5 Solicitud" },
  { key: "T6", label: "T6 Inscripción" },
];

function badgeStyleForStatus(status: EstadoAsociacion): string {
  if (status === "Obligatorio") {
    return "border-[#CC0E35]/30 bg-[#CC0E35]/10 text-[#CC0E35] font-semibold dark:border-[#F43F5E]/40 dark:bg-[#F43F5E]/15 dark:text-[#F43F5E]";
  }
  if (status === "Opcional") {
    return "border-gray-300 bg-[#F8F9FA] text-gray-700 dark:border-gray-700 dark:bg-[#0B0F17] dark:text-gray-300";
  }
  return "border-transparent bg-transparent text-gray-400 dark:text-gray-500";
}

export const MatrizAsociacionBb: React.FC<IntegracionDiagramProps> = ({
  title = "Estándar de asociación de Building Blocks por tipología de trámite y/o servicio",
  caption,
}) => {
  const [tipFilter, setTipFilter] = useState<string>("Todas");

  const visibleCols =
    tipFilter === "Todas" ? TIP_COLS : TIP_COLS.filter((c) => c.key === tipFilter);

  return (
    <figure
      aria-label={title}
      className="w-full max-w-full rounded-[6px] border border-[#E5E7EB] bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-[#111827]"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden={true} />
          <h3 className="font-heading text-base font-bold text-[#1E1E1E] sm:text-lg dark:text-gray-50">
            {title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por tipología">
          <button
            type="button"
            onClick={() => setTipFilter("Todas")}
            aria-pressed={tipFilter === "Todas"}
            className={`rounded-[5px] border px-2.5 py-1 text-xs font-medium transition-colors ${
              tipFilter === "Todas"
                ? "border-[#CC0E35] bg-[#CC0E35] text-white dark:border-[#F43F5E] dark:bg-[#F43F5E] dark:text-[#0B0F17]"
                : "border-[#E5E7EB] bg-[#F8F9FA] text-gray-700 hover:border-gray-400 dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-300"
            }`}
          >
            Todas
          </button>
          {TIP_COLS.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setTipFilter(c.key)}
              aria-pressed={tipFilter === c.key}
              className={`rounded-[5px] border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                tipFilter === c.key
                  ? "border-[#CC0E35] bg-[#CC0E35] text-white dark:border-[#F43F5E] dark:bg-[#F43F5E] dark:text-[#0B0F17]"
                  : "border-[#E5E7EB] bg-[#F8F9FA] text-gray-700 hover:border-gray-400 dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-300"
              }`}
            >
              {c.key}
            </button>
          ))}
        </div>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label={title}
        className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] dark:border-gray-800"
      >
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-[11px] font-semibold text-[#1E1E1E] uppercase dark:border-gray-800 dark:bg-[#0F1623] dark:text-gray-100">
              <th scope="col" className="px-4 py-3">
                Building Block
              </th>
              {visibleCols.map((col) => (
                <th key={col.key} scope="col" className="px-3 py-3 whitespace-nowrap">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] bg-white dark:divide-gray-800 dark:bg-[#111827]">
            {MATRIZ_ASOCIACION_BB.map((row) => (
              <tr
                key={row.bb}
                className="transition-colors hover:bg-[#F8F9FA]/70 dark:hover:bg-gray-800/60"
              >
                <th
                  scope="row"
                  className="px-4 py-3 font-heading font-semibold text-[#1E1E1E] dark:text-gray-50"
                >
                  {row.bb}
                </th>
                {visibleCols.map((col) => {
                  const status = row[col.key];
                  return (
                    <td key={col.key} className="px-3 py-3 whitespace-nowrap">
                      <span
                        className={`inline-block rounded-[4px] border px-2 py-0.5 text-[11px] ${badgeStyleForStatus(
                          status,
                        )}`}
                      >
                        {status}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {caption && (
        <figcaption className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
