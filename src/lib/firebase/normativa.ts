import { firestoreAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";

export interface NormativaDistrital {
  id?: string;
  titulo: string; // ej. "Decreto Distrital 640 de 2025"
  descripcion: string; // ej. "Adopción de Bogotá Stack como estándar distrital"
  entidadEmisora: string; // ej. "Alcaldía de Bogotá"
  tematica: string; // ej. "Portal Transaccional y Ecosistema Bogotá Stack"
  nivelObligatoriedad:
    | "Estándar Distrital"
    | "Lineamiento Distrital"
    | "Ley Nacional"
    | "Política Pública";
  urlTexto: string;
  urlDescargaAdjunto?: string;
  fechaCreacion?: string;
}

const COLLECTION_NAME = "normativas";

/**
 * Semillas normativas oficiales del Distrito Capital para Bogotá Stack
 */
const INITIAL_NORMATIVAS: NormativaDistrital[] = [
  {
    id: "decreto-distrital-640-2025",
    titulo: "Decreto Distrital 640 de 2025",
    descripcion:
      "Adopción de Bogotá Stack como estándar distrital obligatorio para servicios digitales y pasarela B-Pay",
    entidadEmisora: "Alcaldía de Bogotá",
    tematica: "Portal Transaccional y Ecosistema Bogotá Stack",
    nivelObligatoriedad: "Estándar Distrital",
    urlTexto: "https://bogotastack.co/normativa/decreto-640-2025",
    urlDescargaAdjunto: "https://bogotastack.co/normativa/decreto-640-2025",
    fechaCreacion: "2025-01-15T00:00:00.000Z",
  },
  {
    id: "decreto-distrital-575-2023",
    titulo: "Decreto Distrital 575 de 2023",
    descripcion:
      "Directrices de gobernanza de datos distritales, intercambio federado e infraestructura IDB",
    entidadEmisora: "Alcaldía de Bogotá",
    tematica: "Interoperabilidad & Datos",
    nivelObligatoriedad: "Estándar Distrital",
    urlTexto: "https://bogotastack.co/normativa/decreto-575-2023",
    urlDescargaAdjunto: "https://bogotastack.co/normativa/decreto-575-2023",
    fechaCreacion: "2023-11-20T00:00:00.000Z",
  },
  {
    id: "decreto-distrital-207-2026",
    titulo: "Decreto Distrital 207 de 2026",
    descripcion:
      "Modelo de Entidad Integrada e Índice de Adopción e Integración (IAI) para la ciudadanía",
    entidadEmisora: "Alcaldía de Bogotá",
    tematica: "Gobierno Digital & Ecosistema",
    nivelObligatoriedad: "Lineamiento Distrital",
    urlTexto: "https://bogotastack.co/normativa/decreto-207-2026",
    urlDescargaAdjunto: "https://bogotastack.co/normativa/decreto-207-2026",
    fechaCreacion: "2026-02-10T00:00:00.000Z",
  },
  {
    id: "resolucion-1519-2020",
    titulo: "Resolución 1519 de 2020",
    descripcion:
      "Anexo técnico de accesibilidad web WCAG 2.1 y 2.2 nivel AA para portales públicos del Estado",
    entidadEmisora: "Alcaldía de Bogotá",
    tematica: "Accesibilidad Web (WCAG)",
    nivelObligatoriedad: "Ley Nacional",
    urlTexto: "https://bogotastack.co/normativa/resolucion-1519-2020",
    urlDescargaAdjunto: "https://bogotastack.co/normativa/resolucion-1519-2020",
    fechaCreacion: "2020-08-12T00:00:00.000Z",
  },
  {
    id: "ley-2052-2020",
    titulo: "Ley 2052 de 2020 (Ley Antitrámites)",
    descripcion:
      "Digitalización obligatoria de trámites, cero papel y prohibición de exigir documentos ya existentes a la ciudadanía",
    entidadEmisora: "Congreso / Función Pública",
    tematica: "Trámites y SUIT",
    nivelObligatoriedad: "Ley Nacional",
    urlTexto: "https://bogotastack.co/normativa/ley-2052-2020",
    urlDescargaAdjunto: "https://bogotastack.co/normativa/ley-2052-2020",
    fechaCreacion: "2020-10-25T00:00:00.000Z",
  },
  {
    id: "decreto-distrital-839-2023",
    titulo: "Decreto Distrital 839 de 2023",
    descripcion:
      "Estrategia distrital contra la burocracia y Política Pública Distrital de Racionalización de Trámites",
    entidadEmisora: "Alcaldía de Bogotá",
    tematica: "Política Pública Distrital",
    nivelObligatoriedad: "Política Pública",
    urlTexto: "https://bogotastack.co/normativa/decreto-839-2023",
    urlDescargaAdjunto: "https://bogotastack.co/normativa/decreto-839-2023",
    fechaCreacion: "2023-12-14T00:00:00.000Z",
  },
];

declare global {
  // eslint-disable-next-line no-var
  var __normativasMemoryStore: NormativaDistrital[] | undefined;
}

function getMemoryStore(): NormativaDistrital[] {
  if (!globalThis.__normativasMemoryStore) {
    globalThis.__normativasMemoryStore = [...INITIAL_NORMATIVAS];
  }
  return globalThis.__normativasMemoryStore;
}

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

let isNormativasSeeded = false;

async function seedNormativasIfEmpty(): Promise<void> {
  if (isNormativasSeeded || !firestoreAdminDb) return;
  try {
    const snapshot = await firestoreAdminDb.collection(COLLECTION_NAME).limit(1).get();
    if (snapshot.empty) {
      console.log(`[Firestore Normativa] Sembrando colección "${COLLECTION_NAME}"...`);
      const batch = firestoreAdminDb.batch();
      for (const item of INITIAL_NORMATIVAS) {
        const docRef = firestoreAdminDb.collection(COLLECTION_NAME).doc(item.id as string);
        batch.set(docRef, cleanUndefined(item as unknown as Record<string, unknown>));
      }
      await batch.commit();
      console.log(`[Firestore Normativa] ${INITIAL_NORMATIVAS.length} normas iniciales sembradas.`);
    }
    isNormativasSeeded = true;
  } catch (error) {
    console.warn("[Firestore Normativa] Error verificando/sembrando normas:", error);
  }
}

/**
 * Obtiene todas las normas distritales del repositorio público
 */
export async function getNormativas(): Promise<NormativaDistrital[]> {
  if (firestoreAdminDb && isFirebaseAdminConfigured) {
    try {
      await seedNormativasIfEmpty();
      const snapshot = await firestoreAdminDb.collection(COLLECTION_NAME).get();
      const list: NormativaDistrital[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<NormativaDistrital, "id">),
      }));

      list.sort((a, b) => {
        const dateA = a.fechaCreacion ? new Date(a.fechaCreacion).getTime() : 0;
        const dateB = b.fechaCreacion ? new Date(b.fechaCreacion).getTime() : 0;
        return dateB - dateA;
      });

      return list;
    } catch (err) {
      console.warn(
        "[Firestore Normativa] Error consultando normas en Firestore, usando fallback:",
        err,
      );
    }
  }

  // Fallback seguro en memoria
  const memory = getMemoryStore();
  return [...memory].sort((a, b) => {
    const dateA = a.fechaCreacion ? new Date(a.fechaCreacion).getTime() : 0;
    const dateB = b.fechaCreacion ? new Date(b.fechaCreacion).getTime() : 0;
    return dateB - dateA;
  });
}
