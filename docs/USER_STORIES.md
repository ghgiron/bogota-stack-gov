# Catálogo de Historias de Usuario y Criterios de Aceptación (`docs/USER_STORIES.md`)

> **Proyecto:** Bogotá Stack — Biblioteca de recursos, documentación estratégica y técnica de la Alcaldía de Bogotá  
> **Formato de Verificación:** Cada historia define su arquetipo, estado actual en el repositorio (`[HECHO]`, `[PARCIAL]`, `[PENDIENTE]`), archivos reales que la implementan y criterios verificables en formato **`Dado / Cuando / Entonces`**.

---

## 1. Arquetipos de Usuario del Ecosistema

1. **Ciudadanía (Persona Usuaria Final — ej. Valentina Gómez):** Habitante de Bogotá D.C. que realiza trámites o solicita servicios distritales y exige experiencias rápidas, accesibles en móvil, en lenguaje claro y sin tener que adjuntar documentos que el Estado ya posee (*Once-Only*).
2. **Ingeniero / Equipo Técnico Distrital:** Desarrollador frontend, backend o full-stack de una de las 57 entidades distritales que necesita integrar autenticación **OIDC Distrital**, pasarela de pagos (`B-Pay`), interoperabilidad o componentes UI sin reinventar la rueda.
3. **Diseñador UX/UI y Comunicador de Servicio a la Ciudadanía:** Profesional encargado de estructurar flujos transaccionales (`Steppers`), aplicar tokens de color/tipografía, verificar accesibilidad WCAG 2.2 AA y redactar contenidos en Lenguaje Claro.
4. **Arquitecto de Soluciones / Directivo Distrital:** Líder técnico que evalúa los niveles de madurez de un trámite, consulta decretos obligatorios en el Repositorio Normativo y diseña la integración de servicios digitales.
5. **Administrador Rector (Alcaldía de Bogotá):** Funcionario autorizado que crea, edita y publica Guías de Vinculación desde el Backoffice (`/admin/*`).

---

## 2. Catálogo de Historias de Usuario

### Dominio A: Descubrimiento, Inducción y Navegación Accesible

#### `US-01` — Búsqueda Predictiva y Filtrado por Rol/Dominio en el Portal Principal
- **Como** miembro de un equipo técnico o de servicio a la ciudadanía de una entidad distrital,
- **Quiero** buscar cualquier guía, API, componente del Kit UI o decreto normativo desde la portada usando filtros rápidos o el atajo de teclado `/`,
- **Para** encontrar en menos de 10 segundos el recurso oficial que necesito integrar.
- **Estado:** **`[HECHO]`** ([`src/components/home/HeroSearch.tsx`](../src/components/home/HeroSearch.tsx), [`src/components/home/JtbdGrid.tsx`](../src/components/home/JtbdGrid.tsx)).
- **Criterios de Aceptación:**
  - **Dado** que me encuentro en cualquier parte de la página de inicio `/`, **cuando** presiono la tecla `/` (fuera de un input activo), **entonces** el foco del navegador se traslada inmediatamente al campo de búsqueda principal de `HeroSearch`.
  - **Dado** que selecciono una píldora de filtro (`Todo`, `Guías`, `APIs & SDK`, `Kit UI`, `Normativa`), **cuando** ingreso un término de consulta, **entonces** el buscador filtra las sugerencias correspondientes a esa categoría.

#### `US-02` — Controles Globales de Accesibilidad y Salto al Contenido para la Ciudadanía
- **Como** ciudadano o funcionario que navega por teclado o requiere mayor tamaño de letra,
- **Quiero** disponer de un enlace de salto directo al contenido principal y controles visibles para aumentar/disminuir la fuente (`A-` / `A+`),
- **Para** navegar por toda la plataforma sin barreras visuales ni motoras conforme a la Resolución 1519 de 2020.
- **Estado:** **`[HECHO]`** (Controles `A-/A+` y `SkipToContent` en [`src/components/layout/HeaderBogota.tsx`](../src/components/layout/HeaderBogota.tsx) y [`SkipToContent.tsx`](../src/components/layout/SkipToContent.tsx); modo alto contraste global registrado en `DT-08`).
- **Criterios de Aceptación:**
  - **Dado** que acabo de cargar cualquier página de Bogotá Stack, **cuando** presiono la tecla `Tab` por primera vez, **entonces** aparece en la esquina superior izquierda el botón `"Saltar al contenido principal"` con contraste `#CC0E35` y borde `#FAB62D`, y al presionar `Enter` el foco pasa a `<main id="main-content">`.
  - **Dado** que pulso los botones `A+` o `A-` en la barra institucional superior, **cuando** se ejecuta el manejador, **entonces** el tamaño base del documento (`document.documentElement.style.fontSize`) se ajusta proporcionalmente dentro del rango seguro `[85%, 125%]`.

