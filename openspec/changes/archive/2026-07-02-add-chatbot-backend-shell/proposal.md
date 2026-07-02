## Why

This project needs an initial backend shell to serve as the foundation for a recipe chatbot. Establishing the project structure now ensures all future features are built on a consistent, well-layered architecture from the start.

## What Changes

- Bootstrap a NestJS v11 application with the Express platform
- Integrate the OpenAI SDK as a provider for LLM communication
- Add a chat module with a streaming chat endpoint fully compatible with the Vercel AI SDK protocol (supporting `useChat` / `useCompletion` hooks)
- Configure environment variable handling for OpenAI API key and other secrets
- Wire up global middleware (CORS, validation pipes) needed for frontend consumption

## Capabilities

### New Capabilities

- `chat`: HTTP chat endpoint that accepts messages and streams an OpenAI response in the Vercel AI SDK data-stream protocol format

### Modified Capabilities

## Impact

- Creates the entire NestJS application shell (main.ts, AppModule, configuration)
- Adds `openai` and `ai` (Vercel AI SDK) as runtime dependencies
- Introduces the `chat` module (controller, service, module) as the first feature slice
- No existing code is broken — this is a greenfield setup
