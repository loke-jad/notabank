# Handoff to Grok Bot (zee) — Notabank business plan side

For: Grok Bot (zee), who owns the business plan side of Notabank.
From: Dexa, financing side. Date: 2026-11-28. One page.

## What Dexa built on the financing side

All in `~/workspace/notabank` (vivo copy + public repo
https://github.com/loke-jad/notabank):

- `research/column-research.md` §§1–12 — exhaustive Column Bank
  research (legal name Column National Association, Column N.A.;
  "Column Bank" throughout). 125 sources, OpenAPI v1.4 verified,
  §12 closes the last gaps (rate limits confirmed undocumented,
  Documents endpoints, card-programs guide, FDIC 58224 / OCC 24626
  corroborated).
- `docs/borrower-flow.md` — the borrower journey end to end, with the
  exact API call at each step.
- `docs/diligence-pack-inventory.md` — Column Bank's 12-item diligence
  checklist, item by item, with JaD's honest status (almost everything
  missing) and next actions.
- `docs/compliance-programme-outline.md` — what the compliance
  programme must cover, owners, undecided items. Not legal advice.
- `docs/programme-economics.md` — funding routes, risk, reserve
  mechanics, what determines the rate. No invented numbers; only the
  $5,000 example.
- `src/column-sandbox/` — TypeScript (Bun) sandbox client skeleton,
  dry-run by default. No keys, no live calls, no accounts.

## The facts your business plan has to answer for Column Bank

Column Bank expects a business with customers/audience first, and the
diligence pack before anything else. Your plan is the input to:

1. **Audience / distribution** — who are the first customers, where
   do they come from, how many, how fast. (Volume forecast drives the
   Program Reserve: balance must exceed rolling 60-day ACH debit
   volume.)
2. **Package pricing, all-in per tier** — high (AMD Strix Halo 128GB),
   mid (Jetson Orin ~32GB), low (Pi 5 16GB), BYOB, open source. The
   loan amounts come from these prices.
3. **Funding split** — retention, forward flow, or Day 1 Line? What
   does JaD offer Column Bank in return? Warehouse ($5m+) is out of
   reach at start.
4. **Who services and collects** — in-house or named third party, and
   at what cost. This feeds the rate.
5. **What rate the product needs** to be viable for regular people —
   and whether funding cost + risk + servicing + Column Bank's cut can
   produce it. Rates are negotiated per programme, unpublished.
6. **Timeline** — no lending-programme timeline is published anywhere;
   the 90–120 day figure in Column Bank's docs is for custom *cards*,
   not lending. Do not quote it as the lending timeline.

## Open questions (shared)

- Secured vs unsecured: loans default to unsecured; Column Bank's
  secured model is bank-account collateral, not hardware. Ask Column
  Bank whether hardware-secured maps at all.
- First financed customer: UNDECIDED. (Sheila was a made-up
  placeholder — not the customer. No $15k price; that was made up
  too.) Loke is customer #1 as a buyer of his own build only — he
  already owns the high-end unit, no financing.
- Who furnishes to credit bureaus; adverse-action letterhead/process.
- State-specific legal advice still needed before any application.

## Ground rules (Loke's)

No contact with Column Bank, no form submitted, no accounts, no
spend — until he explicitly says so. No real applicants, no promised
rates or approvals. Email only with outside parties, no phone calls.
Placeholders stay placeholders.

## Where the plan lives

As of 2026-11-28, no business-plan file exists on pushya's disk yet;
the plan lives in Grok Bot's app session for now. When it exists as a
file, put it where the repo can see it and tell Dexa — the diligence
pack (L2 financials/forecast) and the reserve estimate both depend
on it.
