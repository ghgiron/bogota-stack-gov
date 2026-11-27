# Paquete Gestor de Contenidos — Alcaldía de Bogotá (`src/app/admin`)

## Visión General
Implementa el módulo administrativo integral (**Alcaldía de Bogotá · Gestor de Contenidos**) sobre Cloud Firestore para gestionar y publicar en tiempo real las tres colecciones maestras de **Bogotá Stack**:
1. **`guias`**: Guías y Documentación Técnica.
2. **`componentes_ui`**: Componentes del Kit UI Bogotá y bloques de código TSX/CSS reutilizables.
3. **`apis_distritales`**: Especificaciones de APIs REST, parámetros, payloads JSON y comandos `cURL`.

## Interfaz
- `[layout.tsx:AdminLayout]`: Estructura de dos columnas en superficies limpias (`#FFFFFF` y `#F8F9FA`) con `AdminSidebar` envuelto en `<Suspense>` y área principal fluida.
- `[page.tsx:AdminIndexPage]`: Redirección directa hacia `/admin/dashboard?tab=resumen`.
- `[dashboard/page.tsx:AdminDashboardPage]`: Server Component dinámico (`force-dynamic`) que consulta `obtenerDatosDashboardCms()` y alimenta `AdminDashboardClient` en tres pestañas:
  - `resumen` (`/admin/dashboard?tab=resumen`): Contadores reales desde Firestore y accesos rápidos de creación.
  - `componentes` (`/admin/dashboard?tab=componentes`): Tabla filtrable y modal CRUD (`ComponenteFormModal`) con editor dinámico de propiedades (`propsTabla`) y código TSX.
  - `apis` (`/admin/dashboard?tab=apis`): Tabla filtrable por método HTTP/estado y modal CRUD (`ApiFormModal`) con parámetros dinámicos, validación JSON y generador `cURL`.
- `[guias/page.tsx:AdminGuiasPage]`: Listado filtrable (`GuiasCmsTable`) con cambio directo de estado (`Publicado`, `En Revisión`, `Borrador`) y eliminación confirmada.
- `[guias/nueva/page.tsx:AdminNuevaGuiaPage]`: Ruta dedicada para crear nuevas guías con el editor dinámico de secciones (`GuiaCmsEditor`).
- `[guias/[id]/page.tsx:AdminGuiaEditPage]`: Ruta dinámica para editar cualquier guía existente por `id` o `slug`, reordenando secciones (`subtitulo`, `cuerpoMarkdown`, `codigoOpcional`).

## Invariantes
- Denominación institucional exclusiva **Alcaldía de Bogotá** y uso sistemático del término **ciudadanía**.
- Toda mutación en `src/lib/actions/cms.ts` ejecuta `revalidatePath()` sobre `/admin/dashboard`, `/admin/guias`, `/guias-de-vinculacion`, `/kit-ui` y `/soluciones-compartidas`.
- **Nota de Seguridad (`DT-01`):** Antes de exponer `/admin/*` en producción pública, debe activarse el guardián de autenticación descrito en [`/docs/SECURITY.md`](../../../docs/SECURITY.md).

## Efectos Secundarios
- Lectura, escritura y eliminación sobre las colecciones `guias`, `componentes_ui` y `apis_distritales` en Cloud Firestore (con respaldo controlado en memoria cuando faltan credenciales locales) e invalidación inmediata de caché en Next.js.

## Verificación
- Verificación estricta de tipos y compilación de rutas: `npx tsc --noEmit && npm run build`
