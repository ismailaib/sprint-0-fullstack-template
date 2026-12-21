# Security Rules (Mandatory)

## Secrets & Environment
- Never commit API keys, tokens, passwords, or private certificates.
- Never read, print, or modify real `.env` files; use `.env.example` for docs.
- Never expose server-only secrets with the `VITE_` prefix.

## Input, Queries & Network
- Validate and sanitize all external input on the backend with Pydantic.
- Use parameterized queries or ORM helpers — never interpolate raw SQL strings.
- Keep CORS origins restricted via `ALLOWED_ORIGINS` (no wildcard in production).

## Safe UI & Errors
- Avoid raw HTML injection (`innerHTML`) — prefer `textContent` and safe DOM APIs.
- Return safe error messages to clients without leaking stack traces or secrets.