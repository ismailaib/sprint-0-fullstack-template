# Security Policy

## Reporting a Vulnerability
Do **not** open a public issue for security vulnerabilities.
Report privately to the repository maintainer via email or GitHub Security Advisories.

## Repository Hygiene Rules
- Never commit API keys, tokens, passwords, or `.env` files.
- Keep `.env.example` updated with safe placeholder values only.
- Validate all inputs on the backend and restrict CORS origins in production.