## Why

The current implementation uses OpenAI (`gpt-4o-mini`) as the LLM provider. Switching to Groq gives significantly faster inference (Groq's LPU hardware), lower cost, and access to open-weight models like Llama. The Vercel AI SDK already has a first-party Groq provider (`@ai-sdk/groq`), so the swap is minimal and the external API contract (endpoint, streaming protocol, message format) does not change at all.

## What Changes

- Replace `@ai-sdk/openai` with `@ai-sdk/groq` in `ChatService`
- Swap the model reference from `gpt-4o-mini` to `llama-3.3-70b-versatile` (or equivalent fast Groq model)
- Replace the `OPENAI_API_KEY` env var with `GROQ_API_KEY`
- Update `.env.example` to reflect the new key name
- Remove the `@ai-sdk/openai` package (no longer needed)

## Capabilities

### Modified Capabilities

- `chat`: The `POST /chat` endpoint continues to function identically — same request shape, same Vercel AI SDK streaming protocol, same response format. Only the underlying model provider changes.

## Impact

- `src/chat/chat.service.ts` — provider swap, model name update
- `.env.example` — key name update
- `package.json` / `pnpm-lock.yaml` — remove `@ai-sdk/openai`, add `@ai-sdk/groq`
- No changes to controller, DTO, module wiring, or tests
