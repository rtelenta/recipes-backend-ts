## 1. Dependency Swap

- [x] 1.1 Remove `@ai-sdk/openai` and install `@ai-sdk/groq` via pnpm

## 2. ChatService Refactor

- [x] 2.1 Replace `import { createOpenAI } from '@ai-sdk/openai'` with `import { createGroq } from '@ai-sdk/groq'` in `src/chat/chat.service.ts`
- [x] 2.2 Replace `createOpenAI({ apiKey: ... })` with `createGroq({ apiKey: ... })` and update the config key from `OPENAI_API_KEY` to `GROQ_API_KEY`
- [x] 2.3 Update the model reference from `gpt-4o-mini` to `llama-3.3-70b-versatile`

## 3. Environment Configuration

- [x] 3.1 Update `.env.example` — replace `OPENAI_API_KEY` with `GROQ_API_KEY`
