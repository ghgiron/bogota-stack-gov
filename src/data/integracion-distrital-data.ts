/**
 * Fuente de datos estructurada para la Guía Técnica de Integración de Trámites y Servicios
 * al Portal Transaccional de Servicio a la Ciudadanía (bogota.gov.co/servicios)
 * Alcaldía Mayor de Bogotá D.C. — Secretaría General
 *
 * Compatible con los bloques modulares del Backoffice SGAB
 * (`texto`, `codigo`, `matrix`, `diagram`, `alerta`, `componente`).
 */

import { type ContentBlock, type GuiaVinculacion, normalizeGuia } from "@/types/guide";

export interface IntegracionDistritalSummaryMetric {
  label: string;
  value: string;
  detail: string;
  accent: "primary" | "secondary" | "tertiary";
}

export interface IntegracionDistritalMetadata {
  code: string;
  slug: string;
  guideId: string;
  guideNumber: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  summaryMetrics: IntegracionDistritalSummaryMetric[];
}

export const INTEGRACION_DISTRITAL_METADATA: IntegracionDistritalMetadata = {
  code: "integracion-distrital",
  slug: "integracion-distrital",
  guideId: "guia-integracion-distrital",
  guideNumber: "1.1",
  eyebrow: "PORTAL TRANSACCIONAL · bogota.gov.co/servicios · ANEXO TÉCNICO",
  title: "Guía Técnica de Integración de Trámites y Servicios al Portal Transaccional",
  subtitle:
    "Marco, capacidades, estándares y criterios para orientar la integración de la oferta distrital al Portal Transaccional de Servicio a la Ciudadanía de la Alcaldía Mayor de Bogotá.",
  summaryMetrics: [
    {
      label: "Ciclo de Integración",
      value: "Fases 0 a 5",
      detail: "Priorización, sensibilización, levantamiento, desarrollo, pruebas y producción",
      accent: "primary",
    },
    {
      label: "Criterios Mínimos",
      value: "10 Criterios",
      detail: "Verificación técnica, jurídica, funcional y de soporte",
      accent: "tertiary",
    },
    {
      label: "Tipologías de Referencia",
      value: "T1 a T6",
      detail: "Patrones reutilizables de flujo estándar",
      accent: "secondary",
    },
    {
      label: "Estructura Común",
      value: "Momentos M1 a M5",
      detail: "Conozco, Preparo, Mi solicitud, Gestiono y Respuesta",
      accent: "primary",
    },
  ],
};

