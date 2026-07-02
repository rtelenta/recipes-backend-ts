## Context

`ChatService` currently uses `@ai-sdk/openai` + `createOpenAI()` to instantiate the LLM provider and calls `streamText` with `gpt-4o-mini`. Everything else (controller, DTO, module wiring, streaming protocol) is already provider-agnostic because it goes through the Vercel AI SDK abstraction. The only code that knows about OpenAI is inside `ChatService`.

## Goals / Non-Goals

**Goals:**
- Swap `@ai-sdk/openai` for `@ai-sdk/groq` inside `ChatService`
- Update model reference to a fast Groq-hosted model (`llama-3.3-70b-versatile`)
- Rename the env var from `OPENAI_API_KEY` to `GROQ_API_KEY`
- Keep the external API contract (endpoint, protocol, DTO) completely unchanged

**Non-Goals:**
- Supporting both providers simultaneously or making the provider configurable at runtime
- Changing the streaming protocol or response format
- Any controller, DTO, module, or test changes

## Decisions

### 1. Drop `@ai-sdk/openai`, add `@ai-sdk/groq`
**Decision**: Remove `@ai-sdk/openai` from `package.json` and add `@ai-sdk/groq`. Update the single import in `ChatService`.

**Why**: The Vercel AI SDK's Groq provider (`@ai-sdk/groq`) is a first-party package with the same interface as `@ai-sdk/openai` — `createGroq()` returns a callable that produces a `LanguageModelV2`, identical to what `createOpenAI()` produces. The call site in `streamText` doesn't change at all.

**Alternative considered**: Keep `@ai-sdk/openai` and point it at a Groq-compatible OpenAI endpoint via `baseURL` override — rejected because it's a hack that bypasses the official Groq SDK and makes the intent opaque.

### 2. Model: `llama-3.3-70b-versatile`
**Decision**: Default to `llama-3.3-70b-versatile` as the Groq model.

**Why**: It's Groq's recommended general-purpose fast model, comparable in capability to `gpt-4o-mini` for chat use cases, and is currently free-tier eligible for development.

### 3. Affected layer: Service only
**Decision**: All changes are confined to `ChatService` (the Provider layer). No controller or module changes needed.

**Why**: The layered architecture already isolates provider selection in the service. The controller only calls `streamChat()` and doesn't care about the underlying model.

## Risks / Trade-offs

- **Model behavior difference** → Llama 3.3 70B has different strengths/weaknesses than GPT-4o-mini. Recipe chatbot quality may vary; tune the model choice after testing.
- **Groq rate limits** → Free-tier Groq has lower rate limits than OpenAI. Not a concern in dev; revisit before production.
- **Env var rename is a breaking change for existing deployments** → Any deployed instance using `OPENAI_API_KEY` must be updated. Covered by updating `.env.example`.
