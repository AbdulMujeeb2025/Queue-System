# Backend

This Express/Mongoose API supports a queue management system.

## Queue logic

- **Per-purpose numbering:** Each purpose (`FIR`, `ID`, etc.) has its own token sequence. Counters are stored in MongoDB documents named `tokenCounter_<purpose>`.
- **Endpoints**
  - `POST /api/generate-token` – create a new token with its purpose; number auto-increments per purpose.
  - `POST /api/counter/next/:purpose` – atomically select the next waiting token (urgent first) and mark it `Serving`.
  - `PUT  /api/counter/complete/:id` – mark a token `Completed`.
  - `GET  /api/counter/current/:purpose` – fetch the currently serving token for a purpose.

Indexes on `Token` model (purpose, status, isUrgent, createdAt) support efficient queue queries.
