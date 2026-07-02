## Why

Developers need a fast, version-controlled way to manually test and explore the `POST /chat` endpoint without reaching for Postman or writing raw curl commands. Adding a Bruno collection to the repo makes the API immediately explorable by anyone who clones the project.

## What Changes

- Add a `bruno/` folder at the project root containing a Bruno collection
- Add an example request for `POST /chat` with a sample recipe-related message payload
- Add a `bruno.json` collection manifest

## Capabilities

### New Capabilities

### Modified Capabilities

## Impact

- New `bruno/` directory at project root (no code changes)
- No runtime dependencies added
- No existing code modified
