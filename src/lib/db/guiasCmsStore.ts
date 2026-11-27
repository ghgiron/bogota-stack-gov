import { BB_CONSENT_CMS_GUIDE } from "@/data/bb-consent-data";
import {
  type AudienceType,
  type GuiaVinculacion,
  type GuideFilter,
  type GuideStatus,
  normalizeGuia,
} from "@/types/guide";

const RAW_INITIAL_GUIDES: Record<string, unknown>[] = [
  {
    id: "guia-integracion-distrital",
    number: "1.1",
    numeroIdentificador: "1.1",
    title: "Guía de Integración Distrital al Portal Transaccional",
    titulo: "Guía de Integración Distrital al Portal Transaccional",
    slug: "integracion-distrital",
    summary:
      "Niveles de madurez distrital, Índice de Adopción e Integración (IAI) y momentos de experiencia para integrar trámites al Portal Transaccional de la Alcaldía de Bogotá.",
    resumenEjecutivo:
      "Niveles de madurez distrital, Índice de Adopción e Integración (IAI) y momentos de experiencia para integrar trámites al Portal Transaccional de la Alcaldía de Bogotá.",
    category: "Interoperabilidad",
    status: "Publicado",
    audiences: ["Directivo"],
    accessibilityLevel: "WCAG 2.2 AA",
    badges: ["Portal Transaccional", "Madurez Distrital", "IAI"],
    repoUrl: "https://github.com/alcaldia-bogota/portal-transaccional",
    relatedGuides: ["guia-diseno-usabilidad", "guia-interoperabilidad"],
    author: "Alcaldía de Bogotá",
    createdAt: "2026-08-15T09:00:00.000Z",
    updatedAt: "2026-09-15T14:30:00.000Z",
    blocks: [
      {
        id: "b-1",
        type: "texto",
        order: 1,
        content: {
          text: {
            html: "<h2>1. Niveles de Madurez Distrital</h2><p>Marco vinculante de madurez técnica y operativa que acreditan las entidades de la Alcaldía de Bogotá para homologar sus trámites en el Portal Transaccional.</p>",
          },
        },
      },
      {
        id: "b-2",
        type: "componente",
        order: 2,
        content: {
          component: {
            componentId: "maturity-matrix",
            componentName: "Niveles de Madurez Distrital",
            description: "Selector interactivo de los 4 niveles de madurez y sus 5 dimensiones.",
          },
        },
      },
      {
        id: "b-3",
        type: "componente",
        order: 3,
        content: {
          component: {
            componentId: "iai-formula",
            componentName: "Índice de Adopción e Integración (IAI)",
            description: "Criterios y pesos de evaluación del avance de cada entidad.",
          },
        },
      },
    ],
  },
  {
    id: "guia-diseno-usabilidad",
    number: "1.2",
    numeroIdentificador: "1.2",
    title: "Diseño y Usabilidad",
    titulo: "Diseño y Usabilidad",
    slug: "diseno-y-usabilidad",
    summary:
      "Patrones de interacción, navegación paso a paso, formularios de una sola vez y principios de diseño público centrados en la ciudadanía.",
    resumenEjecutivo:
      "Patrones de interacción, navegación paso a paso, formularios de una sola vez y principios de diseño público centrados en la ciudadanía.",
    category: "Diseño y UX",
    status: "Publicado",
    audiences: ["UX / UI"],
    accessibilityLevel: "WCAG 2.2 AA",
    badges: ["Stepper", "Formularios", "Once-Only", "Usabilidad"],
    repoUrl: "https://github.com/alcaldia-bogota/kit-ui-components",
    relatedGuides: ["guia-integracion-distrital", "guia-lenguaje-claro"],
    author: "Alcaldía de Bogotá",
    createdAt: "2026-08-20T10:00:00.000Z",
    updatedAt: "2026-09-18T16:00:00.000Z",
    blocks: [
      {
        id: "b-4",
        type: "texto",
        order: 1,
        content: {
          text: {
            html: "<h2>1. Modelo Bidimensional de Navegación</h2><p>El portal transaccional de la Alcaldía de Bogotá opera sobre un eje de 5 momentos de experiencia y un flujo paso a paso bajo el principio de una sola vez.</p>",
          },
        },
      },
      {
        id: "b-5",
        type: "componente",
        order: 2,
        content: {
          component: {
            componentId: "stepper",
            componentName: "Navegación Paso a Paso",
            description:
              "Flujo progresivo con validación accesible y autoguardado para la ciudadanía.",
          },
        },
      },
      {
        id: "b-6",
        type: "alerta",
        order: 3,
        content: {
          alert: {
            variant: "info",
            title: "Principio Once-Only",
            message:
              "Prohibido solicitar documentos que ya reposen en bases de la Alcaldía de Bogotá o del Estado.",
          },
        },
      },
    ],
  },
  {
    id: "guia-lenguaje-claro",
    number: "1.3",
    numeroIdentificador: "1.3",
    title: "Contenido y Lenguaje Claro",
    titulo: "Contenido y Lenguaje Claro",
    slug: "lenguaje-claro",
    summary:
      "Guía de redacción, microcopy accesible, tono institucional empático, uso de «ciudadanía» y eliminación de barreras léxicas.",
    resumenEjecutivo:
      "Guía de redacción, microcopy accesible, tono institucional empático, uso de «ciudadanía» y eliminación de barreras léxicas.",
    category: "Diseño y UX",
    status: "Publicado",
    audiences: ["UX / UI"],
    accessibilityLevel: "WCAG 2.2 AA",
    badges: ["Redacción", "Lenguaje Claro", "Accesibilidad Cognitiva"],
    repoUrl: "https://github.com/alcaldia-bogota/lenguaje-claro-docs",
    relatedGuides: ["guia-diseno-usabilidad", "guia-accesibilidad-digital"],
    author: "Alcaldía de Bogotá",
    createdAt: "2026-09-01T08:00:00.000Z",
    updatedAt: "2026-09-24T15:00:00.000Z",
    blocks: [
      {
        id: "b-9",
        type: "texto",
        order: 1,
        content: {
          text: {
            html: "<h2>1. Voz y Tono Institucional</h2><p>La voz de la Alcaldía de Bogotá es participativa, simple y transparente. El tono transaccional es cercano, conciso y directo, utilizando siempre la segunda persona del singular ('tú').</p>",
          },
        },
      },
      {
        id: "b-10",
        type: "alerta",
        order: 2,
        content: {
          alert: {
            variant: "error",
            title: "Prohibición de Símbolos Inaccesibles (@, x, e)",
            message:
              "Prohibido el uso de símbolos que rompen la síntesis fonética en lectores de pantalla (NVDA, JAWS). Usar obligatoriamente 'la ciudadanía'.",
          },
        },
      },
      {
        id: "b-11",
        type: "componente",
        order: 3,
        content: {
          component: {
            componentId: "checklist",
            componentName: "Checklist de Verificación de Lenguaje Claro",
            description: "Auditoría en 6 criterios con medidor de índice de claridad distrital.",
          },
        },
      },
    ],
  },
  {
    id: "guia-interoperabilidad",
    number: "1.4",
    numeroIdentificador: "1.4",
    title: "Interoperabilidad Distrital",
    titulo: "Interoperabilidad Distrital",
    slug: "interoperabilidad",
    summary:
      "Arquitectura de integración segura con el bus de servicios, mensajería de eventos, políticas mTLS y cliente oficial @bogota/interop-sdk.",
    resumenEjecutivo:
      "Arquitectura de integración segura con el bus de servicios, mensajería de eventos, políticas mTLS y cliente oficial @bogota/interop-sdk.",
    category: "Interoperabilidad",
    status: "Publicado",
    audiences: ["Ingeniería"],
    accessibilityLevel: "N/A",
    badges: ["mTLS", "Eventos", "OpenAPI 3.1", "Seguridad"],
    repoUrl: "https://github.com/alcaldia-bogota/interop-sdk",
    relatedGuides: ["guia-autenticacion", "guia-bb-implementacion-tecnica"],
    author: "Alcaldía de Bogotá",
    createdAt: "2026-09-02T12:00:00.000Z",
    updatedAt: "2026-09-21T18:00:00.000Z",
    blocks: [
      {
        id: "b-13",
        type: "texto",
        order: 1,
        content: {
          text: {
            html: "<h2>1. Conexión mTLS con el Bus Distrital</h2><p>Todas las comunicaciones entre microservicios de las entidades de la Alcaldía de Bogotá y el API Gateway distrital deben utilizar autenticación mutua TLS 1.3 con certificados X.509 emitidos por la CA Distrital.</p>",
          },
        },
      },
      {
        id: "b-14",
        type: "codigo",
        order: 2,
        content: {
          code: {
            language: "bash",
            filename: "install.sh",
            code: "npm install @bogota/interop-sdk --save",
          },
        },
      },
    ],
  },
  {
    id: "guia-autenticacion",
    number: "1.5",
    numeroIdentificador: "1.5",
    title: "Vinculación de Autenticación y Credenciales Verificables",
    titulo: "Vinculación de Autenticación y Credenciales Verificables",
    slug: "autenticacion",
    summary:
      "Implementación de inicio de sesión único (SSO) federado con OIDC + PKCE, verificación de identidad y credenciales verificables W3C para la ciudadanía.",
    resumenEjecutivo:
      "Implementación de inicio de sesión único (SSO) federado con OIDC + PKCE, verificación de identidad y credenciales verificables W3C para la ciudadanía.",
    category: "Seguridad",
    status: "Publicado",
    audiences: ["Ingeniería"],
    accessibilityLevel: "WCAG 2.2 AA",
    badges: ["SSO", "OIDC PKCE", "Billetera Digital", "W3C VCs"],
    repoUrl: "https://github.com/alcaldia-bogota/identity-bb",
    relatedGuides: ["guia-interoperabilidad", "guia-bb-adopcion"],
    author: "Alcaldía de Bogotá",
    createdAt: "2026-09-03T14:00:00.000Z",
    updatedAt: "2026-09-22T09:00:00.000Z",
    blocks: [
      {
        id: "b-15",
        type: "texto",
        order: 1,
        content: {
          text: {
            html: "<h2>1. Arquitectura de Identidad Digital</h2><p>El módulo de autenticación de la Alcaldía de Bogotá implementa un esquema híbrido: inicio de sesión único mediante OpenID Connect para canales web y Credenciales Verificables W3C en la Billetera Digital de la ciudadanía.</p>",
          },
        },
      },
    ],
  },
  {
    id: "guia-bb-adopcion",
    number: "1.6",
    numeroIdentificador: "1.6",
    title: "Adopción de Soluciones Compartidas",
    titulo: "Adopción de Soluciones Compartidas",
    slug: "bb-adopcion",
    summary:
      "Estrategia de optimización de tiempos y costos mediante reutilización de capacidades transversales de la Alcaldía de Bogotá (Pagos, Firma, Notificaciones, Consentimiento).",
    resumenEjecutivo:
      "Estrategia de optimización de tiempos y costos mediante reutilización de capacidades transversales de la Alcaldía de Bogotá (Pagos, Firma, Notificaciones, Consentimiento).",
    category: "Arquitectura",
    status: "Publicado",
    audiences: ["Directivo"],
    accessibilityLevel: "N/A",
    badges: ["Reutilización", "Soluciones Compartidas", "Eficiencia"],
    repoUrl: "https://github.com/alcaldia-bogota/building-blocks-catalog",
    relatedGuides: ["guia-bb-implementacion-tecnica"],
    author: "Alcaldía de Bogotá",
    createdAt: "2026-09-05T10:00:00.000Z",
    updatedAt: "2026-09-23T11:00:00.000Z",
    blocks: [
      {
        id: "b-16",
        type: "texto",
        order: 1,
        content: {
          text: {
            html: "<h2>1. Eficiencia Operativa Distrital</h2><p>Adoptar las Soluciones Compartidas de la Alcaldía de Bogotá evita que cada entidad contrate pasarelas de pago independientes o sistemas aislados de notificaciones y firma digital.</p>",
          },
        },
      },
    ],
  },
  {
    id: "guia-bb-implementacion-tecnica",
    number: "1.7",
    numeroIdentificador: "1.7",
    title: "Implementación Técnica de Soluciones",
    titulo: "Implementación Técnica de Soluciones",
    slug: "bb-implementacion-tecnica",
    summary:
      "Micro-frontends basados en Web Components, contratos OpenAPI 3.1 y arquitectura desacoplada para embeber servicios en portales de entidades.",
    resumenEjecutivo:
      "Micro-frontends basados en Web Components, contratos OpenAPI 3.1 y arquitectura desacoplada para embeber servicios en portales de entidades.",
    category: "Arquitectura",
    status: "Publicado",
    audiences: ["Ingeniería"],
    accessibilityLevel: "WCAG 2.2 AA",
    badges: ["Microfrontends", "SDK", "Web Components"],
    repoUrl: "https://github.com/alcaldia-bogota/bb-microfrontends",
    relatedGuides: ["guia-bb-adopcion", "guia-interoperabilidad"],
    author: "Alcaldía de Bogotá",
    createdAt: "2026-09-08T15:00:00.000Z",
    updatedAt: "2026-09-23T16:45:00.000Z",
    blocks: [
      {
        id: "b-17",
        type: "texto",
        order: 1,
        content: {
          text: {
            html: "<h2>1. Consumo de Componentes y APIs</h2><p>Las soluciones transversales se integran mediante APIs REST documentadas con OpenAPI 3.1 y Web Components estándar W3C que aseguran aislamiento de estilos y compatibilidad con cualquier framework.</p>",
          },
        },
      },
    ],
  },
  {
    id: "guia-integracion-datos",
    number: "1.8",
    numeroIdentificador: "1.8",
    title: "Integración de Datos",
    titulo: "Integración de Datos",
    slug: "integracion-de-datos",
    summary:
      "Ingesta, analítica en tiempo real, lagos de datos unificados y modelo integral de atención a la ciudadanía para analítica pública.",
    resumenEjecutivo:
      "Ingesta, analítica en tiempo real, lagos de datos unificados y modelo integral de atención a la ciudadanía para analítica pública.",
    category: "Interoperabilidad",
    status: "Publicado",
    audiences: ["Ingeniería"],
    accessibilityLevel: "N/A",
    badges: ["Atención a la Ciudadanía", "Analítica", "Datos"],
    repoUrl: "https://github.com/alcaldia-bogota/data-fabric",
    relatedGuides: ["guia-interoperabilidad"],
    author: "Alcaldía de Bogotá",
    createdAt: "2026-09-10T16:00:00.000Z",
    updatedAt: "2026-09-24T09:30:00.000Z",
    blocks: [
      {
        id: "b-18",
        type: "texto",
        order: 1,
        content: {
          text: {
            html: "<h2>1. Modelo Integral de la Ciudadanía</h2><p>Estructura unificada de la Alcaldía de Bogotá para consolidar el historial de interacciones con la ciudadanía sin duplicar datos personales en reposo.</p>",
          },
        },
      },
    ],
  },
  {
    id: "guia-accesibilidad-digital",
    number: "1.9",
    numeroIdentificador: "1.9",
    title: "Accesibilidad Digital",
    titulo: "Accesibilidad Digital",
    slug: "accesibilidad-digital",
    summary:
      "Enfoque diferencial, pruebas con lectores de pantalla, contraste WCAG 2.2 AA/AAA e interpretación en Lengua de Señas Colombiana (LSC).",
    resumenEjecutivo:
      "Enfoque diferencial, pruebas con lectores de pantalla, contraste WCAG 2.2 AA/AAA e interpretación en Lengua de Señas Colombiana (LSC).",
    category: "Diseño y UX",
    status: "Publicado",
    audiences: ["UX / UI"],
    accessibilityLevel: "WCAG 2.2 AA",
    badges: ["Lectores de Pantalla", "LSC", "Enfoque Diferencial"],
    repoUrl: "https://github.com/alcaldia-bogota/accesibilidad-distrital",
    relatedGuides: ["guia-diseno-usabilidad", "guia-lenguaje-claro"],
    author: "Alcaldía de Bogotá",
    createdAt: "2026-09-12T11:00:00.000Z",
    updatedAt: "2026-09-24T12:00:00.000Z",
    blocks: [
      {
        id: "b-19",
        type: "texto",
        order: 1,
        content: {
          text: {
            html: "<h2>1. Criterios de Conformidad WCAG 2.2</h2><p>Garantizar que todo trámite digital de la Alcaldía de Bogotá cuente con contraste cromático mínimo 4.5:1, áreas táctiles de 44x44px y navegación completa por teclado para toda la ciudadanía.</p>",
          },
        },
      },
    ],
  },
];

