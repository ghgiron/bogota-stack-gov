# Flujos de Experiencia de Usuario y Matriz de 12 Estados (`docs/UX_FLOWS.md`)

> **Proyecto:** Bogotá Stack — Plataforma B2G de Estandarización Digital y Servicios a la Ciudadanía  
> **Propósito:** Documentar mediante diagramas verificables los 6 recorridos críticos del sistema y auditar la cobertura real de los **12 Estados Obligatorios de Diseño UI/UX** por cada módulo para erradicar el "síndrome de pantalla feliz".

---

## 1. Diagramas de los 6 Recorridos Críticos de Usuario

### 1.1 Recorrido 1: Descubrimiento Rápido y Navegación por Rol (Portal Principal → Guías / Normativa)

```mermaid
flowchart LR
  A["Inicio (/)\nHeroSearch + JtbdGrid"] -->|"Presiona '/' o filtra categoría"| B["Sugerencias Reactivas\n(Guías, APIs, Kit UI, Normativa)"]
  B -->|"Selecciona Guía"| C["Hub /guias-de-vinculacion\nPestaña: Guías de Vinculación"]
  B -->|"Selecciona Normativa"| D["Hub /guias-de-vinculacion\nPestaña: Repositorio Normativo"]
  C -->|"Filtra por Rol (UX/UI, Ingeniería, Directivo)"| E["GuideCardList\nTarjetas filtradas en vivo"]
  E -->|"Clic en Guía"| F["Detalle /guias-de-vinculacion/[slug]\no ruta especializada (/autenticacion)"]
  D -->|"Filtra por Nivel Obligatoriedad"| G["RepositorioNormativo\nEnlace SISJUR / Descarga Anexo"]
```

### 1.2 Recorrido 2: Ciudadanía e Identidad Digital Federada (`B-Wallet OID4VCI` + `KYC 4 Pasos` + *Once-Only*)

```mermaid
sequenceDiagram
  autonumber
  actor Val as Ciudadanía (Valentina Gómez)
  participant Portal as Trámite Distrital (OnceOnlyForm)
  participant KC as OIDC Distrital / B-Wallet
  participant RNEC as Registraduría (ANI / RNEC)
  participant Cat as Catastro Distrital (UAECD)

  Val->>Portal: Inicia trámite distrital (Paso 1 de StepperVertical)
  Portal->>KC: Solicita autenticación OIDC / Presentación OpenID4VP
  KC->>RNEC: Verifica vigencia y prueba de vida (KYC 4 Pasos)
  RNEC-->>KC: Confirmación + emisión de identityHash seudonimizado
  KC-->>Portal: Token JWT firmado + atributos certificados
  Portal->>Cat: Consulta automática de predio por CHIP (Interoperabilidad)
  Cat-->>Portal: Dirección y titularidad certificadas
  Portal-->>Val: Muestra OnceOnlyForm con campos de identidad bloqueados (readOnly) y verificados
  Val->>Portal: Completa únicamente los datos específicos de la solicitud (Cero Papel)
```

### 1.3 Recorrido 3: Simulación Técnica en Sandbox Split-Screen (`Building Block B-Pay`)

```mermaid
flowchart TD
  S1["Desarrollador abre ficha Building Block\n(/soluciones-compartidas/bb-payment)"] --> S2["Selecciona audiencia en BbTripleAudienceTabs\n(Estratégica | Diseño UX | Técnica)"]
  S2 --> S3["Configura parámetros en SplitScreenSandbox\n(citizenId, conceptCode, amount, entityId)"]
  S3 --> S4["Pulsa 'Ejecutar Petición Sandbox'\n(Estado: isExecuting = true)"]
  S4 --> S5["POST /api/mock/payment/initiate"]
  S5 -->|"Payload válido (HTTP 200)"| S6["Consola muestra JSON firmado\n(transactionId, signature HMAC-SHA256, latencia ms)"]
  S5 -->|"Parámetro faltante o monto <= 0 (HTTP 400)"| S7["Consola resalta error estructurado\npara depuración del desarrollador"]
```

