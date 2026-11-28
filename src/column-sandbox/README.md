# Column Bank sandbox client — Notabank

TypeScript (Bun) skeleton for talking to Column Bank's API
(legal name Column National Association, Column N.A.).
Base URL `https://api.column.com`, HTTP Basic Auth (key as password,
blank username). Paths and required fields verified against Column
Bank's OpenAPI spec v1.4 — see `research/column-research.md` §10 and
§12.

## Files

- `client.ts` — `ColumnClient`: request builders for
  `POST /entities/person`, `POST /loans`, `POST /loans/disbursements`,
  `POST /loans/payments`, `POST /loans/{loan_id}/sales`, plus
  `GET /loans/{loan_id}`. Validates the rules the spec states
  (maturity date when not revolving, interest config exclusivity,
  disbursement account, payment amount, sale amount/percentage).
  Sends an `Idempotency-Key` on every POST.
- `loan-5000.example.ts` — the $5,000 example flow (research §4.5):
  create entity → create loan (500000 cents) → disburse → example
  payment. Fake borrower data on purpose.

## How it works

Dry-run is the default. In dry-run the client builds each request,
prints it (Authorization header redacted), and sends nothing.

```sh
# needs no key to print dry-run requests? No — the client requires
# COLUMN_API_KEY even in dry-run, so a key is never accidentally
# absent when switching modes. Use a dummy value for dry-run:
COLUMN_API_KEY=test_dummy bun run loan-5000.example.ts
```

Live sandbox mode (real HTTP calls, `test_` keys only) refuses to run
unless **both** hold:

1. `COLUMN_ALLOW_LIVE=1` is set explicitly, and
2. the key starts with `test_`.

A `live_` key is refused always — this skeleton never touches
production. There is no way to enable live calls from here.

```sh
# only when Loke says so, and only with a sandbox key:
COLUMN_API_KEY=test_... COLUMN_ALLOW_LIVE=1 bun run loan-5000.example.ts
```

## How to get test_ keys

Sandbox registration is at https://dashboard.column.com/register.
**Do not register.** No account, no keys, no contact with Column Bank
until Loke explicitly says so. This skeleton is built to be ready for
that day, not to do it now.

## What it does not do

- No real money, no real applicants, no real borrower data.
- No rate, no approval, no offer — Column Bank has no
  offers/prequalification endpoint; credit decisions use criteria
  pre-agreed with Column Bank.
- No webhook handling, no reporting, no retries. Rate limits are
  undocumented in Column Bank's own spec (§12.2) — do not assume a
  429 or a backoff policy; observe sandbox behaviour first.
- No keys committed. `.env` is gitignored at the repo root. The key
  comes from the environment only, and dry-run output never prints it.
