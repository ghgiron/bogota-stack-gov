# Paquete de Repositorios y Persistencia en Memoria (`src/lib/db`)

## Visión General
Implementa el **Patrón Repositorio (`IRepository` / `IGuidesRepository`)** y el almacén de contingencia en memoria (`guiasCmsStore.ts`) para las Guías de Vinculación de **Bogotá Stack**. Garantiza que el portal público y el Backoffice de la Alcaldía de Bogotá sigan operando con datos institucionales completos incluso en entornos locales sin credenciales de Firebase o ante caídas de red/permisos en Cloud Firestore.

## Interfaz
- `[dbService.ts:IRepository, IGuidesRepository]`: Contratos genéricos de acceso a datos (`getAll`, `getById`, `getBySlug`, `create`, `update`, `delete`, `seedInitialData`).
- `[firestoreGuidesRepository.ts:FirestoreGuidesRepository]`: Implementación de `IGuidesRepository` respaldada por Cloud Firestore Admin SDK (colección `guides` / `guias`) con sembrado inicial automático.
- `[inMemoryGuidesRepository.ts:InMemoryGuidesRepository]`: Implementación en memoria de `IGuidesRepository` para desarrollo offline, pruebas y fallback automático.
- `[guides.ts:getGuidesRepository, getGuides, getGuideById, getGuideBySlug, saveGuide, updateGuide, deleteGuide]`: Fachada unificada consumida por los Route Handlers `/api/guides` y `/api/guides/[id]`.
- `[guiasCmsStore.ts:INITIAL_CMS_GUIDES, getAllCmsGuides, getCmsGuideById, getCmsGuideBySlug, saveCmsGuide, deleteCmsGuide, toggleCmsGuideStatus]`: Almacén singleton en `globalThis.__bogotaStackCmsGuides` con las semillas completas de las Guías de Vinculación distritales (incluyendo bloques estructurados de texto, código, alertas, matrices y diagramas).

## Invariantes
- `[guiasCmsStore.ts]`: El store en memoria debe persistir en `globalThis` para sobrevivir recargas de módulos en desarrollo (*Hot Module Replacement* en Next.js) sin perder las ediciones realizadas en el Backoffice de la Alcaldía de Bogotá durante la sesión activa.
- `[guides.ts:getGuidesRepository]`: Si `isFirebaseAdminConfigured` es `false` o si una operación de Firestore lanza excepción (ej. `7 PERMISSION_DENIED`), la fachada debe conmutar transparentemente a `InMemoryGuidesRepository` sin propagar un error `500` al usuario final.

## Efectos Secundarios
- Mutación de `globalThis.__bogotaStackCmsGuides` en el proceso Node.js del servidor y lecturas/escrituras en Cloud Firestore cuando las credenciales de servicio están activas.

## Verificación
- Verificación de contratos de repositorio: `npx tsc --noEmit`