### 1.4 Recorrido 4: Recomendador Predictivo y Asistente Conversacional de IA Distrital

```mermaid
flowchart LR
  I1["Arquitecto ingresa a\n/ia-distrital/recomendador"] --> I2["Selecciona entidad y caso preset\no escribe requerimiento de trámite"]
  I2 --> I3["generatePredictiveBlueprint()\nCalcula IAI = 0.30N + 0.25T + 0.20S + 0.15D + 0.10O"]
  I3 --> I4["Actualiza BlueprintMaturityGauge,\nRequiredBuildingBlocksGrid, ApiEndpointsList\ny RecommendedUiComponents"]
  I2 --> I5["PredictiveAssistantChat envía\nPOST /api/chat"]
  I5 --> I6["Stream en vivo desde Gemini 1.5 Flash\n(o createSimulatedStream de contingencia)"]
```

### 1.5 Recorrido 5: Ciclo Editorial en Backoffice Alcaldía de Bogotá (`/admin/guias`)

```mermaid
flowchart TD
  A1["Admin ingresa a /admin/guias"] --> A2["Filtra en GuiasDataGrid o pulsa 'Nueva Guía'"]
  A2 --> A3["Editor /admin/guias/[id]\n(Pestaña 1: Metadatos | Pestaña 2: BlockEditor)"]
  A3 --> A4["Añade/Edita bloques: texto, codigo,\ncomponente, alerta, diagrama, matriz"]
  A4 --> A5["Pulsa 'Guardar Borrador' o 'Publicar'"]
  A5 --> A6["saveGuiaAction -> Firestore 'guias' + guiasCmsStore"]
  A6 --> A7["revalidatePath purga caché pública\ny muestra banner de confirmación"]
```

---

## 2. Matriz de Cobertura de los 12 Estados Obligatorios por Módulo

Convención de auditoría sobre el código real:
- **`✅`** = Implementado y verificado en código.
- **`⚠️`** = Implementado parcialmente (ej. visual pero sin atributo ARIA completo o con estado local básico).
- **`❌`** = Faltante (registrado como brecha para los sprints de remediación).
- **`N/A`** = No aplica por naturaleza estática del componente.

