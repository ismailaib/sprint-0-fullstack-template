# Workflow: Add a New Feature

Follow these 5 steps in order for every new feature:

1. **Contract & Scope**
   - Confirm the feature belongs in `docs/01-PRD.md`.
   - Add or update endpoints, payloads, and status codes in `docs/03-API-CONTRACT.md` when the API changes.

2. **Backend**
   - Add Pydantic schemas, settings (if needed), and FastAPI route(s).
   - Keep handlers thin and run `python -m compileall app`.

3. **Frontend**
   - Add or update typed API helpers and focused React components.
   - Implement loading, empty, error, and offline states where relevant.

4. **Verify**
   - Run `npm run lint && npm run build` inside `frontend/`.
   - Confirm `GET /api/health` and the new endpoint work end-to-end.

5. **PR & DoD**
   - Open a focused PR and complete the Definition of Done in `.github/PULL_REQUEST_TEMPLATE.md`.