#### `US-03` — Ruta Guiada de Inducción para Nuevas Entidades (`/empezar`)
- **Como** líder de proyecto de una entidad distrital que inicia la digitalización de un servicio para la ciudadanía,
- **Quiero** recorrer una ruta secuencial de 4 fases (Diagnóstico, Diseño con Kit UI, Integración de Soluciones Compartidas y Validación),
- **Para** comprender el orden exacto de adopción del estándar Bogotá Stack.
- **Estado:** **`[HECHO]`** ([`src/app/empezar/page.tsx`](../src/app/empezar/page.tsx)).
- **Criterios de Aceptación:**
  - **Dado** que accedo a `/empezar`, **cuando** consulto las fases de adopción, **entonces** cada etapa presenta enlaces directos y accionables hacia las Guías de Vinculación, el Kit UI y las Soluciones Compartidas.

---

### Dominio B: Guías de Vinculación, Lenguaje Claro e Identidad Digital

#### `US-04` — Consulta de Guías de Vinculación y Niveles de Madurez Distrital
- **Como** arquitecto o líder de producto distrital,
- **Quiero** filtrar el catálogo de Guías de Vinculación por mi rol (`UX / UI`, `Ingeniería`, `Directivo`) y consultar los niveles de madurez distrital (Niveles 1 a 4),
- **Para** conocer los criterios técnicos con los que la Alcaldía de Bogotá estructura la integración de trámites para la ciudadanía.
- **Estado:** **`[HECHO]`** ([`src/app/guias-de-vinculacion/page.tsx`](../src/app/guias-de-vinculacion/page.tsx), [`src/components/guias/MaturityMatrixTable.tsx`](../src/components/guias/MaturityMatrixTable.tsx), [`src/components/guias/GuideCardList.tsx`](../src/components/guias/GuideCardList.tsx)).
- **Criterios de Aceptación:**
  - **Dado** el catálogo en `/guias-de-vinculacion`, **cuando** selecciono un filtro de audiencia o escribo en el buscador, **entonces** la lista de guías se actualiza en tiempo real y muestra un estado vacío con botón de limpieza si no hay coincidencias.
  - **Dado** el componente `MaturityMatrixTable`, **cuando** selecciono una pestaña de nivel (`Nivel 1` a `Nivel 4`), **entonces** se muestran sus cinco dimensiones técnicas sin desbordamiento horizontal.

#### `US-05` — Simulación de Identidad Digital Ciudadana (`B-Wallet OID4VCI` y `KYC 4 Pasos`)
- **Como** ingeniero de integración o arquitecto de seguridad de una entidad distrital,
- **Quiero** simular interactivamente el flujo de enrolamiento biométrico KYC en 4 pasos, la emisión de credenciales verificables (`OpenID4VCI`) en la billetera `B-Wallet` y el viaje de una ciudadana real (*Valentina*),
- **Para** implementar autenticación federada con **OIDC Distrital** y seudonimización (`identityHash`) cumpliendo la Ley 1581 de 2012.
- **Estado:** **`[HECHO]`** ([`src/app/guias-de-vinculacion/autenticacion/page.tsx`](../src/app/guias-de-vinculacion/autenticacion/page.tsx), [`src/components/guias/identity/*`](../src/components/guias/identity/)).
- **Criterios de Aceptación:**
  - **Dado** el simulador `BWalletOid4vciSimulator`, **cuando** avanzo por las etapas del protocolo `OpenID4VCI`, **entonces** visualizo el intercambio de oferta de credencial, autenticación con PIN/biometría, emisión del JSON-LD/SD-JWT firmado y almacenamiento en la billetera de la ciudadanía.
  - **Dado** la matriz de gobernanza de datos y el asistente `Kyc4StepsWizard`, **cuando** se completa el cotejo con Registraduría (ANI/RNEC), **entonces** se demuestra que la entidad consumidora solo almacena el `identityHash` seudonimizado y jamás retiene biometría cruda ni datos de registro civil no autorizados.

