# Workflow: PR & Diff Review Checklist

Before approving or merging any change (human or AI-assisted), verify:

## Scope & Docs
- [ ] Change stays strictly within `docs/01-PRD.md` and the task goal.
- [ ] `docs/03-API-CONTRACT.md` updated if any route, field, or status code changed.
- [ ] `README.md` or `.env.example` updated if setup or env vars changed.

## Code Quality & Safety
- [ ] No hardcoded secrets, tokens, or edits to `.env`.
- [ ] Backend validates all inputs and preserves `GET /api/health`.
- [ ] Frontend handles loading, error, and offline states cleanly.
- [ ] No unrelated refactors or dead code left in the diff.

## Automated Checks
- [ ] Backend check passes (`python -m compileall app`).
- [ ] Frontend type check and build pass (`npx tsc --noEmit && npm run build`).