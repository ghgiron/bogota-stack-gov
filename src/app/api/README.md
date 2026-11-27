# Paquete Route Handlers API (`src/app/api`)

## Visión General
Expone los endpoints HTTP de servidor (Next.js App Router Route Handlers) para el streaming conversacional del Agente Predictivo con Google Gemini (`/api/chat`), la gestión REST de Guías de Vinculación (`/api/guides` y `/api/guides/[id]`) y el simulador transaccional del Building Block de pagos distritales B-Pay (`/api/mock/payment/initiate`).

## Interfaz
- `[chat/route.ts:POST]`: Recibe `{ messages: ChatMessage[] }` y retorna un `Response` en streaming (`text/plain; charset=utf-8`, `Cache-Control: no-cache, no-transform`) invocado desde `PredictiveAssistantChat`.
- `[guides/route.ts:GET, POST]`:
  - `GET`: Filtra guías por query params (`status`, `category`, `search`) y responde `{ success, count, data }`.
  - `POST`: Valida `title` y `content` y persiste una nueva guía vía `saveGuide()`.
- `[guides/[id]/route.ts:GET, PUT, DELETE]`: Operaciones puntuales por identificador de guía (`getGuideById`, `updateGuide`, `deleteGuide`).
- `[mock/payment/initiate/route.ts:POST]`: Endpoint sandbox del Building Block **B-Pay** que valida `citizenId`, `conceptCode`, `amount` y `entityId`, simula latencia de red (`450ms`) y devuelve un payload firmado (`transactionId`, `checkoutUrl`, `status: "INITIALIZED"`, `signature: "HMAC-SHA256-..."`).

## Invariantes
- `[chat/route.ts:POST]`: Si `messages` no es un arreglo o está vacío, debe responder `HTTP 400` sin invocar al SDK de Gemini. Siempre incluye la cabecera `X-Content-Type-Options: nosniff`.
- `[mock/payment/initiate/route.ts:POST]`: Si falta `citizenId`, `conceptCode` o `amount <= 0`, debe rechazar la transacción con `HTTP 400` y código de error estructurado.
- **Brecha de Seguridad Documentada (`DT-02`):** Los métodos mutadores (`POST`, `PUT`, `DELETE`) en `/api/guides*` y `/api/chat` carecen actualmente de verificación de sesión y *rate limiting*; su aseguramiento está especificado en [`/docs/SECURITY.md`](../../../docs/SECURITY.md).

## Efectos Secundarios
- `[chat/route.ts]`: Consumo de cuota de Google Gemini API (`GEMINI_API_KEY`) o activación del stream simulado local si la variable no está definida.
- `[guides/route.ts, guides/[id]/route.ts]`: Lectura y escritura en Cloud Firestore / repositorio en memoria.

## Verificación
- Verificación de tipos de Route Handlers: `npx tsc --noEmit`
- Prueba de humo del endpoint de chat (con servidor activo): `curl -X POST http://localhost:3000/api/chat -H "Content-Type: application/json" -d '{"messages":[{"role":"user","content":"Explica el principio Once-Only"}]}'`