#### `US-06` — Autoevaluación de Lenguaje Claro Orientado a la Ciudadanía
- **Como** redactor UX o responsable de trámites de una entidad distrital,
- **Quiero** comparar ejemplos reales de textos burocráticos frente a textos en Lenguaje Claro y marcar una lista de chequeo interactiva con cálculo de porcentaje de cumplimiento,
- **Para** validar que las pantallas de nuestro servicio digital sean comprensibles por toda la ciudadanía en la primera lectura.
- **Estado:** **`[HECHO]`** ([`src/app/guias-de-vinculacion/lenguaje-claro/page.tsx`](../src/app/guias-de-vinculacion/lenguaje-claro/page.tsx), [`src/components/guias/LanguageClaroChecklist.tsx`](../src/components/guias/LanguageClaroChecklist.tsx), [`PlainLanguageComparisonCard.tsx`](../src/components/guias/PlainLanguageComparisonCard.tsx)).
- **Criterios de Aceptación:**
  - **Dado** el componente `LanguageClaroChecklist`, **cuando** marco o desmarco criterios con clic o con las teclas `Enter` / `Space`, **entonces** la barra de progreso recalcula instantáneamente el porcentaje (`0%` a `100%`) y cambia su estado semántico (`< 60%` rojo, `60%–99%` amarillo, `100%` verde con insignia de aprobación).

---

### Dominio C: Soluciones Compartidas (*Building Blocks*), Principio *Once-Only* y Kit UI

#### `US-07` — Prueba en Vivo de la Pasarela Distrital `B-Pay` en el Sandbox Split-Screen
- **Como** desarrollador backend de una entidad distrital con trámites de recaudo,
- **Quiero** configurar parámetros de una transacción (`citizenId`, `conceptCode`, `amount`, `entityId`) y ejecutar una petición real contra el sandbox `/api/mock/payment/initiate`,
- **Para** inspeccionar el payload JSON de respuesta, el código HTTP, la latencia en milisegundos y la firma `HMAC-SHA256` antes de integrar mi servicio.
- **Estado:** **`[HECHO]`** ([`src/components/building-blocks/SplitScreenSandbox.tsx`](../src/components/building-blocks/SplitScreenSandbox.tsx), [`src/app/api/mock/payment/initiate/route.ts`](../src/app/api/mock/payment/initiate/route.ts)).
- **Criterios de Aceptación:**
  - **Dado** el `SplitScreenSandbox` en `/soluciones-compartidas/bb-payment` o `/developer/building-blocks/[slug]`, **cuando** pulso `"Ejecutar Petición Sandbox"`, **entonces** el cliente envía un `POST /api/mock/payment/initiate` y muestra el JSON devuelto con `transactionId`, `checkoutUrl`, `signature` y tiempo de ejecución real.

#### `US-08` — Demostración Interactiva del Principio *Once-Only* y Divulgación Progresiva (`Stepper`)
- **Como** diseñador o desarrollador de formularios transaccionales para la ciudadanía,
- **Quiero** interactuar con un componente `OnceOnlyForm` que precargue y bloquee campos certificados por Registraduría/Catastro junto con un `StepperVertical` de 4 pasos,
- **Para** replicar el patrón exacto de "Cero Papel" exigido por la Ley 2052 de 2020.
- **Estado:** **`[HECHO]`** ([`src/components/tramites/OnceOnlyForm.tsx`](../src/components/tramites/OnceOnlyForm.tsx), [`src/components/tramites/StepperVertical.tsx`](../src/components/tramites/StepperVertical.tsx), [`src/components/dev-kit/OnceOnlyPlayground.tsx`](../src/components/dev-kit/OnceOnlyPlayground.tsx)).
- **Criterios de Aceptación:**
  - **Dado** el formulario `OnceOnlyForm`, **cuando** se activa la sesión ciudadana federada, **entonces** los campos de identidad (`nombres`, `apellidos`, `numeroDocumento`) quedan en modo `readOnly` con insignia de verificación de la entidad fuente y solo se habilitan para edición los campos específicos del trámite con validación accesible.

