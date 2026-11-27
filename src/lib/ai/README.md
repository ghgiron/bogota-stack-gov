# Paquete de Inteligencia Artificial Distrital (`src/lib/ai`)

## Visión General
Encapsula el motor conversacional del **Agente Predictivo del Bogotá Stack** impulsado por **Google Gemini (`gemini-1.5-flash`)** y las instrucciones de sistema (`BOGOTA_STACK_SYSTEM_PROMPT`) que codifican el rol de Arquitecto Jefe de Soluciones Digitales de la Alcaldía de Bogotá.

## Interfaz
- `[prompts.ts:BOGOTA_STACK_SYSTEM_PROMPT]`: Prompt maestro del sistema que instruye al modelo en los lineamientos del Bogotá Stack: Principio *Once-Only* (Ley 2052 de 2020), divulgación progresiva con Steppers, *Building Blocks* distritales (`Autenticación SSO OIDC`, `B-Pay`, `Carpeta de la Ciudadanía`, `Notificaciones`, `Firma PKI`), accesibilidad WCAG 2.2 Nivel AA (`44×44px`, radios `5px`/`15px`) y tono institucional orientado a la ciudadanía.
- `[gemini.ts:ChatMessage, isGeminiConfigured, generateDistritalChatStream]`:
  - `generateDistritalChatStream(messages)`: Inicia una sesión de chat en streaming (`sendMessageStream`) con `gemini-1.5-flash` (`temperature: 0.3`, `maxOutputTokens: 2048`) y devuelve un `ReadableStream<Uint8Array>`.
  - `createSimulatedStream(userQuery)` (interno): Motor de contingencia determinista que genera respuestas técnicas en streaming palabra por palabra (intervalo de `25ms`) sobre *Once-Only*, *Steppers* y *B-Pay* cuando `GEMINI_API_KEY` no está presente o ocurre un error de red.

## Invariantes
- `[gemini.ts:generateDistritalChatStream]`: La función **nunca** debe lanzar una excepción no controlada hacia `/api/chat` por falta de `GEMINI_API_KEY` o caída del servicio externo; ante cualquier fallo de inicialización del SDK de Gemini, debe degradar de forma elegante (*graceful degradation*) hacia `createSimulatedStream()`.
- `[gemini.ts]`: La llave `process.env.GEMINI_API_KEY` se evalúa exclusivamente en el runtime Node.js del servidor.

## Efectos Secundarios
- Llamadas HTTPS en streaming hacia la API de Google Generative AI (`generativelanguage.googleapis.com`) cuando `isGeminiConfigured` es `true`.

## Verificación
- Verificación de tipos: `npx tsc --noEmit`
