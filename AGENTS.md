# AGENTS.md — Repository Standards (Tool-Agnostic)

This file is the single source of truth for **any** AI coding agent working in this repository.

## 1. Read Before Coding
1. `docs/01-PRD.md` — scope, target users, and non-goals.
2. `docs/02-ARCHITECTURE.md` — system boundaries and key ADRs.
3. `docs/03-API-CONTRACT.md` — endpoints, payloads, and status codes.
4. `.ai/rules/*` — backend, frontend, and security standards.
5. `.ai/workflows/*` — step-by-step feature and review checklists.

## 2. Repository Map
- `backend/` — FastAPI REST API (`app/config.py`, `app/main.py`)
- `frontend/` — React + Vite + TypeScript client (`src/App.tsx`)
- `docs/` — project PRD, architecture decisions, and API contract prompts
- `.github/` — CI workflows, templates, CODEOWNERS, PR DoD checklist
- `.ai/` — universal AI rules and reusable workflows

## 3. Standard Commands
- Backend dev: `cd backend && uvicorn app.main:app --reload`
- Backend check: `cd backend && python -m compileall app`
- Frontend dev: `cd frontend && npm run dev`
- Frontend checks: `cd frontend && npm run lint && npm run build`

## 4. Hard Boundaries
- Keep diffs minimal and scoped to the requested task.
- Never invent features outside `docs/01-PRD.md`.
- Never commit secrets, API keys, or edits to real `.env` files.
- Never remove or break `GET /api/health`.