#### `US-09` — Inspección de Fundamentos, Estados y Accesibilidad en el Kit UI (`/kit-ui/*`)
- **Como** desarrollador frontend de una entidad distrital,
- **Quiero** probar interactivamente las variantes de `Botones`, `Inputs`, `Dropdowns`, `Radio Buttons` y `Colapsables`, consultar su matriz de accesibilidad (`A11yMatrixTable`) y copiar el código React/Tailwind en un clic,
- **Para** garantizar cumplimiento visual y WCAG 2.2 AA en mi aplicación sin errores de estilizado.
- **Estado:** **`[HECHO]`** ([`src/app/kit-ui/*`](../src/app/kit-ui/), [`src/components/ui-kit/*`](../src/components/ui-kit/), [`src/components/component-doc/A11yMatrixTable.tsx`](../src/components/component-doc/A11yMatrixTable.tsx)).
- **Criterios de Aceptación:**
  - **Dado** cualquier playground en `/kit-ui/componentes/*`, **cuando** cambio las propiedades interactivas (variante, estado deshabilitado, error, icono) y pulso `"Copiar código"`, **entonces** el snippet actualizado se copia al portapapeles y muestra confirmación visual.

---

### Dominio D: Repositorio Normativo, IA Distrital y Backoffice Alcaldía de Bogotá

#### `US-10` — Consulta y Filtrado del Repositorio Normativo Distrital
- **Como** líder jurídico, arquitecto o ciudadano interesado en el marco regulatorio de Gobierno Digital de Bogotá,
- **Quiero** buscar y filtrar decretos, leyes y resoluciones por entidad emisora, temática o nivel de obligatoriedad (`Estándar Distrital`, `Lineamiento Distrital`, `Ley Nacional`, `Política Pública`),
- **Para** acceder directamente al texto oficial en SISJUR o descargar su documento anexo.
- **Estado:** **`[HECHO]`** ([`src/components/normativa/RepositorioNormativo.tsx`](../src/components/normativa/RepositorioNormativo.tsx), [`src/lib/firebase/normativa.ts`](../src/lib/firebase/normativa.ts)).
- **Criterios de Aceptación:**
  - **Dado** el `RepositorioNormativo` en `/guias-de-vinculacion` (pestaña Normativa), **cuando** filtro por nivel de obligatoriedad o palabra clave, **entonces** la tabla muestra los instrumentos coincidentes con enlace externo seguro (`target="_blank" rel="noopener noreferrer"`) y paginación.

#### `US-11` — Consulta del Marco de Gobernanza de IA Distrital
- **Como** arquitecto de soluciones de una entidad distrital (ej. Hacienda, Catastro, Movilidad, Planeación),
- **Quiero** consultar las fuentes oficiales RAG, los controles de privacidad bajo la Ley 1581 de 2012 y la ruta de adopción en 4 pasos,
- **Para** diseñar asistentes institucionales con trazabilidad y cumplimiento normativo para la ciudadanía.
- **Estado:** **`[HECHO]`** ([`src/app/ia-distrital/page.tsx`](../src/app/ia-distrital/page.tsx), [`src/lib/ai/gemini.ts`](../src/lib/ai/gemini.ts)).
- **Criterios de Aceptación:**
  - **Dado** el portal `/ia-distrital`, **cuando** consulto los controles de gobernanza y la ruta de adopción, **entonces** visualizo las 4 fuentes oficiales RAG, la tabla de cumplimiento Ley 1581 y el canal oficial `bogotastack@alcaldiabogota.gov.co`.

#### `US-12` — Administración Editorial de Guías en el Backoffice Alcaldía de Bogotá (`/admin/*`)
- **Como** administrador rector de la Alcaldía de Bogotá en el Backoffice,
- **Quiero** crear, editar mediante bloques modulares (`texto`, `codigo`, `componente`, `alerta`, `diagrama`, `matriz`), cambiar de estado (`Borrador`, `Revisión`, `Publicado`) o eliminar Guías de Vinculación e instrumentos normativos,
- **Para** mantener actualizado el catálogo oficial de Bogotá Stack con reflejo inmediato en el portal público sin necesidad de redesplegar código.
- **Estado:** **`[PARCIAL]`** (Funcionalidad CRUD y `revalidatePath` 100% implementadas en [`src/app/admin/guias/*`](../src/app/admin/guias/); pendiente cierre de autenticación `DT-01`).
- **Criterios de Aceptación:**
  - **Dado** el editor modular en `/admin/guias/[id]`, **cuando** agrego o reordeno bloques en `BlockEditor` y pulso `"Guardar y Publicar"`, **entonces** `saveGuiaAction` persiste el documento normalizado en Cloud Firestore (y en `guiasCmsStore`), ejecuta `revalidatePath` y la guía queda inmediatamente disponible en `/guias-de-vinculacion/[slug]`.