| Módulo / Vista Crítica | 1. Inicial / Reposo | 2. Cargando (*Skeleton/Spinner*) | 3. Procesando (*Submitting/Busy*) | 4. Vacío Inicial (*First Use*) | 5. Sin Resultados (*No Match*) | 6. Éxito / Confirmación | 7. Parcial / Borrador / Paginado | 8. Sin Conexión / Contingencia Local | 9. Error de Validación de Campo | 10. Error de Sistema / Red | 11. Sin Permisos / Guarded | 12. Deshabilitado / Solo Lectura |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Buscador Portada (`HeroSearch`)** | ✅ | N/A | N/A | ✅ | ⚠️ | ✅ | ✅ (Píldoras de categoría) | ✅ (Datos locales) | N/A | N/A | N/A | N/A |
| **Catálogo de Guías (`GuideCardList` + `GuidesFilterBar`)** | ✅ | ⚠️ | N/A | ✅ | ✅ (Botón limpiar filtros) | ✅ | ✅ (Badges de estado y rol) | ✅ (Fallback `guiasCmsStore`) | N/A | ⚠️ | N/A | N/A |
| **Detalle Dinámico de Guía (`/guias-de-vinculacion/[slug]`)** | ✅ | ❌ (`loading.tsx` faltante) | N/A | ✅ (Mensaje guía sin bloques) | ✅ (Vista guía no encontrada) | ✅ (Copiado de snippets) | ✅ (Badge `Borrador`/`Publicado`) | ✅ (Fallback SSR en memoria) | N/A | ⚠️ | N/A | ✅ |
| **Simuladores Identidad (`BWalletOid4vciSimulator` / `Kyc4StepsWizard`)** | ✅ | ✅ (Animación de cotejo RNEC) | ✅ | ✅ | N/A | ✅ (Credencial emitida + `identityHash`) | ✅ (Progreso paso 1 a 4) | ✅ (Simulación 100% local) | N/A | N/A | N/A | ✅ |
| **Checklist Lenguaje Claro (`LanguageClaroChecklist`)** | ✅ | N/A | N/A | ✅ (`0%` completado) | N/A | ✅ (`100%` completado en verde) | ✅ (Barra porcentual dinámica) | ✅ | N/A | N/A | N/A | N/A |
| **Repositorio Normativo (`RepositorioNormativo`)** | ✅ | ⚠️ | N/A | ✅ | ✅ (Botón restablecer filtros) | ✅ | ✅ (Paginación y conteo) | ✅ (`__normativasMemoryStore`) | N/A | ⚠️ | N/A | N/A |
| **Sandbox B-Pay (`SplitScreenSandbox`)** | ✅ | ✅ (Spinner en consola) | ✅ (`isExecuting`) | ✅ | N/A | ✅ (Badge `200 OK` + firma HMAC) | N/A | ✅ (Mock Route Handler local) | ⚠️ | ✅ (Manejo `400`/`500`) | N/A | ✅ |
| **Formulario *Once-Only* (`OnceOnlyForm`)** | ✅ | N/A | ✅ (`isSubmitting`) | ✅ | N/A | ✅ (Radicado generado) | ✅ (`StepperVertical` 4 pasos) | ✅ | ✅ (`FormErrors` inline) | ⚠️ | N/A | ✅ (Campos `readOnly` con candado) |
| **Playgrounds Kit UI (`InputPlayground`, `ButtonPlayground`, etc.)** | ✅ | ✅ | ✅ | ✅ | N/A | ✅ (Feedback `"¡Copiado!"`) | ✅ (Tabs Diseño/Código/A11y) | ✅ | ✅ (`InputStateMatrix`) | N/A | N/A | ✅ (Estado `disabled` demostrable) |
| **Recomendador y Chat IA (`PredictiveAssistantChat`)** | ✅ | ✅ (Indicador de generación) | ✅ (`isLoading` deshabilita envío) | ✅ (`PromptSuggestions`) | N/A | ✅ (Renderizado streaming) | ✅ (Streaming progresivo por chunks) | ✅ (`createSimulatedStream` automático) | ⚠️ | ✅ (Mensaje de contingencia en chat) | N/A | ✅ |
| **Backoffice Alcaldía de Bogotá Guías (`/admin/guias` + `BlockEditor`)** | ✅ | ✅ | ✅ (`isSaving`, `isPending`) | ✅ (Estado sin bloques) | ✅ (Filtro sin coincidencias) | ✅ (Banner verde de guardado) | ✅ (`Borrador` / `Revisión` / `Publicado`) | ✅ (Persistencia dual memoria) | ✅ (Validación título obligatorio) | ✅ (Banner rojo de error) | ❌ (**`DT-01`**: Falta Auth guard) | ✅ |

---

## 3. Invariantes de Navegación y Experiencia Ciudadana

1. **Cero Callejones sin Salida (*Zero Dead-Ends*):** Toda vista de detalle (`/guias-de-vinculacion/[slug]`, `/developer/building-blocks/[slug]`, `/admin/guias/[id]`) incluye migas de pan (*breadcrumbs*) o botón explícito `"Volver al catálogo"` en la parte superior.
2. **Atajo Global de Búsqueda (`/`):** En la portada, el listener de teclado para `/` verifica que `document.activeElement` no sea un `<input>` ni `<textarea>` antes de capturar el evento (`e.preventDefault()`).
3. **Persistencia de Foco en Navegación:** El enlace `SkipToContent` dirige siempre a `#main-content`, el cual posee `tabIndex={-1}` y `className="flex-1 focus:outline-none"` para recibir el foco programático sin dibujar un borde gigante alrededor de toda la página.
