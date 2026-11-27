# Catálogo de Historias de Usuario y Criterios de Aceptación (`docs/USER_STORIES.md`)

> **Proyecto:** Bogotá Stack — Plataforma B2G de Estandarización Digital y Servicios a la Ciudadanía  
> **Formato de Verificación:** Cada historia define su arquetipo, estado actual en el repositorio (`[HECHO]`, `[PARCIAL]`, `[PENDIENTE]`), archivos reales que la implementan y criterios verificables en formato **`Dado / Cuando / Entonces`**.

---

## 1. Arquetipos de Usuario del Ecosistema

1. **Ciudadanía (Persona Usuaria Final — ej. Valentina Gómez):** Habitante de Bogotá D.C. que realiza trámites o solicita servicios distritales y exige experiencias rápidas, accesibles en móvil, en lenguaje claro y sin tener que adjuntar documentos que el Estado ya posee (*Once-Only*).
2. **Ingeniero / Equipo Técnico Distrital:** Desarrollador frontend, backend o full-stack de una de las 57 entidades distritales que necesita integrar autenticación **OIDC Distrital**, pasarela de pagos (`B-Pay`), interoperabilidad o componentes UI sin reinventar la rueda.
3. **Diseñador UX/UI y Comunicador de Servicio a la Ciudadanía:** Profesional encargado de estructurar flujos transaccionales (`Steppers`), aplicar tokens de color/tipografía, verificar accesibilidad WCAG 2.2 AA y redactar contenidos en Lenguaje Claro.
4. **Arquitecto de Soluciones / Directivo TIC Distrital:** Líder técnico que evalúa el nivel de madurez de un trámite mediante el **Índice de Adopción e Integración (IAI)**, consulta decretos obligatorios en el Repositorio Normativo y diseña planos de integración con el Agente Predictivo de IA.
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
- **Como** persona de la ciudadanía o funcionario que navega por teclado o requiere mayor tamaño de letra,
- **Quiero** disponer de un enlace de salto directo al contenido principal y controles visibles para aumentar/disminuir la fuente (`A-` / `A+`),
- **Para** navegar por toda la plataforma sin barreras visuales ni motoras conforme a la Resolución 1519 de 2020.
- **Estado:** **`[HECHO]`** (Controles `A-/A+` y `SkipToContent` en [`src/components/layout/HeaderBogota.tsx`](../src/components/layout/HeaderBogota.tsx) y [`SkipToContent.tsx`](../src/components/layout/SkipToContent.tsx); modo alto contraste global registrado en `DT-08`).
- **Criterios de Aceptación:**
  - **Dado** que acabo de cargar cualquier página de Bogotá Stack, **cuando** presiono la tecla `Tab` por primera vez, **entonces** aparece en la esquina superior izquierda el botón `"Saltar al contenido principal"` con contraste `#CC0E35` y borde `#FAB62D`, y al presionar `Enter` el foco pasa a `<main id="main-content">`.
  - **Dado** que pulso los botones `A+` o `A-` en la barra institucional superior, **cuando** se ejecuta el manejador, **entonces** el tamaño base del documento (`document.documentElement.style.fontSize`) se ajusta proporcionalmente dentro del rango seguro `[85%, 125%]`.

#### `US-03` — Ruta Guiada de Inducción para Nuevas Entidades (`/empezar`)
- **Como** líder de proyecto de una entidad distrital que inicia la digitalización de un servicio para la ciudadanía,
- **Quiero** recorrer una ruta secuencial de 4 fases (Diagnóstico, Diseño con Kit UI, Integración de Building Blocks y Certificación IAI),
- **Para** comprender el orden exacto de adopción del estándar Bogotá Stack.
- **Estado:** **`[HECHO]`** ([`src/app/empezar/page.tsx`](../src/app/empezar/page.tsx)).
- **Criterios de Aceptación:**
  - **Dado** que accedo a `/empezar`, **cuando** consulto las fases de adopción, **entonces** cada etapa presenta enlaces directos y accionables hacia las Guías de Vinculación, el Kit UI y las Soluciones Compartidas.

---

### Dominio B: Guías de Vinculación, Lenguaje Claro e Identidad Digital