---

### Dominio E: Autenticación con Credenciales Verificables (Línea 2) y Diagramas Dinámicos Administrables

#### `US-13` — Consulta Pública de la Guía de Uso: Autenticación con Credenciales Verificables (`/soluciones-compartidas/autenticacion-cv`)
- **Como** ingeniero o arquitecto de integración de una entidad de la Alcaldía de Bogotá,
- **Quiero** consultar en `/soluciones-compartidas/autenticacion-cv` los 9 capítulos técnicos, el glosario operativo, los bloques de parámetros OIDC/JWKS, las tablas de pruebas y resultados de autorización, y los diagramas interactivos de arquitectura,
- **Para** integrar autenticación descentralizada mediante `Keycloak` (`OpenID Connect`, `PKCE S256`, `dcql_query`, `prompt=login`, `max_age`, `auth_time`) sin acoplar la aplicación a `vp-oidc-bridge`, `Walt.id Verifier` ni al `status list`.
- **Estado:** **`[HECHO]`** ([`src/app/soluciones-compartidas/autenticacion-cv/page.tsx`](../src/app/soluciones-compartidas/autenticacion-cv/page.tsx), [`src/data/autenticacion-cv-data.ts`](../src/data/autenticacion-cv-data.ts), [`src/components/guias/GuideTocAside.tsx`](../src/components/guias/GuideTocAside.tsx)).
- **Validación WCAG 2.2 AA:** Navegación por teclado en tabla de contenidos lateral y sticky móvil, regiones de tabla con `role="region"` y `tabIndex={0}` enfocable, contraste ≥ 4.5:1 con tokens del Kit UI Bogotá y lenguaje claro orientado a **"la ciudadanía"**.
- **Criterios de Aceptación:**
  - **Dado** que accedo a `/soluciones-compartidas/autenticacion-cv`, **cuando** recorro el índice lateral `"En esta página"` o la barra sticky móvil, **entonces** navego directamente a cada uno de los 9 capítulos, el Glosario Técnico, la Tabla 1 (8 pruebas de integración) y la Tabla 2 (4 resultados de autorización).
  - **Dado** que consulto los ejemplos de configuración y contratos OIDC, **cuando** reviso los dominios y referencias institucionales, **entonces** todos los ejemplos utilizan `alcaldiabogota.gov.co` y la referencia institucional exclusiva es **Alcaldía de Bogotá**.

#### `US-14` — Exploración Interactiva de Diagramas Dinámicos de Credenciales Verificables
- **Como** arquitecto o desarrollador de una entidad integradora (o persona usuaria que evalúa la arquitectura),
- **Quiero** interactuar con las tres ilustraciones dinámicas (`diagrama-principio-oidc`, `matriz-responsabilidades-vc`, `secuencia-flujo-vc`) mediante teclado y ratón,
- **Para** comprender la frontera entre la aplicación y `Keycloak`, la separación de responsabilidades y las tres fases de secuencia entre los cinco actores del ecosistema.
- **Estado:** **`[HECHO]`** ([`src/components/guias/identity/VcAuthDiagrams.tsx`](../src/components/guias/identity/VcAuthDiagrams.tsx)).
- **Validación WCAG 2.2 AA:** Botones interactivos con área táctil mínima `44×44px`, atributos `aria-pressed`, regiones `aria-live="polite"`, anillos de foco `:focus-visible` (`#3366CC`) y triple codificación (color + ícono + etiqueta textual).
- **Criterios de Aceptación:**
  - **Dado** el componente `DiagramaPrincipioOidc`, **cuando** selecciono cualquier nodo (`Aplicación de la entidad`, `Keycloak`, `vp-oidc-bridge`, `Walt.id Verifier`, `Wallet de la ciudadanía`) con clic o teclado, **entonces** se actualiza el panel de detalle con su protocolo y la regla de frontera.
  - **Dado** el componente `SecuenciaFlujoVc`, **cuando** selecciono una fase (`1. Inicio OIDC`, `2. Presentación`, `3. Retorno` o `Todas`), **entonces** la lista de pasos se filtra dinámicamente mostrando los parámetros y actores involucrados.

