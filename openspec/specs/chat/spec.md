# Chat Capability Spec

## Purpose

The chat capability exposes an HTTP endpoint that accepts user messages and streams AI-generated recipe assistant responses back to the client using the Vercel AI SDK data-stream protocol.

---

## Requirements

### Requirement: Accept chat messages

The system SHALL expose a `POST /chat` endpoint that accepts a JSON body containing an array of messages in the Vercel AI SDK `CoreMessage` format (role + content pairs).

#### Scenario: Valid request is received

- **WHEN** a client sends `POST /chat` with a JSON body `{ "messages": [{ "role": "user", "content": "..." }] }`
- **THEN** the server SHALL begin processing the request and return a streaming response

#### Scenario: Empty messages array is sent

- **WHEN** a client sends `POST /chat` with `{ "messages": [] }`
- **THEN** the server SHALL return a `400 Bad Request` response

#### Scenario: Missing messages field

- **WHEN** a client sends `POST /chat` without a `messages` field
- **THEN** the server SHALL return a `400 Bad Request` response

#### Scenario: Malformed JSON body

- **GIVEN** a client sends `POST /chat`
- **WHEN** the body is not valid JSON
- **THEN** the server responds with `400 Bad Request`

---

### Requirement: Stream response in Vercel AI SDK data-stream protocol

The system SHALL stream the LLM response using the Vercel AI SDK data-stream protocol so that `useChat` and `useCompletion` frontend hooks can consume it without any custom parsing.

#### Scenario: Successful streaming response

- **WHEN** the LLM provider returns a valid chat completion stream
- **THEN** the server SHALL pipe the stream to the HTTP response using the Vercel AI SDK `toDataStreamResponse` format with `Content-Type: text/event-stream`

#### Scenario: LLM provider API error during streaming

- **WHEN** the Groq API returns an error (e.g., rate limit, invalid key)
- **THEN** the server SHALL return a `502 Bad Gateway` response with an error message and SHALL NOT emit a partial stream

---

### Requirement: CORS support for frontend consumption

The system SHALL allow cross-origin requests from configured frontend origins so that browser-based clients using the Vercel AI SDK hooks can call the endpoint.

#### Scenario: Request from allowed origin

- **GIVEN** a browser client on an allowed origin sends a request to `POST /chat`
- **WHEN** the server processes the request
- **THEN** the response includes the appropriate `Access-Control-Allow-Origin` header for that origin

#### Scenario: Request from disallowed origin

- **WHEN** a request arrives from an origin not in the allowed list
- **THEN** the server SHALL reject the request with a `403 Forbidden` response

#### Scenario: Preflight request from allowed origin

- **WHEN** a browser sends an `OPTIONS` preflight request from an allowed origin
- **THEN** the server SHALL respond with appropriate CORS headers permitting the request

---

### Requirement: Groq API key configuration

The system SHALL read the Groq API key from the `GROQ_API_KEY` environment variable and use it to authenticate with the Groq API. The `OPENAI_API_KEY` variable is no longer required.

#### Scenario: GROQ_API_KEY is set

- **WHEN** the application starts with `GROQ_API_KEY` present in the environment
- **THEN** the server SHALL authenticate successfully with Groq and be ready to handle chat requests

#### Scenario: GROQ_API_KEY is missing

- **WHEN** the application starts without `GROQ_API_KEY` set
- **THEN** the server SHALL throw a configuration error on startup and refuse to start
