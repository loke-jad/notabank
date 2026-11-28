# Notabank by JustaDestination

Financing regular people's access to personal AI infrastructure.

Notabank is a JustaDestination LLC project. The idea: help regular people pay for
personal AI — a personal assistant, a device, a subscription, the setup around it —
in fixed monthly payments they can actually afford, instead of only people who
can pay up front.

The bank behind it would be Column N.A. — Column is the bank itself, API-only.
There is no Column website where a person applies for a loan. JaD builds the
product, Column originates the loan through its API.

## Status

Early, exploratory. 2026-11-28.

- No Column partnership. No application submitted. No volume or launch date claimed.
- No Prosper-style fallback decided. Prosper was the earlier low-barrier route for
  debt consolidation; Notabank is a different product (AI access financing).
- Nothing here is an offer of credit. A non-lender cannot offer loans to anyone.
  Any lending happens only through an approved bank programme or a licensed route,
  with legal advice first.

## What lives here

- `SOURCE_OF_TRUTH.md` — the project source of truth: what Notabank is, what it
  is not, decisions, and open questions.
- `TODO.md` — the working todo list.
- `GOALS.md` — goals for the project.
- `research/column-research.md` — exhaustive Column website + API research
  (every requirement, expectation, and API call found, with sources and dates).
- `docs/` — design notes, flows, and decisions as they land.
- `src/` — code, when there is code worth keeping. Nothing here yet.

## How a loan would work (once a programme exists)

1. JaD collects the application, does ID/KYC checks, pulls credit, decides yes/no
   using credit rules pre-agreed with Column.
2. Code creates the loan: `POST /loans` (amount in cents — $5,000 = 500000).
3. Code sends the money: `POST /loans/disbursements`.
4. JaD services it: payments, lates, defaults, or sale of the loan.

Before any of that: Column programme approval, diligence pack, compliance
programme, funding/reserve accounts, and legal advice. See `research/column-research.md`.

## License

MIT. See `LICENSE`.
