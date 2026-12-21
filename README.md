# Sprint 0 Full-Stack Template

Reusable starter repository: **React (Vite + TypeScript)** + **FastAPI**. Use
it as a clean foundation for a new project; define the project's own scope and
decisions during Sprint 0 rather than inheriting example product requirements.

## Sprint 0

Sprint 0 turns an idea into a shared, runnable starting point before feature
work begins. As a team:

1. Define the problem, users, MVP, and non-goals in
   [`docs/01-PRD.md`](docs/01-PRD.md).
2. Agree on system boundaries and record important decisions in
   [`docs/02-ARCHITECTURE.md`](docs/02-ARCHITECTURE.md).
3. Describe API endpoints and payloads in
   [`docs/03-API-CONTRACT.md`](docs/03-API-CONTRACT.md).
4. Confirm each participant can run the app and that the checks pass.

The docs are prompts, not pre-filled product decisions. Keep them lightweight
and specific to the project you are building.

## Quick Start

Requirements: Python 3.11+, Node.js 22+, and npm.

### 1. Configure the backend environment

Copy `.env.example` to `backend/.env` and `frontend/.env`. On Windows
PowerShell:

```powershell
Copy-Item .env.example backend/.env
Copy-Item .env.example frontend/.env
```

On macOS/Linux:

```bash
cp .env.example backend/.env
cp .env.example frontend/.env
```

### 2. Start the backend

From the repository root, create and activate a virtual environment:

```powershell
python -m venv backend/.venv
backend/.venv/Scripts/Activate.ps1
```

```bash
python3 -m venv backend/.venv
source backend/.venv/bin/activate
```

Then install dependencies and start FastAPI:

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The health endpoint is available at `http://localhost:8000/api/health`.

### 3. Start the frontend

In a second terminal, from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).
The connection diagram checks `GET /api/health` every five seconds; Vite
proxies local `/api` requests to FastAPI. For a production deployment where the
API has a different origin, set `VITE_API_BASE_URL` to the API's base URL and
allow the frontend origin in `ALLOWED_ORIGINS`.

## Checks

Run from the repository root:

```bash
python -m compileall backend/app
cd frontend
npm run lint
npm run build
```

The pull request checklist is in
[`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md).

## AI Assistant Guidance

Any AI coding assistant working in this repository should read
[`AGENTS.md`](AGENTS.md) and `.ai/` first. The shared rules and workflows keep
changes aligned with the project's agreed scope, architecture, and security
standards.