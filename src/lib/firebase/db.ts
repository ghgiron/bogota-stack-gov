import { AUTENTICACION_CV_CMS_GUIDE } from "@/data/autenticacion-cv-data";
import { BB_CONSENT_CMS_GUIDE } from "@/data/bb-consent-data";
import { INTEGRACION_DISTRITAL_CMS_GUIDE } from "@/data/integracion-distrital-data";
import { SDK_INTEROP_CMS_GUIDE } from "@/data/sdk-interop-data";
import {
  INITIAL_CMS_GUIDES,
  deleteCmsGuide,
  getAllCmsGuides,
  getCmsGuideById,
  saveCmsGuide,
  toggleCmsGuideStatus as toggleCmsGuideStatusLocal,
} from "@/lib/db/guiasCmsStore";
import { firestoreAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { firestoreClientDb, isFirebaseClientConfigured } from "@/lib/firebase/client";
import {
  type AudienceType,
  type ContentBlock,
  type GuiaVinculacion,
  type GuideFilter,
  type GuideStatus,
  normalizeGuia,
} from "@/types/guide";

const COLLECTION_NAME = "guias";

const REMOVED_GUIDE_SLUGS = new Set([
  "sobre-bogota-stack",
  "guia-marco-gobernanza",
  "marco-gobernanza",
  "marco-general",
  "kit-ui-bogota",
  "guia-kit-ui-bogota",
  "kit-ui",
  "design-system-kit-ui",
]);

const CANONICAL_GUIDE_NUMBERS: Record<string, string> = {
  "integracion-distrital": "1.1",
  "diseno-y-usabilidad": "1.2",
  "lenguaje-claro": "1.3",
  "contenido-lenguaje-claro": "1.3",
  interoperabilidad: "1.4",
  "interoperabilidad-distrital": "1.4",
  autenticacion: "1.5",
  "vinculacion-autenticacion": "1.5",
  "bb-adopcion": "1.6",
  "building-blocks-adopcion": "1.6",
  "bb-implementacion-tecnica": "1.7",
  "integracion-de-datos": "1.8",
  "integracion-datos": "1.8",
  "accesibilidad-digital": "1.9",
  "bb-consent": "1.10",
  "sdk-interop": "1.11",
  "autenticacion-cv": "1.12",
};

function compareGuideNumbers(a: string, b: string): number {
  const partsA = a.split(".").map((n) => Number.parseInt(n.replace(/\D/g, ""), 10) || 0);
  const partsB = b.split(".").map((n) => Number.parseInt(n.replace(/\D/g, ""), 10) || 0);
  const len = Math.max(partsA.length, partsB.length);
  for (let i = 0; i < len; i++) {
    const diff = (partsA[i] || 0) - (partsB[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function applyCanonicalGuideNumber(guia: GuiaVinculacion): GuiaVinculacion {
  const canonical = CANONICAL_GUIDE_NUMBERS[guia.slug];
  if (!canonical) return guia;
  return {
    ...guia,
    numeroIdentificador: canonical,
    number: canonical,
  };
}

/**
 * Limpia propiedades undefined para evitar errores de Firestore Admin SDK
 */
function cleanUndefined<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined) {
      if (value !== null && typeof value === "object" && !Array.isArray(value)) {
        result[key] = cleanUndefined(value as Record<string, unknown>);
      } else {
        result[key] = value;
      }
    }
  }
  return result;
}

/**
 * Sembrado inicial automático en Firestore si la colección está vacía
 */
let isSeeded = false;
async function seedInitialGuidesIfEmpty(): Promise<void> {
  if (isSeeded || !firestoreAdminDb) return;
  try {
    const snapshot = await firestoreAdminDb.collection(COLLECTION_NAME).limit(1).get();
    if (snapshot.empty) {
      console.log(`[Firestore DB] Sembrando colección "${COLLECTION_NAME}" con guías iniciales...`);
      const batch = firestoreAdminDb.batch();
      for (const guide of INITIAL_CMS_GUIDES) {
        const docRef = firestoreAdminDb.collection(COLLECTION_NAME).doc(guide.id || guide.slug);
        const normalized = normalizeGuia(guide);
        batch.set(docRef, cleanUndefined(normalized as unknown as Record<string, unknown>));
      }
      await batch.commit();
      console.log(
        `[Firestore DB] ${INITIAL_CMS_GUIDES.length} guías iniciales sembradas con éxito.`,
      );
    }
    isSeeded = true;
  } catch (error) {
    isSeeded = true;
    const msg = error instanceof Error ? error.message.split("\n")[0] : "sin conexión";
    console.warn(
      `[Firestore DB] Respaldo local activo para colección "${COLLECTION_NAME}" (${msg}).`,
    );
  }
}

/**
 * 1. getGuias(): Retorna todas las guías de vinculación distritales
 * Usado para el DataGrid del CMS y el Sidebar público interactivo.
 */
export async function getGuias(filter?: GuideFilter): Promise<GuiaVinculacion[]> {
  // Entorno Servidor con Firebase Admin configurado
  if (firestoreAdminDb && isFirebaseAdminConfigured) {
    try {
      await seedInitialGuidesIfEmpty();
      const snapshot = await firestoreAdminDb.collection(COLLECTION_NAME).get();
      let guias: GuiaVinculacion[] = snapshot.docs
        .map((doc) => {
          const data = doc.data();
          return applyCanonicalGuideNumber(normalizeGuia({ id: doc.id, ...data }));
        })
        .filter((g) => !REMOVED_GUIDE_SLUGS.has(g.slug) && !REMOVED_GUIDE_SLUGS.has(g.id || ""));

      // Ordenar por número identificador consecutivo (1.1, 1.2, ..., 1.9, 1.10)
      guias.sort((a, b) => compareGuideNumbers(a.numeroIdentificador, b.numeroIdentificador));

      // Aplicar filtros en memoria
      if (filter) {
        if (filter.status && filter.status !== "Todos") {
          guias = guias.filter((g) => g.estado === filter.status || g.status === filter.status);
        }
        if (filter.category && filter.category !== "Todas") {
          guias = guias.filter(
            (g) => g.categoriaPrincipal === filter.category || g.category === filter.category,
          );
        }
        if (filter.audience && filter.audience !== "Todas") {
          guias = guias.filter(
            (g) =>
              g.audiencias.includes(filter.audience as string) ||
              g.audiences?.includes(filter.audience as AudienceType),
          );
        }
        if (filter.search?.trim()) {
          const q = filter.search.toLowerCase().trim();
          guias = guias.filter(
            (g) =>
              g.titulo.toLowerCase().includes(q) ||
              g.title?.toLowerCase().includes(q) ||
              g.numeroIdentificador.toLowerCase().includes(q) ||
              g.resumenEjecutivo.toLowerCase().includes(q) ||
              g.categoriaPrincipal.toLowerCase().includes(q),
          );
        }
      }

      return guias;
    } catch (err) {
      const msg = err instanceof Error ? err.message.split("\n")[0] : "lectura local";
      console.warn(`[Firestore DB] Usando respaldo local en getGuias (${msg}).`);
    }
  }

  // Fallback seguro a store en memoria con soporte globalThis
  const rawList = getAllCmsGuides(filter);
  return rawList
    .map((g) => applyCanonicalGuideNumber(normalizeGuia(g)))
    .filter((g) => !REMOVED_GUIDE_SLUGS.has(g.slug) && !REMOVED_GUIDE_SLUGS.has(g.id || ""))
    .sort((a, b) => compareGuideNumbers(a.numeroIdentificador, b.numeroIdentificador));
}

/**
 * 2. getGuiaBySlug(slug: string): Retorna una guía específica por su slug o ID
 * Usado para el renderizado dinámico de la vista pública.
 */
export async function getGuiaBySlug(slug: string): Promise<GuiaVinculacion | null> {
  const cleanSlug = slug.toLowerCase().trim();

  if (REMOVED_GUIDE_SLUGS.has(cleanSlug)) {
    return null;
  }

  // Entorno Servidor con Firebase Admin
  if (firestoreAdminDb && isFirebaseAdminConfigured) {
    try {
      await seedInitialGuidesIfEmpty();

      // Intento 1: Búsqueda exacta por campo slug
      const snapshot = await firestoreAdminDb
        .collection(COLLECTION_NAME)
        .where("slug", "==", cleanSlug)
        .limit(1)
        .get();

      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        const loaded = applyCanonicalGuideNumber(normalizeGuia({ id: doc.id, ...doc.data() }));
        if (cleanSlug === "integracion-distrital" || cleanSlug === "guia-integracion-distrital") {
          const loadedTime = Date.parse(loaded.updatedAt || "");
          const seedTime = Date.parse(INTEGRACION_DISTRITAL_CMS_GUIDE.updatedAt || "");
          if (!Number.isFinite(loadedTime) || loadedTime < seedTime) {
            return applyCanonicalGuideNumber(normalizeGuia(INTEGRACION_DISTRITAL_CMS_GUIDE));
          }
        }
        return loaded;
      }

      // Intento 2: Búsqueda directa por ID de documento
      const docSnap = await firestoreAdminDb.collection(COLLECTION_NAME).doc(cleanSlug).get();
      if (docSnap.exists) {
        return applyCanonicalGuideNumber(normalizeGuia({ id: docSnap.id, ...docSnap.data() }));
      }

      // Intento 3: Búsqueda con prefijo 'guia-'
      const prefixedSnap = await firestoreAdminDb
        .collection(COLLECTION_NAME)
        .doc(`guia-${cleanSlug}`)
        .get();
      if (prefixedSnap.exists) {
        return applyCanonicalGuideNumber(
          normalizeGuia({ id: prefixedSnap.id, ...prefixedSnap.data() }),
        );
      }

      // Intento 4: Resolución por aliases comunes
      const aliasMap: Record<string, string> = {
        "lenguaje-claro": "contenido-lenguaje-claro",
        "contenido-lenguaje-claro": "lenguaje-claro",
        interoperabilidad: "interoperabilidad-distrital",
        "interoperabilidad-distrital": "interoperabilidad",
        autenticacion: "vinculacion-autenticacion",
        "vinculacion-autenticacion": "autenticacion",
        "bb-adopcion": "building-blocks-adopcion",
        "building-blocks-adopcion": "bb-adopcion",
        "integracion-datos": "integracion-de-datos",
        "integracion-de-datos": "integracion-datos",
      };

      const alias = aliasMap[cleanSlug];
      if (alias) {
        const aliasSnapshot = await firestoreAdminDb
          .collection(COLLECTION_NAME)
          .where("slug", "==", alias)
          .limit(1)
          .get();
        if (!aliasSnapshot.empty) {
          const doc = aliasSnapshot.docs[0];
          return applyCanonicalGuideNumber(normalizeGuia({ id: doc.id, ...doc.data() }));
        }
      }
      // Fallback controlado para bb-consent si Firestore ya estaba sembrado previamente
      if (cleanSlug === "bb-consent" || cleanSlug === "guia-bb-consent") {
        const seedConsent = normalizeGuia(BB_CONSENT_CMS_GUIDE);
        try {
          await firestoreAdminDb
            .collection(COLLECTION_NAME)
            .doc(seedConsent.id || "guia-bb-consent")
            .set(cleanUndefined(seedConsent as unknown as Record<string, unknown>));
        } catch {
          // Devolver semilla curada aunque Firestore no permita escritura
        }
        return applyCanonicalGuideNumber(seedConsent);
      }

      // Fallback controlado para sdk-interop si Firestore ya estaba sembrado previamente
      if (cleanSlug === "sdk-interop" || cleanSlug === "guia-sdk-interop") {
        const seedSdkInterop = normalizeGuia(SDK_INTEROP_CMS_GUIDE);
        try {
          await firestoreAdminDb
            .collection(COLLECTION_NAME)
            .doc(seedSdkInterop.id || "guia-sdk-interop")
            .set(cleanUndefined(seedSdkInterop as unknown as Record<string, unknown>));
        } catch {
          // Devolver semilla curada aunque Firestore no permita escritura
        }
        return applyCanonicalGuideNumber(seedSdkInterop);
      }

      // Fallback controlado para autenticacion-cv si Firestore ya estaba sembrado previamente
      if (cleanSlug === "autenticacion-cv" || cleanSlug === "guia-autenticacion-cv") {
        const seedAuthCv = normalizeGuia(AUTENTICACION_CV_CMS_GUIDE);
        try {
          await firestoreAdminDb
            .collection(COLLECTION_NAME)
            .doc(seedAuthCv.id || "guia-autenticacion-cv")
            .set(cleanUndefined(seedAuthCv as unknown as Record<string, unknown>));
        } catch {
          // Devolver semilla curada aunque Firestore no permita escritura
        }
        return applyCanonicalGuideNumber(seedAuthCv);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message.split("\n")[0] : "lectura local";
      console.warn(`[Firestore DB] Usando respaldo local en getGuiaBySlug (${msg}).`);
    }
  }

  // Fallback seguro a store en memoria
  const local = getCmsGuideById(cleanSlug);
  return local ? applyCanonicalGuideNumber(normalizeGuia(local)) : null;
}

/**
 * 2b. getGuiaPublicadaBySlug(slug: string): Retorna únicamente una guía con estado `Publicado`
 */
export async function getGuiaPublicadaBySlug(slug: string): Promise<GuiaVinculacion | null> {
  const guia = await getGuiaBySlug(slug);
  if (!guia) return null;
  if (guia.estado !== "Publicado" && guia.status !== "Publicado") {
    return null;
  }
  return guia;
}

/**
 * 3. updateGuia(id: string, data: Partial<GuiaVinculacion>): Actualiza un documento existente
 * Llamado por Server Actions tras editar en el Backoffice CMS.
 */
export async function updateGuia(
  id: string,
  data: Partial<GuiaVinculacion>,
): Promise<GuiaVinculacion> {
  const existing = await getGuiaById(id);
  const now = new Date().toISOString();
  const merged = {
    ...(existing || {}),
    ...data,
    id,
    ultimaModificacion: now,
    updatedAt: now,
  };
  const normalizedData = normalizeGuia(merged);

  // Guardar en Firestore si está disponible
  if (firestoreAdminDb && isFirebaseAdminConfigured) {
    try {
      const docRef = firestoreAdminDb.collection(COLLECTION_NAME).doc(id);
      const cleaned = cleanUndefined(normalizedData as unknown as Record<string, unknown>);
      await docRef.set(cleaned, { merge: true });
      console.log(`[Firestore DB] Guía "${id}" actualizada exitosamente en Firestore.`);
    } catch (err) {
      console.error(`[Firestore DB] Error guardando guía "${id}" en Firestore:`, err);
    }
  }

  // Siempre mantener sincronizado el store local/globalThis
  const updatedLocal = saveCmsGuide(normalizedData);
  return normalizeGuia(updatedLocal);
}

/**
 * 4. createGuia(data: GuiaVinculacion): Crea un nuevo documento en la colección 'guias'
 */
export async function createGuia(data: GuiaVinculacion): Promise<GuiaVinculacion> {
  const now = new Date().toISOString();
  const id =
    data.id || `guia-${data.slug || data.numeroIdentificador?.replace(/\./g, "-") || Date.now()}`;

  const normalized = normalizeGuia({
    ...data,
    id,
    createdAt: data.createdAt || now,
    ultimaModificacion: now,
    updatedAt: now,
  });

  if (firestoreAdminDb && isFirebaseAdminConfigured) {
    try {
      const docRef = firestoreAdminDb.collection(COLLECTION_NAME).doc(id);
      const cleaned = cleanUndefined(normalized as unknown as Record<string, unknown>);
      await docRef.set(cleaned);
      console.log(`[Firestore DB] Guía creada exitosamente con ID "${id}" en Firestore.`);
    } catch (err) {
      console.error("[Firestore DB] Error creando guía en Firestore:", err);
    }
  }

  const createdLocal = saveCmsGuide(normalized);
  return normalizeGuia(createdLocal);
}

/**
 * Obtener guía por ID único
 */
export async function getGuiaById(id: string): Promise<GuiaVinculacion | null> {
  return getGuiaBySlug(id);
}

/**
 * Eliminar una guía por su ID
 */
export async function deleteGuia(id: string): Promise<boolean> {
  if (firestoreAdminDb && isFirebaseAdminConfigured) {
    try {
      await firestoreAdminDb.collection(COLLECTION_NAME).doc(id).delete();
      console.log(`[Firestore DB] Guía "${id}" eliminada de Firestore.`);
    } catch (err) {
      console.error(`[Firestore DB] Error eliminando guía "${id}" en Firestore:`, err);
    }
  }

  return deleteCmsGuide(id);
}

/**
 * Cambiar el estado de publicación rápido de una guía
 */
export async function toggleGuiaStatus(
  id: string,
  newStatus: GuideStatus,
): Promise<GuiaVinculacion | null> {
  if (firestoreAdminDb && isFirebaseAdminConfigured) {
    try {
      const docRef = firestoreAdminDb.collection(COLLECTION_NAME).doc(id);
      await docRef.set(
        {
          estado: newStatus,
          status: newStatus,
          ultimaModificacion: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        { merge: true },
      );
    } catch (err) {
      console.error("[Firestore DB] Error actualizando estado en Firestore:", err);
    }
  }

  const updated = toggleCmsGuideStatusLocal(id, newStatus);
  return updated ? normalizeGuia(updated) : null;
}
