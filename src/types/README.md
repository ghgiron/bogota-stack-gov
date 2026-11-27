# Paquete de Contratos y Tipos de Dominio (`src/types`)

## Visión General
Define los contratos de datos en TypeScript puro para el **Gestor de Contenidos (CMS) en Firestore** (`cms.ts`), el renderizador de **Guías de Vinculación** (`guide.ts`) y los formularios transaccionales orientados a la ciudadanía (`tramites.ts`).

## Interfaz
- `[cms.ts:GuiaDistrital, BloqueSeccionGuia, CategoriaGuia, AudienciaGuia, EstadoGuia]`: Contrato tipado de la colección `guias` en Firestore con secciones reordenables (`subtitulo`, `cuerpoMarkdown`, `codigoOpcional`).
- `[cms.ts:ComponenteUI, PropComponenteUI, CategoriaComponenteUI, EstadoPublicacion]`: Contrato tipado de la colección `componentes_ui` para componentes del Kit UI Bogotá (`propsTabla`, `codigoTsx`, `codigoCssOpcional`).
- `[cms.ts:EspecificacionAPI, ParametroAPI, MetodoHttpAPI, CategoriaAPI]`: Contrato tipado de la colección `apis_distritales` (`metodo`, `endpoint`, `parametros`, `requestEjemploJson`, `responseEjemploJson`, `ejemploCurl`).
- `[cms.ts:generarSlugLimpio, normalizarGuiaDistrital, normalizarBloquesSeccionGuia, seccionesGuiaToContentBlocks, guiaDistritalToGuiaVinculacion]`: Transformadores puros bidireccionales entre el esquema del CMS y el renderizador público.
- `[guide.ts:GuiaVinculacion, ContentBlock, normalizeGuia]`: Modelo de compatibilidad para vistas públicas de lectura de guías.
- `[tramites.ts:StepStatus, StepItem, OnceOnlyUserData, TramiteFormValues, FormErrors]`: Contratos para `StepperVertical` y `OnceOnlyForm`.

## Invariantes
- `[cms.ts:generarSlugLimpio]` y `[guide.ts:normalizeGuia]`: Nunca devuelven `slug` vacío ni con diacríticos o caracteres especiales.
- `[cms.ts:normalizarGuiaDistrital]`: Si el estado no es explícitamente `"Publicado"` o `"En Revisión"`, asigna `"Borrador"` por defecto.

## Efectos Secundarios
- Ninguno (módulos puros de tipos y normalización determinista en memoria).

## Verificación
- Verificación estricta con el compilador de TypeScript: `npx tsc --noEmit`
