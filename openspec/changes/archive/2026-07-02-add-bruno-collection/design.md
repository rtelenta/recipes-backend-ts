## Context

The project has a working `POST /chat` endpoint but no built-in way to manually test it. Adding a Bruno collection gives developers a self-documenting, git-friendly alternative to curl or Postman. Bruno stores requests as plain `.bru` files, which diff cleanly and require no account or cloud sync.

## Goals / Non-Goals

**Goals:**
- Create a `bruno/` collection at the project root
- Provide a ready-to-run example request for `POST /chat` with a recipe-related message
- Keep the collection self-contained and runnable against localhost by default

**Non-Goals:**
- Environment variable management beyond a simple localhost URL
- CI integration or automated Bruno runs
- Requests for endpoints that don't exist yet

## Decisions

### Bruno over Postman/Insomnia
Bruno collections are plain text `.bru` files committed alongside the code. No shared workspace, no cloud account, no JSON blob that diffs poorly. The choice fits a local-first developer workflow.

### Single `chat.bru` example request
One focused example is enough to demonstrate the streaming endpoint. The request body matches exactly what `useChat` sends, making it easy for developers to understand the expected payload shape.

### `bruno/` at project root (not inside `src/`)
Bruno collections are developer tooling, not application source. Placing them at the root alongside `.env.example` keeps the `src/` directory clean.

## Risks / Trade-offs

- **Streaming response preview** → Bruno displays the raw SSE/data-stream bytes, not a rendered chat UI. This is fine for verifying the server responds correctly but less readable than a proper chat client.
- **Collection drift** → If the DTO changes (e.g., new required fields), the Bruno example won't auto-update. Low risk for now given the simple message schema.
