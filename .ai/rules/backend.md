# Backend Rules (FastAPI + Python)

## Configuration & Settings
- Read all environment variables through `backend/app/config.py` (Pydantic `BaseSettings`).
- Never call `os.getenv` directly inside route handlers.
- Update `.env.example` with safe placeholder values when adding a new setting.

## Routes & Structure
- Keep route handlers thin; move reusable business logic into dedicated modules.
- Preserve `GET /api/health` returning `{"status": "ok", ...}`.
- Match request/response shapes exactly with `docs/03-API-CONTRACT.md`.
- Use typed Pydantic models for request bodies and responses.

## Dependencies & Checks
- Pin or floor-version every new package in `backend/requirements.txt`.
- Verify changes with `python -m compileall app` before finishing.