# API Contract

> Agree on the API shape before implementing a feature that uses it. Keep this
> table in sync with the backend and frontend.

| Method | Endpoint | Description | Request | Response |
| ------ | -------- | ----------- | ------- | -------- |
| GET | `/api/health` | Health check | — | `{"status":"ok","app":"Fullstack App","env":"development"}` |

For each project endpoint, document the request and response shape, relevant
status codes, and any validation rules. Remove the health endpoint only if the
project architecture intentionally changes; the starter backend provides it by
default.
