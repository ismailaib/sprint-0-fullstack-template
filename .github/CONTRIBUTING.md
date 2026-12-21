# Contributing Guide

## Branching Workflow
- Branch from `main` using `feat/<name>`, `fix/<name>`, or `docs/<name>`.
- Keep pull requests small and focused on one goal.

## Before Opening a PR
1. Run `python -m compileall app` inside `backend/` and confirm `/api/health` returns `200 OK`.
2. Run `npm run lint && npm run build` inside `frontend/`.
3. Update `docs/03-API-CONTRACT.md` if any endpoint changed.
4. Never commit `.env` files or real secrets.

## Commit Style
Use clear Conventional Commits:
- `feat: add menu endpoint`
- `fix: handle offline API state`
- `docs: update architecture diagram`