export const INITIAL_CMS_GUIDES: GuiaVinculacion[] = [
  ...RAW_INITIAL_GUIDES.map((g) => normalizeGuia(g)),
  normalizeGuia(BB_CONSENT_CMS_GUIDE),
];

// Singleton en globalThis para conservar estado en hot-reload
const globalForCms = globalThis as unknown as {
  cmsGuidesStore?: GuiaVinculacion[];
};

if (!globalForCms.cmsGuidesStore) {
  globalForCms.cmsGuidesStore = [...INITIAL_CMS_GUIDES];
}

export function getAllCmsGuides(filter?: GuideFilter): GuiaVinculacion[] {
  const store = globalForCms.cmsGuidesStore ?? INITIAL_CMS_GUIDES;
  if (!filter) return [...store];

  return store.filter((g) => {
    if (
      filter.status &&
      filter.status !== "Todos" &&
      g.estado !== filter.status &&
      g.status !== filter.status
    ) {
      return false;
    }
    if (
      filter.category &&
      filter.category !== "Todas" &&
      g.categoriaPrincipal !== filter.category &&
      g.category !== filter.category
    ) {
      return false;
    }
    if (
      filter.audience &&
      filter.audience !== "Todas" &&
      !g.audiencias?.includes(filter.audience as string) &&
      !g.audiences?.includes(filter.audience as AudienceType)
    ) {
      return false;
    }
    if (filter.search && filter.search.trim() !== "") {
      const q = filter.search.toLowerCase().trim();
      const match =
        (g.titulo || g.title || "").toLowerCase().includes(q) ||
        (g.numeroIdentificador || g.number || "").toLowerCase().includes(q) ||
        (g.resumenEjecutivo || g.summary || "").toLowerCase().includes(q) ||
        (g.categoriaPrincipal || g.category || "").toLowerCase().includes(q) ||
        (g.badges || []).some((b) => b.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });
}

export function getCmsGuideById(id: string): GuiaVinculacion | null {
  const store = globalForCms.cmsGuidesStore ?? INITIAL_CMS_GUIDES;
  const q = id.toLowerCase().trim();
  const found = store.find(
    (g) =>
      g.id?.toLowerCase() === q ||
      g.slug.toLowerCase() === q ||
      g.number?.toLowerCase() === q ||
      g.numeroIdentificador?.toLowerCase() === q ||
      `guia-${g.slug.toLowerCase()}` === q,
  );
  return found ? normalizeGuia(found) : null;
}

export function saveCmsGuide(guideData: Partial<GuiaVinculacion>): GuiaVinculacion {
  const store = globalForCms.cmsGuidesStore ?? INITIAL_CMS_GUIDES;
  const now = new Date().toISOString();

  if (guideData.id) {
    const index = store.findIndex((g) => g.id === guideData.id);
    if (index !== -1) {
      const merged = {
        ...store[index],
        ...guideData,
        updatedAt: now,
        ultimaModificacion: now,
      };
      const updated = normalizeGuia(merged);
      store[index] = updated;
      globalForCms.cmsGuidesStore = [...store];
      return updated;
    }
  }

  const newId =
    guideData.id || `guia-${guideData.slug || guideData.number?.replace(".", "-") || Date.now()}`;
  const newGuide = normalizeGuia({
    ...guideData,
    id: newId,
    createdAt: guideData.createdAt || now,
    updatedAt: now,
    ultimaModificacion: now,
  });

  store.unshift(newGuide);
  globalForCms.cmsGuidesStore = [...store];
  return newGuide;
}

export function deleteCmsGuide(id: string): boolean {
  const store = globalForCms.cmsGuidesStore ?? INITIAL_CMS_GUIDES;
  const index = store.findIndex((g) => g.id === id);
  if (index === -1) return false;

  store.splice(index, 1);
  globalForCms.cmsGuidesStore = [...store];
  return true;
}

export function toggleCmsGuideStatus(id: string, newStatus: GuideStatus): GuiaVinculacion | null {
  const store = globalForCms.cmsGuidesStore ?? INITIAL_CMS_GUIDES;
  const index = store.findIndex((g) => g.id === id);
  if (index === -1) return null;

  const updated = normalizeGuia({
    ...store[index],
    status: newStatus,
    estado: newStatus,
    updatedAt: new Date().toISOString(),
    ultimaModificacion: new Date().toISOString(),
  });
  store[index] = updated;
  globalForCms.cmsGuidesStore = [...store];
  return updated;
}