#### `US-15` — Administración y Previsualización en Vivo de la Guía VC y Diagramas Dinámicos en el Backoffice (`/admin/guias/*`)
- **Como** administrador rector de la Alcaldía de Bogotá en `/admin/guias`,
- **Quiero** encontrar la guía `1.12` (`autenticacion-cv`) precargada en el listado administrativo, editar sus bloques modulares (texto, código, alertas, tablas de pruebas/errores y los tres diagramas dinámicos `diagrama-principio-oidc`, `matriz-responsabilidades-vc`, `secuencia-flujo-vc`) con previsualización en vivo y guardar cambios en Firestore,
- **Para** actualizar la documentación oficial y reutilizar estos diagramas en nuevas guías desde `/admin/guias/nueva` sin intervención de código.
- **Estado:** **`[HECHO]`** ([`src/components/admin/guias/BlockEditor.tsx`](../src/components/admin/guias/BlockEditor.tsx), [`src/components/admin/guias/GuiaCmsEditor.tsx`](../src/components/admin/guias/GuiaCmsEditor.tsx), [`src/components/admin/guias/GuiasCmsTable.tsx`](../src/components/admin/guias/GuiasCmsTable.tsx), [`src/lib/actions/cms.ts`](../src/lib/actions/cms.ts), [`src/lib/db/guiasCmsStore.ts`](../src/lib/db/guiasCmsStore.ts), [`src/lib/firebase/db.ts`](../src/lib/firebase/db.ts)).
- **Validación WCAG 2.2 AA:** Controles etiquetados con `<label htmlFor>`, selectores accesibles en `BlockEditor` y contraste conforme en modo claro y oscuro.
- **Criterios de Aceptación:**
  - **Dado** el listado en `/admin/guias`, **cuando** abro la guía `1.12` o creo una nueva guía en `/admin/guias/nueva` en modo modular, **entonces** el selector de componentes incluye `diagrama-principio-oidc`, `matriz-responsabilidades-vc` y `secuencia-flujo-vc`, permite editar título y pie de ilustración y muestra su previsualización interactiva en vivo.
  - **Dado** que modifico un bloque o tabla y guardo en el editor, **cuando** se ejecuta `guardarGuia` en `src/lib/actions/cms.ts`, **entonces** se persiste en Firestore (o respaldo local) y se ejecuta `revalidatePath` sobre `/soluciones-compartidas/autenticacion-cv`, `/admin/guias` y las rutas públicas del catálogo.

---

### Dominio F: Guía Técnica de Integración de Trámites y Servicios al Portal Transaccional (`bogota.gov.co/servicios`)

