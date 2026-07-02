## 1. Project Bootstrap

- [x] 1.1 Initialise the NestJS project with `nest new` (or scaffold manually) using the Express platform and TypeScript strict mode
- [x] 1.2 Install runtime dependencies: `openai`, `ai` (Vercel AI SDK), `@nestjs/config`, `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express`
- [x] 1.3 Create a `.env.example` file documenting `OPENAI_API_KEY` and `CORS_ORIGIN` variables
- [x] 1.4 Add `@nestjs/config` `ConfigModule.forRoot({ isGlobal: true })` to `AppModule`

## 2. App Bootstrap Configuration

- [x] 2.1 Configure `main.ts` to enable CORS via `app.enableCors()` reading `CORS_ORIGIN` from the environment (default `*`)
- [x] 2.2 Enable `ValidationPipe` globally in `main.ts` with `whitelist: true` and `forbidNonWhitelisted: true`

## 3. Chat Module

- [x] 3.1 Create `src/chat/chat.module.ts` importing `ConfigModule` and declaring `ChatController` and `ChatService`
- [x] 3.2 Create `src/chat/dto/chat-request.dto.ts` with a `messages` array field validated by `class-validator` (non-empty array, each item has `role` and `content`)
- [x] 3.3 Create `src/chat/chat.service.ts` that instantiates the OpenAI provider via the Vercel AI SDK and exposes a `streamChat(messages)` method returning the `StreamTextResult`
- [x] 3.4 Create `src/chat/chat.controller.ts` with a `POST /chat` handler that delegates to `ChatService.streamChat` and pipes the result to the response using `toDataStreamResponse()`
- [x] 3.5 Register `ChatModule` in `AppModule`

## 4. Error Handling

- [x] 4.1 Wrap the OpenAI call in `ChatService` with try/catch to throw a NestJS `BadGatewayException` on API errors before any bytes are sent to the client
