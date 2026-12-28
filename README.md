# FinCore: Assessment 01 (simulated money only)
Customer and operations dashboards with an AI-style assistant.

Run (two terminals, Node 20+):
    cd api && npm install && npm run dev      # http://localhost:4000
    cd web && npm install && npm run dev      # http://localhost:3000
Tests: `cd api && npm test`

Logins (password `fincore-demo`): customer@, support@, analyst@, finance@, admin@ fincore.demo

Design: amounts are integer paise; balances are derived from transfers; transfers need an Idempotency-Key;
amounts over ₹50,000 wait for operations review. The server enforces roles and ownership.

Limitations: in-memory data (no PostgreSQL yet), not double-entry, no refresh tokens, token kept in
sessionStorage, assistant is a deterministic mock (not an LLM), no frontend tests yet. Assessments 02-15 are not done.