#### `US-16` — Consulta Pública de la Guía Técnica de Integración al Portal Transaccional (`/guias-de-vinculacion/integracion-distrital`)
- **Como** directivo, líder funcional, arquitecto, desarrollador OTIC o diseñador UX de una entidad distrital,
- **Quiero** consultar en `/guias-de-vinculacion/integracion-distrital` el marco completo de la Guía Técnica de Integración de Trámites y Servicios al Portal Transaccional (ficha resumen, marco normativo, siglas y términos, objeto y alcance, fases del ciclo de integración Tabla 1, 10 criterios mínimos Tabla 2, tipologías T1–T6 Tabla 3, momentos M1–M5, reglas de análisis funcional, catálogo y asociación de Building Blocks Tablas 4 y 5, habilitadores de valor Tabla 6, instrumentos de gestión Tabla 7, experiencia ciudadana y anexos), junto con diagramas y matrices interactivas,
- **Para** planificar y ejecutar la vinculación de trámites, OPA, CAIP y servicios digitales al Portal Transaccional `bogota.gov.co/servicios` cumpliendo el Decreto Distrital 640 de 2025 (modificado por el Decreto 207 de 2026).
- **Estado:** **`[HECHO]`** ([`src/app/guias-de-vinculacion/integracion-distrital/page.tsx`](../src/app/guias-de-vinculacion/integracion-distrital/page.tsx), [`src/data/integracion-distrital-data.ts`](../src/data/integracion-distrital-data.ts), [`src/components/guias/integracion/IntegracionPortalDiagrams.tsx`](../src/components/guias/integracion/IntegracionPortalDiagrams.tsx)).
- **Validación WCAG 2.2 AA:** Navegación por teclado en tabla de contenidos lateral (`GuideTocAside`) y barra sticky móvil, regiones de tabla con `role="region"` y `tabIndex={0}` enfocable, sobriedad cromática (neutros institucionales + acento `#CC0E35`), diagramas responsivos sin recortes ni scroll oculto y terminología fiel al documento fuente y sus anexos.
- **Criterios de Aceptación:**
  - **Dado** que accedo a `/guias-de-vinculacion/integracion-distrital`, **cuando** recorro el índice lateral `"En esta página"` o la barra sticky móvil, **entonces** navego directamente a cada capítulo de la guía (`Ficha resumen`, `Siglas y términos`, `1. Objeto y alcance`, `2. Metodología estándar y criterios mínimos de integración`, `3. Tipificación de trámites y análisis funcional`, `4. Capacidades compartidas para la integración`, `5. Integración orientada a la generación de valor`, `6. Instrumentos para la gestión de la integración`, `7. Experiencia ciudadana en la integración` y `8. Anexos`).
  - **Dado** los componentes dinámicos `DiagramaCicloIntegracion`, `DiagramaMomentosTipologias` y `MatrizAsociacionBb`, **cuando** selecciono una fase (`0` a `5`) o filtro por una tipología (`T1` a `T6`), **entonces** el diagrama o matriz actualiza en vivo el detalle de criterios de salida, momentos activos o obligatoriedad de Building Blocks sin recortes ni desbordamiento.

#### `US-17` — Administración Modular y Edición en Vivo de la Guía de Integración Distrital desde el Backoffice (`/admin/guias/*` y `/admin/guias/nueva`)
- **Como** administrador rector de la Alcaldía de Bogotá en el Backoffice,
- **Quiero** editar, reordenar, agregar o eliminar cualquier bloque de contenido de la guía `1.1` (`integracion-distrital`) —incluyendo textos HTML con viñetas y etiquetas `<code>`, cajas de precisión/nota, tablas (`matrix`) y los componentes dinámicos (`diagrama-ciclo-integracion`, `diagrama-momentos-tipologias`, `matriz-asociacion-bb`)— y reutilizarlos al crear nuevas guías en `/admin/guias/nueva`,
- **Para** mantener vigente el estándar técnico de integración al Portal Transaccional con persistencia real en Cloud Firestore (o respaldo local) y revalidación inmediata de `/guias-de-vinculacion/integracion-distrital`.
- **Estado:** **`[HECHO]`** ([`src/components/admin/guias/BlockEditor.tsx`](../src/components/admin/guias/BlockEditor.tsx), [`src/components/admin/guias/GuiaCmsEditor.tsx`](../src/components/admin/guias/GuiaCmsEditor.tsx), [`src/lib/actions/cms.ts`](../src/lib/actions/cms.ts), [`src/lib/db/guiasCmsStore.ts`](../src/lib/db/guiasCmsStore.ts), [`src/lib/firebase/db.ts`](../src/lib/firebase/db.ts)).
- **Validación WCAG 2.2 AA:** Controles etiquetados con `<label htmlFor>`, selectores accesibles en `BlockEditor` y contraste conforme en modo claro y oscuro.
- **Criterios de Aceptación:**
  - **Dado** que ingreso al listado `/admin/guias` y abro la guía `1.1` (`guia-integracion-distrital`) o creo una nueva guía en `/admin/guias/nueva` en modo modular, **cuando** consulto el selector de componentes interactivos en `BlockEditor`, **entonces** encuentro disponibles `diagrama-ciclo-integracion`, `diagrama-momentos-tipologias` y `matriz-asociacion-bb` con edición de título/pie y previsualización interactiva en vivo.
  - **Dado** que modifico bloques de texto, tablas (`matrix`) o diagramas y guardo los cambios, **cuando** se ejecuta `guardarGuia` en `src/lib/actions/cms.ts`, **entonces** los cambios se persisten en Cloud Firestore (y en `guiasCmsStore`), se ejecuta `revalidatePath` sobre `/guias-de-vinculacion/integracion-distrital` y la vista pública renderiza inmediatamente la versión actualizada.
