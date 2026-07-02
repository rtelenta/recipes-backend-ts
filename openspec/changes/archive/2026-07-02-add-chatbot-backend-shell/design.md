## Context

This is a greenfield NestJS v11 backend for a recipe chatbot. There is no existing code — the change establishes the entire project foundation including the app bootstrap, global configuration, and the first feature module (`chat`). The chat endpoint must stream responses using the Vercel AI SDK data-stream protocol so that frontend `useChat` / `useCompletion` hooks work without any custom client-side parsing.

## Goals / Non-Goals

**Goals:**
- Bootstrap a runnable NestJS app with Express platform
- Expose `POST /chat` that streams OpenAI completions in Vercel AI SDK format
- Wire CORS globally so the frontend can call the API from the browser
- Load the OpenAI API key from environment via NestJS `ConfigModule`

**Non-Goals:**
- Authentication / authorization (future change)
- Persistent conversation history or database integration (future change)
- Rate limiting or usage tracking (future change)
- Any recipe-domain business logic (future change)

## Decisions

### 1. Vercel AI SDK `streamText` + `toDataStreamResponse`
**Decision**: Use the `ai` package (`streamText`) to wrap the OpenAI SDK call and pipe the result via `toDataStreamResponse()` directly to the Express `Response` object.

**Why over raw OpenAI streaming**: The `streamText` helper already speaks the Vercel AI SDK data-stream wire format. Rolling a custom protocol would require re-implementing chunk encoding that `useChat` expects, creating a maintenance burden and an easy source of subtle bugs.

**Alternative considered**: Manually stream `openai.chat.completions.create({ stream: true })` and format chunks as SSE — rejected because it duplicates what `streamText` already does correctly.

### 2. `ConfigModule` for environment variables
**Decision**: Use `@nestjs/config` (`ConfigModule.forRoot({ isGlobal: true })`) to load `.env` values. Inject `ConfigService` into the `ChatService` to retrieve `OPENAI_API_KEY`.

**Why**: Keeps secret loading in one place, avoids `process.env` scattered across files, and makes the dependency explicit for future testing.

### 3. NestJS layering for `chat` module
**Decision**: Introduce three files under `src/chat/`:
- `chat.controller.ts` — handles `POST /chat`, parses the DTO, delegates to service, pipes the stream to `res`
- `chat.service.ts` — constructs the `streamText` call, owns the OpenAI provider instance
- `chat.module.ts` — wires controller + service, imports `ConfigModule`

**Why**: Follows the project's layered architecture constraint (Controller → Service → Provider). The controller owns HTTP concerns only; the service owns LLM orchestration.

### 4. CORS configured globally in `main.ts`
**Decision**: Enable `app.enableCors()` in `main.ts` with an `CORS_ORIGIN` env var controlling allowed origins (defaults to `*` for local dev).

**Why over a per-module guard**: CORS is a cross-cutting infrastructure concern, not a feature of any single module.

## Risks / Trade-offs

- **Vercel AI SDK version lock** → The data-stream protocol is stable across Vercel AI SDK v3/v4; pin a minor version and review on upgrades.
- **No auth on `POST /chat`** → The endpoint is public in this shell. This is intentional and must be addressed before production deployment.
- **OpenAI errors mid-stream** → If OpenAI errors after the response headers are sent, the client may receive a truncated stream without an HTTP error status. The service should error before sending any bytes when possible; mid-stream errors will close the connection.
