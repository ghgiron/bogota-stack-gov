# Paquete de Integración Firebase y Motores CRUD (`src/lib/firebase`)

## Visión General
Gestiona la inicialización segura de **Firebase Admin SDK** (servidor) y **Firebase Client SDK** (navegador) para la **Alcaldía de Bogotá**, soportando las colecciones de Cloud Firestore consumidas por el portal público y por las Server Actions en `src/lib/actions/cms.ts` (`guias`, `componentes_ui`, `apis_distritales` y `normativas`).

## Interfaz
- `[admin.ts:adminApp, firestoreAdminDb, isFirebaseAdminConfigured]`: Inicializa el singleton de `firebase-admin/app` y `firebase-admin/firestore` a partir de `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` y `FIREBASE_PRIVATE_KEY`.
- `[client.ts:firebaseClientApp, firestoreClientDb, isFirebaseClientConfigured]`: Inicializa el SDK cliente con variables `NEXT_PUBLIC_FIREBASE_*`.
- `[db.ts:getGuias, getGuiaById, getGuiaBySlug, createGuia, updateGuia, deleteGuia, toggleGuiaStatus]`: Consultas y persistencia de la colección `guias` con respaldo local controlado.
- `[normativa.ts:NormativaDistrital, getNormativas, getNormativaById, saveNormativa, deleteNormativa]`: Persistencia y semillas normativas de la colección `normativas`.

## Invariantes
- Todo objeto persistido en Firestore debe limpiar recursivamente valores `undefined` antes de invocar `set()`.
- Si en desarrollo local faltan credenciales o la API de Firestore no está habilitada en el proyecto, los módulos registran una advertencia concisa en consola y conmutan al almacén en memoria sin interrumpir el renderizado.

## Efectos Secundarios
- Conexiones hacia Google Cloud Firestore y sincronización de almacenes en memoria (`globalThis`).

## Verificación
- Verificación de tipos y compilación de producción: `npx tsc --noEmit && npm run build`