#### `US-04` — Consulta de Guías de Vinculación y Cálculo del Índice IAI
- **Como** arquitecto o líder de producto distrital,
- **Quiero** filtrar el catálogo de Guías de Vinculación por mi rol (`UX / UI`, `Ingeniería`, `Directivo`) y consultar la fórmula ponderada del Índice de Adopción e Integración (`IAI`),
- **Para** conocer los criterios técnicos con los que la Alcaldía de Bogotá evalúa la madurez de nuestros trámites para la ciudadanía.
- **Estado:** **`[HECHO]`** ([`src/app/guias-de-vinculacion/page.tsx`](../src/app/guias-de-vinculacion/page.tsx), [`src/components/guias/IaiFormulaBox.tsx`](../src/components/guias/IaiFormulaBox.tsx), [`src/components/guias/GuideCardList.tsx`](../src/components/guias/GuideCardList.tsx)).
- **Criterios de Aceptación:**
  - **Dado** el catálogo en `/guias-de-vinculacion`, **cuando** selecciono un filtro de audiencia o escribo en el buscador, **entonces** la lista de guías se actualiza en tiempo real y muestra un estado vacío con botón de limpieza si no hay coincidencias.
  - **Dado** el componente `IaiFormulaBox`, **cuando** se visualiza la ecuación del Decreto Distrital 207 de 2026, **entonces** desglosa claramente los 5 factores y sus pesos (`25% Identidad Digital`, `20% Interoperabilidad`, `20% UX/UI y Accesibilidad`, `20% Pasarela B-Pay`, `15% Datos Abiertos y Carpeta Ciudadana`).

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
- **Como** líder jurídico, arquitecto o persona de la ciudadanía interesada en el marco regulatorio de Gobierno Digital de Bogotá,
- **Quiero** buscar y filtrar decretos, leyes y resoluciones por entidad emisora, temática o nivel de obligatoriedad (`Estándar Distrital`, `Lineamiento Distrital`, `Ley Nacional`, `Política Pública`),
- **Para** acceder directamente al texto oficial en SISJUR o descargar su documento anexo.
- **Estado:** **`[HECHO]`** ([`src/components/normativa/RepositorioNormativo.tsx`](../src/components/normativa/RepositorioNormativo.tsx), [`src/lib/firebase/normativa.ts`](../src/lib/firebase/normativa.ts)).
- **Criterios de Aceptación:**
  - **Dado** el `RepositorioNormativo` en `/guias-de-vinculacion` (pestaña Normativa), **cuando** filtro por nivel de obligatoriedad o palabra clave, **entonces** la tabla muestra los instrumentos coincidentes con enlace externo seguro (`target="_blank" rel="noopener noreferrer"`) y paginación.

#### `US-11` — Generación de Planos de Arquitectura y Consulta en Streaming con el Agente Predictivo IA
- **Como** arquitecto de soluciones de una entidad distrital (ej. Hacienda, Catastro, Movilidad, Planeación),
- **Quiero** describir en lenguaje natural un trámite para la ciudadanía y recibir tanto un plano arquitectónico completo (con puntaje `IAI`, *Building Blocks* requeridos, endpoints API y componentes UI) como asesoría conversacional en streaming con Google Gemini,
- **Para** acelerar el diseño técnico del servicio cumpliendo todos los estándares del Distrito.
- **Estado:** **`[HECHO]`** ([`src/app/ia-distrital/recomendador/page.tsx`](../src/app/ia-distrital/recomendador/page.tsx), [`src/components/ia/PredictiveAssistantChat.tsx`](../src/components/ia/PredictiveAssistantChat.tsx), [`src/lib/services/aiPredictorService.ts`](../src/lib/services/aiPredictorService.ts), [`src/lib/ai/gemini.ts`](../src/lib/ai/gemini.ts)).
- **Criterios de Aceptación:**
  - **Dado** el Recomendador de IA Distrital, **cuando** selecciono un caso preconfigurado (`Certificado Catastral`, `Permiso Espacio Público`, `Inscripción RIT`, `Subsidio de Vivienda`) o envío una consulta libre, **entonces** se actualiza el velocímetro `BlueprintMaturityGauge` con la fórmula `IAI = 0.30N + 0.25T + 0.20S + 0.15D + 0.10O` y el chat responde en streaming continuo vía `/api/chat` (usando Gemini `gemini-1.5-flash` o el motor de contingencia local si no hay API key).

#### `US-12` — Administración Editorial de Guías en el Backoffice Alcaldía de Bogotá (`/admin/*`)
- **Como** administrador rector de la Alcaldía de Bogotá en el Backoffice,
- **Quiero** crear, editar mediante bloques modulares (`texto`, `codigo`, `componente`, `alerta`, `diagrama`, `matriz`), cambiar de estado (`Borrador`, `Revisión`, `Publicado`) o eliminar Guías de Vinculación e instrumentos normativos,
- **Para** mantener actualizado el catálogo oficial de Bogotá Stack con reflejo inmediato en el portal público sin necesidad de redesplegar código.
- **Estado:** **`[PARCIAL]`** (Funcionalidad CRUD y `revalidatePath` 100% implementadas en [`src/app/admin/guias/*`](../src/app/admin/guias/); pendiente cierre de autenticación `DT-01`).
- **Criterios de Aceptación:**
  - **Dado** el editor modular en `/admin/guias/[id]`, **cuando** agrego o reordeno bloques en `BlockEditor` y pulso `"Guardar y Publicar"`, **entonces** `saveGuiaAction` persiste el documento normalizado en Cloud Firestore (y en `guiasCmsStore`), ejecuta `revalidatePath` y la guía queda inmediatamente disponible en `/guias-de-vinculacion/[slug]`.
