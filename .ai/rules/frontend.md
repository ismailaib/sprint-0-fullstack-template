# Frontend Rules (React + TypeScript + Vite)

## API & Environment
- Read backend URLs from `import.meta.env.VITE_API_BASE_URL`.
- Never hardcode production URLs or server-side secrets in client code.

## TypeScript & Modules
- Keep TypeScript strict; avoid `any` and type API responses explicitly.
- Keep React components small, cohesive, and focused on a single responsibility.
- Use semantic HTML and accessible labels, headings, and controls.

## UX States & Checks
- Handle loading, empty, error, and offline backend states explicitly.
- Never fail silently on failed `fetch()` calls.
- Verify changes with `npm run lint` and `npm run build` before finishing.