export const INTEGRACION_DISTRITAL_CONTENT_BLOCKS: ContentBlock[] = [
  /* ======================================================================== */
  /* 1. FICHA RESUMEN: ¿QUÉ REGULA ESTE ANEXO Y A QUIÉN APLICA?               */
  /* ======================================================================== */
  {
    id: "int-ficha-resumen",
    type: "texto",
    order: 1,
    content: {
      text: {
        html: `<h2>Ficha resumen: ¿Qué regula este anexo y a quién aplica?</h2>

<h3>¿De qué se trata este Anexo?</h3>
<p>La Guía Técnica de Integración de Trámites y Servicios al Portal Transaccional establece el marco, capacidades, estándares y criterios para orientar la integración de la oferta distrital al Portal Transaccional de la Alcaldía Mayor de Bogotá.</p>

<p>Esta Guía desarrolla el marco de integración previsto en el <code>Anexo 3 – Canal Virtual: Portal Transaccional</code> del Manual Operativo del <code>SDSC</code> y orienta la adopción de las capacidades compartidas del Portal.</p>

<p>Las entidades distritales conservan la titularidad y responsabilidad sobre su oferta institucional. La presente Guía establece el marco general para su integración al Portal Transaccional y se complementa con los lineamientos y especificaciones técnicas definidos por la Secretaría General.</p>`,
      },
    },
  },
  {
    id: "int-precision-alcance-1",
    type: "alerta",
    order: 2,
    content: {
      alert: {
        variant: "info",
        title: "PRECISIÓN DE ALCANCE",
        message:
          "La integración al Portal Transaccional bogota.gov.co/servicios trasciende la conexión entre sistemas: incorpora la oferta institucional al ecosistema digital distrital para brindar una experiencia unificada, interoperable, segura y centrada en la ciudadanía.",
      },
    },
  },
  {
    id: "int-dirigida-a",
    type: "matrix",
    order: 3,
    content: {
      matrix: {
        title: "¿A quién está dirigida?",
        description:
          "Actores institucionales y técnicos a quienes aplica la presente Guía y capítulos que les conciernen.",
        columns: [
          { key: "actor", label: "Tipo de actor" },
          { key: "aplica", label: "¿Le aplica este anexo?" },
          { key: "capitulos", label: "Capítulos que le conciernen" },
        ],
        rows: [
          {
            id: "actor-1",
            cells: {
              actor:
                "Entidades distritales con oferta susceptible de integración al Portal Transaccional, incluyendo, según corresponda, Secretarios(as), Directores(as), Subsecretarios(as), jefes de oficina y demás responsables de la priorización, toma de decisiones y compromisos institucionales requeridos para viabilizar la integración.",
              aplica: "Sí — destinatario principal",
              capitulos: "Todos los capítulos",
            },
          },
          {
            id: "actor-2",
            cells: {
              actor:
                "Jefes(as) de Servicio a la Ciudadanía, líderes funcionales y responsables de transformación digital de las entidades.",
              aplica: "Sí",
              capitulos: "Capítulos 2 al 7.",
            },
          },
          {
            id: "actor-3",
            cells: {
              actor:
                "Oficinas de Tecnologías de la Información (OTIC), arquitectos empresariales, equipos de integración y desarrollo.",
              aplica: "Sí",
              capitulos: "Capítulos 2 al 8, con énfasis en los capítulos 4, 6 y los Anexos Técnicos.",
            },
          },
          {
            id: "actor-4",
            cells: {
              actor:
                "Equipos de experiencia de usuario (UX), diseño de servicios, accesibilidad y lenguaje claro.",
              aplica: "Sí",
              capitulos: "Capítulos 2, 5 y 6.",
            },
          },
          {
            id: "actor-5",
            cells: {
              actor:
                "Secretaría General – Subsecretaría de Servicio a la Ciudadanía, Dirección del Sistema Distrital de Servicio a la Ciudadanía (DSDSC) y demás dependencias responsables de la gobernanza del Portal Transaccional bogota.gov.co/servicios.",
              aplica: "Sí",
              capitulos: "Todos los capítulos.",
            },
          },
        ],
      },
    },
  },
  {
    id: "int-no-cubre-normativa",
    type: "texto",
    order: 4,
    content: {
      text: {
        html: `<h3>¿Qué NO cubre esta guía y dónde encontrarlo?</h3>

<ul>
<li><strong>Lineamientos para el diseño de la experiencia, interfaz y patrones de interacción de la oferta integrada:</strong> se desarrollan en el <code>KIT UI</code> del Portal Transaccional y demás instrumentos de diseño y especificaciones de componentes.</li>
<li><strong>Lineamientos para la identificación y autenticación de las personas durante la prestación de la oferta integrada:</strong> se desarrollan en el <code>Anexo 2 – Guía de Autenticación para la Integración de Oferta Distrital</code>, complementado por los instrumentos técnicos de autenticación federada, autenticación descentralizada, identidad digital y demás mecanismos aplicables.</li>
<li><strong>Especificaciones para la interoperabilidad, intercambio de información y consumo de servicios requeridos para integrar la oferta distrital:</strong> se desarrollan en el <code>Anexo 3 – Guía de Interoperabilidad para la Integración de Oferta Distrital</code>, complementado por el catálogo de servicios de interoperabilidad, contratos de datos, especificaciones de servicios y demás documentación técnica aplicable. El Anexo 3 contempla, entre otros aspectos:
  <ul>
    <li><em>(i)</em> La interoperabilidad semántica, mediante un modelo de datos común o canónico que considere nomenclaturas, catálogos, datos maestros, identificadores comunes, reglas de transformación o mapeo, fuentes de autoridad y responsabilidades sobre su gobierno y versionamiento.</li>
    <li><em>(ii)</em> La arquitectura de referencia del modelo de integración entre las entidades y el Portal Transaccional, con sus principales componentes y mecanismos de interoperabilidad.</li>
    <li><em>(iii)</em> El ciclo de vida de las <code>API</code>s, incluyendo la gestión de versiones, cambios en los contratos, compatibilidad hacia atrás, deprecación y retiro de servicios.</li>
    <li><em>(iv)</em> Los controles mínimos de seguridad de las integraciones, como autenticación servicio a servicio, autorización, cifrado en tránsito, gestión de credenciales y secretos y protección de información sensible.</li>
  </ul>
</li>
<li><strong>Lineamientos para la vinculación, reutilización e implementación de soluciones compartidas y/o Building Blocks del Portal Transaccional:</strong> se desarrollan en el <code>Anexo 4 – Guía de Vinculación de Soluciones Compartidas y/o Building Blocks del Portal Transaccional</code>, complementado por las guías de vinculación, especificaciones y demás instrumentos técnicos de cada capacidad. El Anexo 4 contempla, además, el tratamiento de los Building Blocks, diferenciando las capacidades disponibles de aquellas previstas e indicando cómo se abordarán las integraciones mientras estas no se encuentren habilitadas, mediante mecanismos transitorios, entregas incrementales u otras alternativas. Cuando un Building Block de uso obligatorio aún no se encuentre disponible, la integración podrá avanzar conforme a dichas alternativas, sin que ello constituya un impedimento para su ejecución, y deberá vincularse a la capacidad una vez esta sea liberada.</li>
<li><strong>Lineamientos para la atención, escalamiento, seguimiento y cierre de incidentes asociados a la operación de la oferta integrada:</strong> se desarrollan en el <code>Anexo 5 – Guía Operativa de Atención y Escalamiento – Mesa de Servicios</code>, junto con sus anexos e instrumentos complementarios, que definen los puntos de contacto, responsables, tipologías de casos, <code>ANS</code> y mecanismos de escalamiento, seguimiento y cierre de incidentes asociados a la integración.</li>
</ul>

<h3>¿En qué normativa se fundamenta principalmente?</h3>

<ul>
<li><code>Decreto Único Distrital 640 de 2025</code>, modificado por el <code>Decreto Distrital 207 de 2026</code> (en adelante, el Decreto 640).</li>
<li><code>Ley 527 de 1999</code>.</li>
<li><code>Ley 1581 de 2012</code>.</li>
<li><code>Resolución MinTIC 1519 de 2020</code> (<code>WCAG 2.1</code> nivel AA).</li>
<li><code>Decreto 767 de 2022</code> — Política de Gobierno Digital.</li>
</ul>`,
      },
    },
  },

  /* ======================================================================== */
  /* 2. SIGLAS Y TÉRMINOS                                                     */
  /* ======================================================================== */
  {
    id: "int-siglas-terminos",
    type: "matrix",
    order: 5,
    content: {
      matrix: {
        title: "Siglas y términos",
        description:
          "Abreviaturas, acrónimos y términos de referencia empleados en la integración de trámites y servicios al Portal Transaccional.",
        columns: [
          { key: "sigla", label: "Sigla" },
          { key: "significado", label: "Significado" },
        ],
        rows: [
          { id: "sig-ans", cells: { sigla: "ANS", significado: "Acuerdo de Nivel de Servicio" } },
          {
            id: "sig-api",
            cells: {
              sigla: "API",
              significado: "Application Programming Interface (Interfaz de Programación de Aplicaciones)",
            },
          },
          {
            id: "sig-bb",
            cells: { sigla: "BB", significado: "Building Block (bloque de construcción reutilizable)" },
          },
          { id: "sig-bdm", cells: { sigla: "BDM", significado: "Base de Datos Maestra" } },
          {
            id: "sig-bte",
            cells: {
              sigla: "BTE",
              significado: "Bogotá Te Escucha: Sistema Distrital para la Gestión de Peticiones Ciudadanas",
            },
          },
          {
            id: "sig-cisc",
            cells: { sigla: "CISC", significado: "Comisión Intersectorial de Servicio a la Ciudadanía" },
          },
          {
            id: "sig-csat",
            cells: { sigla: "CSAT", significado: "Customer satisfaction (Satisfacción Ciudadana Digital)" },
          },
          {
            id: "sig-ddcs",
            cells: { sigla: "DDCS", significado: "Dirección Distrital de Calidad del Servicio" },
          },
          {
            id: "sig-ddd",
            cells: { sigla: "DDD", significado: "Domain-Driven Design (Diseño Orientado al Dominio)" },
          },
          {
            id: "sig-drp",
            cells: { sigla: "DRP", significado: "Disaster Recovery Plan (Plan de Recuperación ante Desastres)" },
          },
          {
            id: "sig-dsdsc",
            cells: {
              sigla: "DSDSC",
              significado: "Dirección del Sistema Distrital de Servicio a la Ciudadanía",
            },
          },
          {
            id: "sig-dwh",
            cells: { sigla: "DWH", significado: "Data Warehouse (Bodega de Datos)" },
          },
          {
            id: "sig-emi",
            cells: {
              sigla: "EMI",
              significado: "Enterprise Management Interfaz (Interfaz de Gestión Empresarial)",
            },
          },
          {
            id: "sig-esal",
            cells: { sigla: "ESAL", significado: "Entidad sin Ánimo de Lucro" },
          },
          {
            id: "sig-govstack",
            cells: {
              sigla: "GovStack",
              significado:
                "Marco de referencia para soluciones digitales de gobierno basadas en componentes reutilizables.",
            },
          },
          {
            id: "sig-icsp",
            cells: { sigla: "ICSP", significado: "Índice de Calidad del Servicio Prestado" },
          },
          {
            id: "sig-ieca",
            cells: { sigla: "IECA", significado: "Índice de Experiencia en los Canales de Atención" },
          },
          {
            id: "sig-mrae",
            cells: { sigla: "MRAE", significado: "Marco de Referencia de Arquitectura Empresarial" },
          },
          {
            id: "sig-mintic",
            cells: {
              sigla: "MinTIC",
              significado: "Ministerio de Tecnologías de la Información y las Comunicaciones",
            },
          },
          {
            id: "sig-nit",
            cells: { sigla: "NIT", significado: "Número de Identificación Tributaria" },
          },
          {
            id: "sig-otic",
            cells: {
              sigla: "OTIC",
              significado: "Oficina de Tecnologías de la Información y las Comunicaciones (de cada entidad)",
            },
          },
          {
            id: "sig-pqrsd",
            cells: {
              sigla: "PQRSD",
              significado: "Peticiones, Quejas, Reclamos, Sugerencias y Denuncias",
            },
          },
          {
            id: "sig-rnec",
            cells: { sigla: "RNEC", significado: "Registraduría Nacional del Estado Civil" },
          },
          {
            id: "sig-redcade",
            cells: {
              sigla: "Red CADE",
              significado:
                "Red de Canales de Atención Distrital: ecosistema de canales del SDSC (Decreto 640, Art. 266)",
            },
          },
          {
            id: "sig-sdsc",
            cells: { sigla: "SDSC", significado: "Sistema Distrital de Servicio a la Ciudadanía" },
          },
          {
            id: "sig-sg",
            cells: { sigla: "SG", significado: "Secretaría General de la Alcaldía Mayor de Bogotá, D.C." },
          },
          {
            id: "sig-sgab",
            cells: { sigla: "SGAB", significado: "Servicios y Gestión de Atención al Ciudadano" },
          },
          {
            id: "sig-sgamb",
            cells: {
              sigla: "SGAMB",
              significado:
                "Secretaría General de la Alcaldía Mayor de Bogotá (forma abreviada usada en los instrumentos técnicos del Portal)",
            },
          },
          {
            id: "sig-sig",
            cells: {
              sigla: "SIG",
              significado: "Sistema de Información Geográfica (GIS, Geographic Information System)",
            },
          },
          {
            id: "sig-sso",
            cells: { sigla: "SSO", significado: "Single Sign-On (Inicio de Sesión Único)" },
          },
          {
            id: "sig-suit",
            cells: { sigla: "SUIT", significado: "Sistema Único de Información de Trámites" },
          },
          {
            id: "sig-uuid",
            cells: {
              sigla: "UUID",
              significado: "Universally Unique Identifier (Identificador Único Universal)",
            },
          },
          { id: "sig-ux", cells: { sigla: "UX", significado: "User Experience (Experiencia de Usuario)" } },
          {
            id: "sig-vpn",
            cells: { sigla: "VPN", significado: "Virtual Private Network (Red Privada Virtual)" },
          },
          {
            id: "sig-wc",
            cells: {
              sigla: "WC",
              significado: "Web Component (componente gráfico reutilizable del Portal Transaccional)",
            },
          },
          {
            id: "sig-wcag",
            cells: {
              sigla: "WCAG",
              significado: "Web Content Accessibility Guidelines (Pautas de Accesibilidad para el Contenido Web)",
            },
          },
        ],
      },
    },
  },

  /* ======================================================================== */
  /* 3. OBJETO Y ALCANCE                                                      */
  /* ======================================================================== */
  {
    id: "int-objeto-alcance",
    type: "texto",
    order: 6,
    content: {
      text: {
        html: `<h2>1. Objeto y alcance</h2>

<h3>1.1 Objeto</h3>
<p>La presente Guía establece el marco, capacidades, estándares y criterios para la integración de la oferta distrital al Portal Transaccional, promoviendo un modelo homogéneo, escalable, reutilizable y centrado en la ciudadanía.</p>

<h3>1.2 Alcance</h3>
<p>Esta Guía aplica a las entidades distritales que integren o proyecten integrar trámites, <code>OPA</code>, <code>CAIP</code> y servicios digitales al Portal Transaccional. Define las condiciones generales para incorporar la oferta institucional y adoptar las capacidades comunes de integración del Portal.</p>

<p><strong>Articulación con las rutas de servicio.</strong> La integración de trámites y servicios al Portal Transaccional contribuye a la construcción de rutas de servicio que faciliten a la ciudadanía el acceso articulado a la oferta institucional para atender necesidades específicas. En este sentido, los trámites y servicios integrados al Portal podrán formar parte de una o varias rutas, según su propósito y las necesidades identificadas.</p>`,
      },
    },
  },
  {
    id: "int-precision-integracion",
    type: "alerta",
    order: 7,
    content: {
      alert: {
        variant: "info",
        title: "PRECISIÓN DE ALCANCE – Integración al Portal Transaccional",
        message:
          "Este Anexo desarrolla exclusivamente el marco técnico para la integración al Portal Transaccional. Los aspectos relacionados con la vinculación, operación, permanencia, seguimiento y gobernanza de las entidades se regulan en el Anexo 3 – Canal Virtual: Portal Transaccional del Manual Operativo del Sistema Distrital de Servicio a la Ciudadanía (SDSC).",
      },
    },
  },
  {
    id: "int-precision-capacidades",
    type: "alerta",
    order: 8,
    content: {
      alert: {
        variant: "info",
        title: "PRECISIÓN DE ALCANCE – Desarrollo de capacidades",
        message:
          "Las especificaciones técnicas de cada capacidad se desarrollan en las guías y documentos técnicos complementarios definidos por la Secretaría General - Subsecretaría de Servicio al Ciudadano.",
      },
    },
  },
  {
    id: "int-introduccion",
    type: "texto",
    order: 9,
    content: {
      text: {
        html: `<h3>1.3 Introducción</h3>

<p>La transformación digital del Distrito busca ofrecer a la ciudadanía una experiencia integrada, simple y segura para acceder a la oferta institucional. En este contexto, el Portal Transaccional de Servicio a la Ciudadanía se consolida como el punto de acceso unificado a los trámites, servicios y demás capacidades digitales de las entidades distritales.</p>

<p>La integración de trámites y servicios al Portal Transaccional es obligatoria para todas las entidades y organismos de la Administración Distrital, de conformidad con el <code>Decreto Distrital 640 de 2025</code> y sus modificaciones. Su implementación se realizará de manera gradual y progresiva, conforme a los criterios de viabilidad tecnológica e impacto ciudadano definidos por la Secretaría General. Esta gradualidad no modifica el carácter obligatorio de la integración ni las responsabilidades de las entidades durante el proceso.</p>

<p>La presente Guía desarrolla el marco de integración previsto en el Manual Operativo del Sistema Distrital de Servicio a la Ciudadanía (<code>SDSC</code>) y orienta la incorporación de la oferta institucional al Portal Transaccional mediante estándares, capacidades y lineamientos técnicos comunes. Su propósito es facilitar una integración interoperable, escalable y centrada en la ciudadanía, en el marco del Modelo de Servicio a la Ciudadanía y la transformación digital del Distrito.</p>`,
      },
    },
  },

  /* ======================================================================== */
  /* 4. METODOLOGÍA ESTÁNDAR Y CRITERIOS MÍNIMOS DE INTEGRACIÓN               */
  /* ======================================================================== */
  {
    id: "int-metodologia-intro",
    type: "texto",
    order: 10,
    content: {
      text: {
        html: `<h2>2. Metodología estándar y criterios mínimos de integración</h2>

<p>La integración se desarrolla mediante una ruta común que permite a las entidades conocer las fases, requisitos y resultados esperados del proceso. Cada fase establece condiciones de avance que facilitan la identificación temprana de necesidades funcionales, jurídicas y tecnológicas.</p>

<h3>2.1 Fases del ciclo de integración</h3>

<p>El ciclo de integración se compone de cinco fases: sensibilización, levantamiento, desarrollo, pruebas con la entidad y producción (antecedidas por la fase 0 de priorización). Cada fase tiene un propósito y condiciones de salida que permiten avanzar de manera ordenada hacia la puesta en operación de la oferta integrada. La Tabla 1 de este documento resume las fases, su propósito y la evidencia que habilita el paso a la fase siguiente.</p>`,
      },
    },
  },
  {
    id: "int-diagrama-ciclo",
    type: "componente",
    order: 11,
    content: {
      component: {
        componentId: "diagrama-ciclo-integracion",
        componentName: "Fases del ciclo de integración",
        description:
          "Recorrido interactivo por las fases 0 a 5 del ciclo de integración con propósito, criterios de salida y participantes.",
        props: {
          title: "Fases del ciclo de integración (Fases 0 a 5)",
          caption:
            "Selecciona cada fase para consultar su propósito, criterios de salida y actores participantes.",
        },
      },
    },
  },
  {
    id: "int-tabla-1-fases",
    type: "matrix",
    order: 12,
    content: {
      matrix: {
        title: "Tabla 1. Fases del ciclo y criterios de salida",
        description:
          "Resumen de las fases del ciclo de integración, propósito, criterios de salida y participantes responsables.",
        columns: [
          { key: "fase", label: "Fase" },
          { key: "nombre", label: "Nombre" },
          { key: "proposito", label: "Propósito" },
          { key: "criterioSalida", label: "Criterio de salida" },
          { key: "participantes", label: "Dirigido a y participantes" },
        ],
        rows: [
          {
            id: "fase-0",
            cells: {
              fase: "0",
              nombre: "Priorización",
              proposito:
                "Cruce de información entre los equipos de trámites y experiencia ciudadana digital",
              criterioSalida:
                "Entidades y trámites de alto impacto priorizados para acompañamiento en clínica de trámites e integración al portal",
              participantes:
                "Equipos internos de trámites, equipo de experiencia ciudadana digital, equipo de acompañamiento técnico de integración",
            },
          },
          {
            id: "fase-1",
            cells: {
              fase: "1",
              nombre: "Sensibilización",
              proposito: "Alinear a la entidad con el modelo del Portal y su alcance",
              criterioSalida:
                "Sesión de sensibilización ejecutada con la entidad. Interlocutores técnico y jurídico identificados. Oferta (trámite, OPA, servicio, CAIP) candidatos priorizados, con código SUIT cuando aplica. Equipo técnico de integración conformado (OTIC, negocio y jurídico).",
              participantes:
                "Entidades distritales (secretarios(as), Directores(as) o máximos responsables) para sensibilización y toma de decisiones; Jefes(as) de Servicio a la Ciudadanía y responsables de transformación digital; convoca Secretaría General – Subsecretaría de Servicio a la Ciudadanía y DSDSC.",
            },
          },
          {
            id: "fase-2",
            cells: {
              fase: "2",
              nombre: "Levantamiento",
              proposito: "Entender el trámite y su soporte tecnológico actual",
              criterioSalida:
                "Cuestionario técnico diligenciado. Revisión de aspectos como lenguaje claro y/o posibilidades de racionalización de pasos de la oferta a integrar conforme a las guías existentes. Pasos funcionales documentados, incluida la aplicabilidad del paso de prerrequisitos. Inventario de servicios y catálogos levantado. Modelo de autenticación identificado. Flujos y mockups iniciales validados contra el KIT UI y criterios UX dispuestos en la biblioteca del proyecto. Building Blocks candidatos para la integración identificados. Información técnica recibida de la entidad. Trámite aprobado por la entidad. Historia de usuario creada y aprobada, con su lista de entregables.",
              participantes:
                "Jefes(as) de Servicio a la Ciudadanía, líderes funcionales y responsables de transformación digital de la entidad; OTIC y arquitectos empresariales.",
            },
          },
          {
            id: "fase-3",
            cells: {
              fase: "3",
              nombre: "Desarrollo",
              proposito: "Construir y probar internamente la integración bajo el estándar del Portal",
              criterioSalida:
                "Trámite del acuerdo de interoperabilidad y su anexo técnico iniciado, en paralelo al desarrollo. Participación multidisciplinaria de las entidades (jurídica, OTIC, servicio al ciudadano, planeación). Pruebas de QA realizadas y documentadas. Integración construida, documentada y validada técnicamente en ambiente de pruebas.",
              participantes:
                "OTIC para revisión de avances y alineación de definiciones, equipo de integración y desarrollo (desarrolladores, QA, analistas, líderes de equipo); equipos de experiencia de usuario (UX), diseño de servicios, accesibilidad y lenguaje claro.",
            },
          },
          {
            id: "fase-4",
            cells: {
              fase: "4",
              nombre: "Pruebas con la entidad",
              proposito:
                "Validar de extremo a extremo con datos reales de prueba y realizar espacios de validación con ciudadanos o usuarios representativos, previo a la puesta en producción, para evaluar la comprensión, la facilidad de uso y la experiencia durante la realización del trámite, identificar oportunidades de mejora y efectuar los ajustes correspondientes",
              criterioSalida:
                "Flujo completo recorrido de extremo a extremo. Resultados de la validación con usuarios documentados y ajustes incorporados. Catálogos validados con datos reales de prueba. Casos de error controlados.",
              participantes:
                "Equipo de integración y desarrollo y equipos UX; jefes(as) de Servicio a la Ciudadanía como validadores funcionales.",
            },
          },
          {
            id: "fase-5",
            cells: {
              fase: "5",
              nombre: "Producción",
              proposito:
                "Disponer el trámite a la ciudadanía, una vez autorizada su puesta en producción. La autorización estará condicionada al cumplimiento y aprobación de los criterios mínimos de integración (numeral 2.2) y de las pruebas funcionales y técnicas correspondientes",
              criterioSalida:
                "Acuerdo de interoperabilidad y anexo técnico de intercambio de datos suscritos. Observabilidad activa. Plan de soporte definido. Puesta en producción aprobada por la SGAMB. Despliegue en ambiente de producción. Campaña de comunicación entre la SSC y la entidad integrada, que contemple actividades de transferencia de conocimiento y divulgación sobre el trámite integrado, dirigidas a los equipos responsables de su operación y atención, así como acciones de orientación y aprendizaje para la ciudadanía, según corresponda, con el fin de facilitar la apropiación de la solución y su adecuada utilización.",
              participantes:
                "Secretarios(as)/directores(as) de la entidad (suscripción de acuerdos); OTIC; Secretaría General – Subsecretaría de Servicio a la Ciudadanía y DSDSC (gobernanza y habilitación final); Equipo de integración y desarrollo; equipo de comunicaciones.",
            },
          },
        ],
      },
    },
  },
  {
    id: "int-criterios-minimos-intro",
    type: "texto",
    order: 13,
    content: {
      text: {
        html: `<h3>2.2 Criterios mínimos de integración</h3>

<p>Los criterios mínimos permiten verificar las condiciones necesarias para avanzar en la integración. Su aplicabilidad se determina según las características del trámite o servicio y la capacidad de integración requerida.</p>

<p>Los criterios de la Tabla 2, según corresponda, deben estar incluidos y detallados en el anexo técnico que hace parte del acuerdo de interoperabilidad.</p>`,
      },
    },
  },
  {
    id: "int-tabla-2-criterios",
    type: "matrix",
    order: 14,
    content: {
      matrix: {
        title: "Tabla 2. Criterios mínimos de integración, su verificación y carácter obligatorio",
        description:
          "Diez criterios mínimos de verificación técnica, funcional, jurídica y de soporte requeridos para habilitar la integración.",
        columns: [
          { key: "num", label: "#" },
          { key: "criterio", label: "Criterio mínimo" },
          { key: "verificacion", label: "Verificación" },
          { key: "obligatorio", label: "Obligatorio" },
        ],
        rows: [
          {
            id: "crit-1",
            cells: {
              num: "1",
              criterio: "Servicio expuesto y consumible",
              verificacion: "Existe un endpoint operativo en un ambiente accesible",
              obligatorio: "Sí",
            },
          },
          {
            id: "crit-2",
            cells: {
              num: "2",
              criterio: "Acceso técnico habilitado",
              verificacion: "VPN, credenciales y ambiente de pruebas disponibles y vigentes",
              obligatorio: "Sí",
            },
          },
          {
            id: "crit-3",
            cells: {
              num: "3",
              criterio: "Documentación técnica formal",
              verificacion: "Especificación de endpoints, contratos de datos y códigos de error",
              obligatorio: "Sí",
            },
          },
          {
            id: "crit-4",
            cells: {
              num: "4",
              criterio: "Modelo de autenticación compatible",
              verificacion: "Compatibilidad con identidad federada del Portal o mecanismo alterno acordado",
              obligatorio: "Cuando aplique",
            },
          },
          {
            id: "crit-5",
            cells: {
              num: "5",
              criterio: "Datos de prueba de extremo a extremo",
              verificacion: "El flujo completo puede recorrerse y cerrarse",
              obligatorio: "Cuando aplique",
            },
          },
          {
            id: "crit-6",
            cells: {
              num: "6",
              criterio: "Alcance acotado y acordado",
              verificacion: "Alcance de primera fase documentado y aceptado por la entidad",
              obligatorio: "Sí",
            },
          },
          {
            id: "crit-7",
            cells: {
              num: "7",
              criterio: "Prototipo validado",
              verificacion: "Mockup revisado y conforme por la entidad",
              obligatorio: "Sí",
            },
          },
          {
            id: "crit-8",
            cells: {
              num: "8",
              criterio: "Estabilidad del sistema misional",
              verificacion: "La plataforma de origen soporta la carga y responde en tiempos aceptables",
              obligatorio: "Cuando aplique",
            },
          },
          {
            id: "crit-9",
            cells: {
              num: "9",
              criterio: "Habilitante jurídico",
              verificacion:
                "Acuerdo de interoperabilidad y anexo técnico en trámite (desarrollo) y suscritos (producción)",
              obligatorio: "Sí",
            },
          },
          {
            id: "crit-10",
            cells: {
              num: "10",
              criterio: "Canales de soporte post-integración",
              verificacion:
                "Punto de contacto y/o canal oficial de escalamiento, responsables, tipología de casos, ANS aplicables y mecanismo de reporte definidos conforme a la Guía Operativa de Atención y Escalamiento – Mesa de Servicios v1.2 y sus anexos.",
              obligatorio: "Sí",
            },
          },
        ],
      },
    },
  },

  /* ======================================================================== */
  /* 5. TIPIFICACIÓN DE TRÁMITES Y ANÁLISIS FUNCIONAL                         */
  /* ======================================================================== */
  {
    id: "int-tipologias-intro",
    type: "texto",
    order: 15,
    content: {
      text: {
        html: `<h2>3. Tipificación de trámites y análisis funcional</h2>

<h3>3.1 Tipologías identificadas</h3>

<p>El análisis de la oferta priorizada permite agrupar los trámites y servicios en tipologías funcionales de referencia. Estas facilitan la reutilización de patrones de integración y reducen desarrollos particulares, sin limitar la incorporación de nuevas tipologías cuando las características de la oferta lo requieran.</p>`,
      },
    },
  },
  {
    id: "int-tabla-3-tipologias",
    type: "matrix",
    order: 16,
    content: {
      matrix: {
        title: "Tabla 3. Tipologías de trámite y flujo estándar asociado",
        description:
          "Agrupación funcional de referencia (T1 a T6), casos distritales de referencia y secuencia estándar de momentos.",
        columns: [
          { key: "tipologia", label: "Tipología" },
          { key: "descripcion", label: "Descripción funcional" },
          { key: "casos", label: "Casos de referencia" },
          { key: "flujo", label: "Flujo estándar" },
        ],
        rows: [
          {
            id: "tip-1",
            cells: {
              tipologia: "T1. Consulta y descarga de documento",
              descripcion:
                "El ciudadano identifica un objeto (predio, cuenta, persona) y obtiene un documento generado por la entidad",
              casos:
                "Certificado de estratificación (SDP), Certificado de estado de cuenta notarial (IDU), Duplicado de factura (EAAB), Certificado catastral (UAECD)",
              flujo: "Preparo → Mi solicitud → Gestiono → Respuesta",
            },
          },
          {
            id: "tip-2",
            cells: {
              tipologia: "T2. Agendamiento de turno o cita",
              descripcion: "El ciudadano verifica prerrequisitos, consulta disponibilidad y reserva un turno",
              casos: "Esterilización canina y felina (IDPYBA)",
              flujo: "Preparo → Mi solicitud → Gestiono → Respuesta",
            },
          },
          {
            id: "tip-3",
            cells: {
              tipologia: "T3. Consulta de estado y portafolio personal",
              descripcion: "El ciudadano visualiza su información, beneficios o servicios asociados",
              casos: "Consulta del portafolio de servicios sociales (SDIS), Consulta RUA (SDG)",
              flujo: "Preparo → Mi solicitud → Gestiono → Respuesta",
            },
          },
          {
            id: "tip-4",
            cells: {
              tipologia: "T4. Pago y obligaciones",
              descripcion: "El ciudadano consulta una obligación y realiza o acredita su pago",
              casos:
                "Descarga de factura, ROP y certificados de pago (Hacienda), Pago compensatorio (IDU)",
              flujo: "Preparo → Mi solicitud (Incluye pago) → Gestiono → Respuesta",
            },
          },
          {
            id: "tip-5",
            cells: {
              tipologia: "T5. Solicitud con radicación y anexos",
              descripcion: "El ciudadano radica una solicitud, adjunta documentos y recibe número de radicado",
              casos: "Legalización de documentos para estudiar en el exterior (SED)",
              flujo: "Preparo → Mi solicitud (Cargue de documentos) → Respuesta",
            },
          },
          {
            id: "tip-6",
            cells: {
              tipologia: "T6. Inscripción o registro",
              descripcion:
                "El ciudadano se inscribe en un programa, convocatoria o registro distrital, acredita requisitos y queda incorporado con un identificador de inscripción",
              casos: "Salvando patas (Cuerpo de Bomberos de Bogotá)",
              flujo: "Preparo → Mi solicitud → Gestiono → Respuesta",
            },
          },
        ],
      },
    },
  },
  {
    id: "int-momentos-texto",
    type: "texto",
    order: 17,
    content: {
      text: {
        html: `<h3>3.2 Estructura común de momentos</h3>

<p>Todo trámite y/o servicio integrado se organiza en cinco momentos comunes: <code>M1 Conozco</code>, <code>M2 Preparo</code>, <code>M3 Mi solicitud</code>, <code>M4 Gestiono</code> y <code>M5 Respuesta</code>. Cada momento agrupa uno o varios pasos del trámite y/o servicio y permite estructurar de manera estandarizada la experiencia de extremo a extremo en el Portal Transaccional. Su aplicación se adapta a las características y tipología de la oferta, manteniendo una estructura común de integración.</p>

<p>Las denominaciones de estos momentos podrán ser revisadas y ajustadas a partir del análisis transversal de la agrupación de pasos de los trámites y servicios, con el propósito de fortalecer su estandarización y comprensión. Cualquier ajuste que se adopte deberá incorporarse como parte del estándar definido en esta Guía y no como una parametrización particular para cada trámite o servicio.</p>

<p>A continuación, se describe el propósito y alcance de cada momento:</p>

<ul>
<li><strong>Conozco (M1):</strong> previo al flujo, consulta de la ficha del trámite en el Portal (requisitos, costos, tiempo estimado) y botón de inicio. No captura datos ni constituye un paso del flujo.</li>
<li><strong>Preparo (M2) (opcional):</strong> momento previo al flujo que contempla, cuando aplique, la autenticación de la ciudadanía y la verificación de prerrequisitos, condiciones o criterios de elegibilidad. Puede apoyarse en los Building Blocks de <code>Identidad y acceso</code> e <code>Interoperabilidad</code>, según las características del trámite y/o servicio.</li>
<li><strong>Mi solicitud (M3):</strong> momento en el que la ciudadanía diligencia o confirma información y, cuando aplica, aporta documentos, otorga consentimientos o realiza pagos. Puede incorporar, según corresponda, los Building Blocks de <code>Pagos</code>, <code>Registros digitales</code> e <code>Interoperabilidad</code>, aplicando los componentes y patrones definidos en el <code>KIT UI</code> del Portal disponibles en la biblioteca digital.</li>
<li><strong>Gestiono (M4):</strong> momento en el que se realizan las actuaciones necesarias para continuar o resolver el trámite y/o servicio, como citas, inspecciones, validaciones o gestiones a cargo de la entidad. Puede apoyarse, según corresponda, en los Building Blocks de <code>Flujo de trabajo</code>, <code>Programación</code>, <code>Mensajería</code> e <code>Interoperabilidad</code>, permitiendo a la ciudadanía conocer el estado de su solicitud.</li>
<li><strong>Respuesta (M5) (cierre):</strong> momento en el que se comunica o entrega a la ciudadanía el resultado del trámite y/o servicio y se confirma su finalización. Puede incorporar, según corresponda, los Building Blocks de <code>Mensajería</code>, <code>Firma electrónica</code>, <code>Registros digitales</code> y <code>Encuesta de satisfacción</code>, así como las capacidades de trazabilidad definidas para el Portal.</li>
</ul>`,
      },
    },
  },
  {
    id: "int-nota-momentos",
    type: "alerta",
    order: 18,
    content: {
      alert: {
        variant: "info",
        title: "Nota",
        message:
          "La relación de Building Blocks por momento es de referencia y no limitativa. Su asociación se determina según los pasos y características de cada trámite y/o servicio, considerando la evolución funcional y técnica del Portal, la incorporación de nuevas funcionalidades y las liberaciones periódicas (releases) de sus componentes.",
      },
    },
  },
  {
    id: "int-diagrama-momentos",
    type: "componente",
    order: 19,
    content: {
      component: {
        componentId: "diagrama-momentos-tipologias",
        componentName: "Estructura común de momentos (M1–M5) por tipología",
        description:
          "Visualización interactiva de los cinco momentos comunes del Portal Transaccional y su comportamiento según las tipologías T1–T6.",
        props: {
          title: "Estructura común de momentos (M1–M5) por tipología",
          caption:
            "Selecciona una tipología (T1–T6) para revisar qué momentos integran el flujo estándar y qué Building Blocks intervienen como referencia.",
        },
      },
    },
  },
  {
    id: "int-reglas-eventos-emi",
    type: "texto",
    order: 20,
    content: {
      text: {
        html: `<h3>3.3 Reglas de análisis funcional y simplificación</h3>

<ul>
<li><strong>Oportunidades de racionalización:</strong> las oportunidades de simplificación, optimización o eliminación de requisitos, pasos o documentos identificadas durante la integración deberán ser documentadas y comunicadas a la entidad responsable para su análisis y gestión. Cuando impliquen modificaciones al trámite, la entidad deberá gestionar su racionalización y actualización en el Sistema Único de Información de Trámites (<code>SUIT</code>), de conformidad con la normativa y los lineamientos establecidos por el Departamento Administrativo de la Función Pública (<code>DAFP</code>), previo a su implementación en el Portal Transaccional.</li>
<li><strong>Prerrequisitos condicionales:</strong> el paso se incluye únicamente cuando el trámite tiene prerrequisitos verificables contra los servicios de la entidad; su aplicabilidad se decide en la fase de levantamiento y se documenta en la ficha de tipificación del trámite.</li>
<li><strong>Trazabilidad de cambios al flujo:</strong> toda modificación al flujo estándar que surja del análisis funcional de un trámite (adición, eliminación o reordenamiento de un paso) se valida primero en el prototipo (mockup) con la entidad antes de incorporarse a la biblioteca de flujos estándar, evitando que un ajuste puntual quede como excepción no documentada.</li>
<li><strong>Cierre condicionado a criterios mínimos:</strong> el análisis funcional de un trámite no se da por cerrado hasta verificar los diez criterios mínimos de integración (Tabla 2 de este documento), en particular el alcance acotado y el prototipo validado.</li>
</ul>

<h3>3.4 Eventos de dominio por tipología</h3>

<p>Las integraciones deberán garantizar la trazabilidad de los eventos relevantes del trámite o servicio mediante las capacidades dispuestas por el Portal Transaccional. La estructura, reglas de emisión, contratos de datos y demás especificaciones de implementación se desarrollan en los documentos técnicos complementarios definidos por la Secretaría General.</p>

<p>Las reglas de emisión de los eventos de dominio (el momento de la emisión frente a la persistencia, la propiedad del agregado, la inmutabilidad del contrato, la emisión de un evento por agregado y la información prohibida en el payload) no se detallan en este documento. Deben verificarse en los documentos técnicos complementarios definidos por la Secretaría General, disponibles en la biblioteca del proyecto.</p>

<h3>3.5 Registro de transacciones en EMI</h3>

<p>La Interfaz de Administración Empresarial (<code>EMI</code>) es el backoffice del Portal Transaccional dispuesto para la gestión y administración de información y funcionalidades asociadas a la oferta distrital, puntos y canales de atención, rutas de servicio, parámetros funcionales, pagos y transacciones, entidades, usuarios y otras capacidades del Portal.</p>

<p>Su utilización dependerá de los roles, permisos y funcionalidades habilitadas para cada actor. El detalle de sus funcionalidades, perfiles, procedimientos de administración y su articulación con los Building Blocks y demás componentes del Portal se desarrollará en los Manuales funcionales, técnicos y de administración de <code>EMI</code> y <code>CMS</code>, conforme a su evolución y liberaciones.</p>`,
      },
    },
  },

  /* ======================================================================== */
  /* 6. CAPACIDADES COMPARTIDAS PARA LA INTEGRACIÓN                           */
  /* ======================================================================== */
  {
    id: "int-capacidades-intro",
    type: "texto",
    order: 21,
    content: {
      text: {
        html: `<h2>4. Capacidades compartidas para la integración</h2>

<p>Los Building Blocks son capacidades reutilizables del Portal Transaccional que permiten resolver necesidades comunes de los trámites y servicios integrados. Su aplicación se determina según las características de la oferta y busca evitar desarrollos particulares cuando exista una capacidad compartida disponible.</p>

<h3>4.1 Catálogo y criterio de aplicación</h3>

<p>El Portal expone un catálogo de Building Blocks con un criterio metodológico de incorporación para cada uno. La Tabla 4 de este documento indica, por capacidad, cuándo su uso es obligatorio y cuándo depende de las características del trámite.</p>`,
      },
    },
  },
  {
    id: "int-tabla-4-catalogo-bb",
    type: "matrix",
    order: 22,
    content: {
      matrix: {
        title: "Tabla 4. Catálogo de Building Blocks y criterio metodológico de incorporación",
        description:
          "Relación de Building Blocks disponibles en el Portal Transaccional y su criterio de obligatoriedad o aplicabilidad.",
        columns: [
          { key: "bb", label: "Building Block" },
          { key: "criterio", label: "Criterio de aplicación" },
        ],
        rows: [
          {
            id: "bb-1",
            cells: {
              bb: "Interoperabilidad",
              criterio:
                "Obligatorio en todo paso que consulte el portal transaccional en un sistema de la entidad integrada",
            },
          },
          {
            id: "bb-2",
            cells: {
              bb: "Observabilidad",
              criterio:
                "Obligatorio para todas las tipologías de trámite; se aplica en el paso de cierre y en todo paso crítico del flujo",
            },
          },
          {
            id: "bb-3",
            cells: {
              bb: "Identidad y acceso",
              criterio:
                "Opcional como regla general; se aplica en el momento M2 Preparo cuando el trámite requiera autenticación",
            },
          },
          {
            id: "bb-4",
            cells: {
              bb: "EventStore",
              criterio:
                "Obligatorio para todas las tipologías de trámite; se aplica en el paso de resolución para trazabilidad y reconstrucción del caso",
            },
          },
          {
            id: "bb-5",
            cells: {
              bb: "Consentimiento",
              criterio:
                "Obligatorio cuando se traten datos personales o se requiera autorización expresa",
            },
          },
          {
            id: "bb-6",
            cells: {
              bb: "Firma electrónica",
              criterio: "Aplica cuando el trámite exige manifestación de voluntad con valor probatorio",
            },
          },
          {
            id: "bb-7",
            cells: {
              bb: "Integración DWH SGAMB",
              criterio: "Obligatorio para trámites cuyos indicadores alimenten la analítica distrital",
            },
          },
          {
            id: "bb-8",
            cells: {
              bb: "Registro",
              criterio:
                "Obligatorio en tipología T6; aplica además en trámites que requieren creación o actualización de perfil ciudadano",
            },
          },
          {
            id: "bb-9",
            cells: {
              bb: "Pagos",
              criterio: "Aplica en tipología T4; se articula con el Ecosistema Distrital de recaudo",
            },
          },
          {
            id: "bb-10",
            cells: {
              bb: "Programación (Scheduler)",
              criterio: "Aplica cuando se requiere ejecutar tareas posteriores a la ejecución del trámite",
            },
          },
          {
            id: "bb-11",
            cells: {
              bb: "Flujo de trabajo (Workflow)",
              criterio: "Aplica cuando la resolución requiere trámite interno con estados",
            },
          },
          {
            id: "bb-12",
            cells: {
              bb: "Registros digitales",
              criterio: "Aplica para la custodia de documentos generados o anexados",
            },
          },
          {
            id: "bb-13",
            cells: {
              bb: "Mensajería",
              criterio: "Obligatorio cuando exista notificación al ciudadano tras la resolución",
            },
          },
          {
            id: "bb-14",
            cells: {
              bb: "Encuesta de satisfacción",
              criterio: "Obligatorio al cierre de todo trámite integrado",
            },
          },
          {
            id: "bb-15",
            cells: {
              bb: "SIG / GIS",
              criterio: "Aplica en trámites con componente territorial o de predio",
            },
          },
        ],
      },
    },
  },
  {
    id: "int-matriz-asociacion-intro",
    type: "texto",
    order: 23,
    content: {
      text: {
        html: `<h3>4.2 Matriz de asociación mínima por tipología</h3>

<p>Sobre el catálogo anterior, cada tipología define una asociación mínima de Building Blocks que debe cumplirse en toda integración. La Tabla 5 de este documento consolida esa asociación para las seis tipologías del numeral 3.1 de este documento. Esta asociación opera como estándar funcional de integración y parametrización. Por ello, la Tabla 5 (continuación) establece, para cada Building Block, el momento y el paso del flujo estándar en que se aplica (numeral 3.2 de este documento) y el componente en el que se parametriza: Portal Transaccional, <code>EMI</code>, <code>CMS</code> o <code>KIT UI</code>. De esta forma, la definición funcional de cada trámite se traslada de manera directa y verificable a su configuración, y se mantiene la trazabilidad entre tipologías, momentos, pasos y Building Blocks a lo largo del ciclo de integración.</p>`,
      },
    },
  },
  {
    id: "int-componente-matriz-bb",
    type: "componente",
    order: 24,
    content: {
      component: {
        componentId: "matriz-asociacion-bb",
        componentName:
          "Tabla 5. Estándar de asociación de Building Blocks por tipología de trámite y/o servicio",
        description:
          "Matriz interactiva de obligatoriedad por tipología (T1 a T6) para los 11 Building Blocks transversales.",
        props: {
          title:
            "Tabla 5. Estándar de asociación de Building Blocks por tipología de trámite y/o servicio",
          caption:
            "Filtra por tipología (T1–T6) para consultar rápidamente los Building Blocks obligatorios, opcionales o no aplicables.",
        },
      },
    },
  },
  {
    id: "int-tabla-5-continuacion",
    type: "matrix",
    order: 25,
    content: {
      matrix: {
        title:
          "Tabla 5 (continuación). Trazabilidad del estándar de asociación con momentos, pasos y parametrización",
        description:
          "Correspondencia entre cada Building Block, el momento y paso del flujo estándar en que se aplica y el componente donde se parametriza.",
        columns: [
          { key: "bb", label: "Building Block" },
          { key: "momentoPaso", label: "Momento y paso del flujo estándar" },
          { key: "parametrizacion", label: "Parametrización (Portal / EMI / CMS / KIT UI)" },
        ],
        rows: [
          {
            id: "traz-1",
            cells: {
              bb: "Identidad y acceso",
              momentoPaso: "M2 Preparo: autenticación federada o con credenciales verificables",
              parametrizacion:
                "Portal Transaccional: configuración / desarrollo de la autenticación del flujo. KIT UI: componente de identificación",
            },
          },
          {
            id: "traz-2",
            cells: {
              bb: "Interoperabilidad",
              momentoPaso:
                "M2 a M4: pasos que consultan o envían información a los sistemas de la entidad",
              parametrizacion:
                "Portal Transaccional: servicios asociados a cada paso. EMI: parámetros funcionales del servicio, en caso de ser requerido.",
            },
          },
          {
            id: "traz-3",
            cells: {
              bb: "Programación (Scheduler)",
              momentoPaso: "M5 Respuesta: tareas posteriores a la ejecución del trámite",
              parametrizacion: "EventStore: parámetros de programación de tareas",
            },
          },
          {
            id: "traz-4",
            cells: {
              bb: "Flujo de trabajo (Workflow)",
              momentoPaso: "M4 Gestiono: trámite interno con estados",
              parametrizacion: "Portal Transaccional: visualización del estado al ciudadano",
            },
          },
          {
            id: "traz-5",
            cells: {
              bb: "Pagos",
              momentoPaso: "M3 Mi solicitud: paso de pago (T4)",
              parametrizacion: "Portal Transaccional: paso de pago. KIT UI: Web Component de pagos Bogotá",
            },
          },
          {
            id: "traz-6",
            cells: {
              bb: "Registros digitales",
              momentoPaso:
                "M3 Mi solicitud: cargue de documentos. M5 Respuesta: custodia del documento generado",
              parametrizacion:
                "Portal Transaccional: pasos de cargue y entrega. KIT UI: componente de cargue de archivos",
            },
          },
          {
            id: "traz-7",
            cells: {
              bb: "Mensajería",
              momentoPaso: "M4 Gestiono y M5 Respuesta: notificación al ciudadano",
              parametrizacion: "CMS: contenido de los mensajes",
            },
          },
          {
            id: "traz-8",
            cells: {
              bb: "Consentimiento",
              momentoPaso: "M3 Mi solicitud: autorización para el tratamiento de datos",
              parametrizacion:
                "Portal Transaccional: paso de autorización. CMS: textos de autorización. KIT UI: componente de consentimiento",
            },
          },
          {
            id: "traz-9",
            cells: {
              bb: "EventStore",
              momentoPaso:
                "M3 Mi solicitud (inicio) y M5 Respuesta (resolución): emisión de eventos de dominio",
              parametrizacion:
                "Portal Transaccional: emisión de eventos conforme a los documentos técnicos complementarios definidos por la Secretaría General",
            },
          },
          {
            id: "traz-10",
            cells: {
              bb: "Observabilidad",
              momentoPaso: "M5 Respuesta y todo paso crítico del flujo",
              parametrizacion: "Portal Transaccional: monitoreo de pasos y servicios",
            },
          },
          {
            id: "traz-11",
            cells: {
              bb: "Encuesta de satisfacción",
              momentoPaso: "M5 Respuesta: cierre del trámite",
              parametrizacion: "Portal Transaccional: paso de cierre. KIT UI: componente de encuesta",
            },
          },
        ],
      },
    },
  },
  {
    id: "int-nota-tabla-5",
    type: "alerta",
    order: 26,
    content: {
      alert: {
        variant: "info",
        title: "Nota",
        message:
          "Esta asociación constituye el estándar funcional para la integración de las tipologías de trámites y/o servicios y orienta su parametrización e implementación en el Portal Transaccional, EMI, CMS y KIT UI, según corresponda. El estándar podrá actualizarse y versionarse conforme evolucionen las tipologías, funcionalidades, Building Blocks y liberaciones del Portal, manteniendo la trazabilidad entre tipologías, momentos, pasos y Building Blocks.",
      },
    },
  },
  {
    id: "int-componentes-experiencia",
    type: "texto",
    order: 27,
    content: {
      text: {
        html: `<h3>4.3 Componentes reutilizables de experiencia</h3>

<p>La oferta integrada deberá utilizar los componentes, patrones de interacción y estándares de experiencia definidos para el Portal Transaccional, evitando desarrollos particulares cuando exista un componente reutilizable disponible. Las especificaciones de experiencia, interfaz, comportamiento, accesibilidad y contenido se desarrollan en el <code>KIT UI</code> del Portal Transaccional y demás instrumentos de diseño y especificaciones de componentes definidos por la Secretaría General.</p>`,
      },
    },
  },

  /* ======================================================================== */
  /* 7. INTEGRACIÓN ORIENTADA A LA GENERACIÓN DE VALOR                        */
  /* ======================================================================== */
  {
    id: "int-generacion-valor-intro",
    type: "texto",
    order: 28,
    content: {
      text: {
        html: `<h2>5. Integración orientada a la generación de valor</h2>

<p>Integrar no es replicar en digital el funcionamiento actual del trámite. Cada integración debe aprovechar las capacidades transversales del Portal para simplificar, optimizar y enriquecer el proceso cuando resulte pertinente.</p>

<h3>5.1 Habilitadores de valor</h3>

<p>Los habilitadores de valor son las capacidades del Portal que permiten mejorar el trámite más allá de su digitalización literal. La Tabla 6 de este documento relaciona cada habilitador con el resultado concreto que habilita en la ejecución.</p>`,
      },
    },
  },
  {
    id: "int-tabla-6-habilitadores",
    type: "matrix",
    order: 29,
    content: {
      matrix: {
        title: "Tabla 6. Habilitadores de generación de valor y su evidencia en la ejecución",
        description:
          "Capacidades transversales del Portal Transaccional y resultado concreto que habilitan en la ejecución del trámite.",
        columns: [
          { key: "habilitador", label: "Habilitador" },
          { key: "queHabilita", label: "Qué habilita" },
        ],
        rows: [
          {
            id: "hab-1",
            cells: {
              habilitador: "Eliminación de datos redundantes",
              queHabilita: "No pedir al ciudadano información que el Distrito ya tiene",
            },
          },
          {
            id: "hab-2",
            cells: {
              habilitador: "Verificación anticipada de prerrequisitos",
              queHabilita: "Evitar recorridos que terminarán en rechazo",
            },
          },
          {
            id: "hab-3",
            cells: {
              habilitador: "Resolución inmediata",
              queHabilita: "Entregar el resultado en línea en lugar de radicar y esperar",
            },
          },
          {
            id: "hab-4",
            cells: {
              habilitador: "Trazabilidad y analítica",
              queHabilita: "Medir tiempos, abandonos y puntos de fricción por paso",
            },
          },
          {
            id: "hab-5",
            cells: {
              habilitador: "Racionalización",
              queHabilita: "Proponer supresión de requisitos o pasos no exigidos por el SUIT",
            },
          },
          {
            id: "hab-6",
            cells: {
              habilitador: "Lenguaje claro",
              queHabilita:
                "Evita a la ciudadanía interponer PQRD sobre información que no resulta clara en la ficha del trámite o servicio dispuesto en el portal transaccional",
            },
          },
        ],
      },
    },
  },
  {
    id: "int-criterios-pertinencia",
    type: "texto",
    order: 30,
    content: {
      text: {
        html: `<h3>5.2 Criterios de pertinencia</h3>

<p>Una capacidad se incorpora cuando aporta valor demostrable. Se aplican los siguientes filtros antes de ampliar el alcance funcional de una integración:</p>

<ul>
<li><strong>Reducción verificable:</strong> reduce pasos, tiempos o documentos exigidos al ciudadano de forma verificable.</li>
<li><strong>Viabilidad técnica:</strong> es compatible con la capacidad técnica real de la entidad, verificada en los criterios mínimos de integración (numeral 2.2 de este documento).</li>
<li><strong>Reutilización:</strong> es reutilizable por otras entidades de la misma tipología y no genera un desarrollo particular.</li>
</ul>`,
      },
    },
  },

  /* ======================================================================== */
  /* 8. INSTRUMENTOS PARA LA GESTIÓN DE LA INTEGRACIÓN                        */
  /* ======================================================================== */
  {
    id: "int-instrumentos-intro",
    type: "texto",
    order: 31,
    content: {
      text: {
        html: `<h2>6. Instrumentos para la gestión de la integración</h2>

<p>Los instrumentos de este capítulo soportan y evidencian las fases del ciclo de integración definidas en el numeral 2.1 de este documento, y no constituyen una ruta adicional ni paralela a dichas fases. La Tabla 7 relaciona los instrumentos que requieren participación, información o validación de la entidad, la fase en que se utilizan, el resultado que generan y el rol de la entidad en cada uno.</p>

<p>Los instrumentos de gestión interna, operativa o contractual de la Secretaría General y/o de la UT, como la bitácora de avances, el semáforo, el informe gerencial y la historia de usuario para aprobación de la <code>SGAMB</code>, se gestionan en los instrumentos internos correspondientes y no hacen parte de esta Guía.</p>`,
      },
    },
  },
  {
    id: "int-tabla-7-instrumentos",
    type: "matrix",
    order: 32,
    content: {
      matrix: {
        title: "Tabla 7. Instrumentos de soporte y evidencia de las fases de integración",
        description:
          "Instrumentos que requieren participación, información o validación de la entidad distrital.",
        columns: [
          { key: "instrumento", label: "Instrumento" },
          { key: "fase", label: "Fase en que se utiliza" },
          { key: "resultado", label: "Resultado esperado" },
          { key: "rol", label: "Rol de la entidad" },
        ],
        rows: [
          {
            id: "inst-1",
            cells: {
              instrumento: "Cuestionario técnico",
              fase: "Fase 2. Levantamiento",
              resultado: "Aplicabilidad del paso de prerrequisitos definida y código SUIT identificado",
              rol: "Diligencia la información técnica y flujo funcional del trámite",
            },
          },
          {
            id: "inst-2",
            cells: {
              instrumento: "Documentación de pasos",
              fase: "Fase 2. Levantamiento",
              resultado: "Pasos numerados con obligatoriedad (registrado en el cuestionario técnico)",
              rol: "Suministra y valida los pasos del trámite",
            },
          },
          {
            id: "inst-3",
            cells: {
              instrumento: "Lista de verificación de criterios mínimos",
              fase: "Cierre de la fase 2. Levantamiento",
              resultado: "Aprobación o devolución con pendientes explícitos hacia la entidad",
              rol: "Recibe el resultado y atiende los pendientes",
            },
          },
          {
            id: "inst-4",
            cells: {
              instrumento: "Prototipo (mockup) sobre flujo estándar",
              fase: "Fases 2. Levantamiento y 3. Desarrollo",
              resultado: "Conformidad formal de la entidad sobre el flujo propuesto",
              rol: "Valida el flujo y emite su conformidad",
            },
          },
          {
            id: "inst-5",
            cells: {
              instrumento: "Acuerdo de interoperabilidad y anexo técnico",
              fase: "Fases 2. Levantamiento a 5. Producción",
              resultado: "Habilitante jurídico para la puesta en producción",
              rol: "Suscribe el acuerdo y su anexo técnico",
            },
          },
        ],
      },
    },
  },

  /* ======================================================================== */
  /* 9. EXPERIENCIA CIUDADANA EN LA INTEGRACIÓN                               */
  /* ======================================================================== */
  {
    id: "int-experiencia-ciudadana",
    type: "texto",
    order: 33,
    content: {
      text: {
        html: `<h2>7. Experiencia ciudadana en la integración</h2>

<p>La oferta integrada al Portal Transaccional deberá mantener una experiencia homogénea, accesible, clara y centrada en la ciudadanía. Para ello, las entidades deberán aplicar los patrones, componentes y criterios definidos en el <code>KIT UI</code> y en los lineamientos e instrumentos de experiencia ciudadana digital vigentes. Este capítulo establece los principios y condiciones generales de experiencia ciudadana que deben cumplir las integraciones, sin desarrollar especificaciones detalladas de diseño e implementación.</p>

<p>La experiencia se estructura a partir de los momentos y pasos definidos para el trámite y/o servicio, sin perjuicio de que la asociación entre tipologías, momentos, pasos y Building Blocks se conserve en el estándar funcional de integración definido en el numeral 4.2 de esta Guía y se desarrolle en los instrumentos técnicos correspondientes. Su representación y comportamiento en la interfaz se desarrollan en el <code>KIT UI</code> y demás especificaciones de componentes.</p>

<p><strong>Principio “Solo Una Vez”.</strong> La integración deberá evitar solicitar a la ciudadanía información o documentos que puedan obtenerse legítimamente mediante las capacidades de interoperabilidad disponibles, de acuerdo con las condiciones aplicables a cada trámite y/o servicio.</p>

<p><strong>Lenguaje claro y contenido.</strong> La información, instrucciones, mensajes y respuestas presentadas a la ciudadanía deberán utilizar lenguaje claro, comprensible y orientado a facilitar la realización del trámite y/o servicio, conforme a los lineamientos de experiencia ciudadana digital aplicables.</p>

<p>El detalle sobre navegación bidimensional, asistentes por pasos, formularios y número de campos, estados visuales, colores, reglas detalladas de UX Writing y ejemplos de aplicación (antes/después), así como las demás especificaciones de componentes, accesibilidad, mensajes y patrones de interacción, se desarrolla en el <code>KIT UI</code> y en los demás instrumentos especializados de experiencia y componentes. Estos documentos se integrarán y mantendrán actualizados en la Biblioteca Digital, junto con esta Guía.</p>`,
      },
    },
  },

  /* ======================================================================== */
  /* 10. ANEXOS                                                               */
  /* ======================================================================== */
  {
    id: "int-anexos",
    type: "texto",
    order: 34,
    content: {
      text: {
        html: `<h2>8. Anexos</h2>

<p>La presente Guía se complementa con guías, lineamientos, estándares, manuales, especificaciones y demás instrumentos especializados que desarrollan los diferentes ámbitos de la integración de trámites y/o servicios al Portal Transaccional.</p>

<p>Estos instrumentos conforman el ecosistema documental de la integración y estarán disponibles para consulta en la Biblioteca Digital, como repositorio de referencia para acceder a sus versiones vigentes y aprobadas.</p>

<p>Hacen parte de este ecosistema documental, entre otros:</p>

<ol>
<li>Guía de Autenticación para la Integración de Oferta Distrital.</li>
<li>Guía de Interoperabilidad para la Integración de Oferta Distrital.</li>
<li>Guía de Vinculación de Soluciones Compartidas y/o Building Blocks del Portal Transaccional.</li>
<li>Guía de Post-implementación y Soporte, junto con sus anexos complementarios.</li>
<li>KIT UI del Portal Transaccional.</li>
<li>Manuales funcionales, técnicos y de administración de <code>EMI</code> y <code>CMS</code>.</li>
<li>Los demás lineamientos, estándares, especificaciones e instrumentos que se definan como parte de la evolución funcional y técnica del Portal Transaccional.</li>
</ol>

<p>Los documentos que se encuentren en construcción se incorporarán a la Biblioteca Digital una vez cuenten con una versión aprobada y vigente.</p>`,
      },
    },
  },
];

