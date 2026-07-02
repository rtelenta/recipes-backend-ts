## ADDED Requirements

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

### Requirement: Stream response in Vercel AI SDK data-stream protocol
The system SHALL stream the OpenAI response using the Vercel AI SDK data-stream protocol so that `useChat` and `useCompletion` frontend hooks can consume it without any custom parsing.

#### Scenario: Successful streaming response
- **WHEN** OpenAI returns a valid chat completion stream
- **THEN** the server SHALL pipe the stream to the HTTP response using the Vercel AI SDK `toDataStreamResponse` format with `Content-Type: text/event-stream`

#### Scenario: OpenAI API error during streaming
- **WHEN** the OpenAI API returns an error (e.g., rate limit, invalid key)
- **THEN** the server SHALL return a `502 Bad Gateway` response with an error message and SHALL NOT emit a partial stream

### Requirement: CORS support for frontend consumption
The system SHALL allow cross-origin requests from configured frontend origins so that browser-based clients using the Vercel AI SDK hooks can call the endpoint.

#### Scenario: Preflight request from allowed origin
- **WHEN** a browser sends an `OPTIONS` preflight request from an allowed origin
- **THEN** the server SHALL respond with appropriate CORS headers permitting the request

#### Scenario: Request from disallowed origin
- **WHEN** a request arrives from an origin not in the allowed list
- **THEN** the server SHALL reject the request with a `403 Forbidden` response