export const INTEGRACION_DISTRITAL_CMS_GUIDE: GuiaVinculacion = normalizeGuia({
  id: "guia-integracion-distrital",
  number: "1.1",
  numeroIdentificador: "1.1",
  title: INTEGRACION_DISTRITAL_METADATA.title,
  titulo: INTEGRACION_DISTRITAL_METADATA.title,
  slug: "integracion-distrital",
  summary: INTEGRACION_DISTRITAL_METADATA.subtitle,
  resumenEjecutivo: INTEGRACION_DISTRITAL_METADATA.subtitle,
  category: "Interoperabilidad",
  categoria: "Interoperabilidad",
  status: "Publicado",
  estado: "Publicado",
  audiences: ["Directivo", "Ingeniería", "UX / UI"],
  audiencias: ["Directivo", "Ingeniería", "UX / UI"],
  accessibilityLevel: "WCAG 2.2 AA",
  nivelAccesibilidad: "WCAG 2.2 AA",
  badges: [
    "Portal Transaccional",
    "Decreto 640 de 2025",
    "Tipologías T1–T6",
    "Momentos M1–M5",
    "Building Blocks",
  ],
  repoUrl: "https://github.com/alcaldia-bogota/portal-transaccional",
  relatedGuides: ["guia-diseno-usabilidad", "guia-interoperabilidad"],
  author: "Alcaldía de Bogotá",
  autor: "Alcaldía de Bogotá",
  createdAt: "2026-08-15T09:00:00.000Z",
  updatedAt: "2026-12-16T20:00:00.000Z",
  blocks: INTEGRACION_DISTRITAL_CONTENT_BLOCKS,
  bloquesContenido: INTEGRACION_DISTRITAL_CONTENT_BLOCKS,
});

