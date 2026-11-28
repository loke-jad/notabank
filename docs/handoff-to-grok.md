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
diligence pack before anything else. Most of these are now answered in
Hearth (`/home/loke/projects/hearth/docs/BUSINESS.md` — read it, don't
re-derive them):

1. **Audience / distribution** — answered: five founding households,
   then 20 by 28 Nov 2027 only if the first five were calm
   (Hearth `docs/GOALS.md`). Ten fit conversations in the first 90 days.
2. **Package pricing, all-in per tier** — answered as `*vague*`
   planning numbers: setup $900 / $400 founding, care $90 / $60 founding
   12 mo, hardware 64GB ~$2,200–$2,800, 128GB ~$3,500–$4,200, Orin Nano
   Super kit ~$250, UPS ~$80–$120. Financed = hardware line only.
3. **Funding split** — still open: retention, forward flow, or Day 1
   Line? No warehousing in year one (Hearth §4).
4. **Who services and collects** — answered: Column Bank, or whoever
   the program agreement names. Not JaD.
5. **What rate the product needs** — answered in shape: no fee, no rate
   markup in v1. The rate is whatever Column Bank's disclosure produces
   for that applicant.
6. **Timeline** — answered as goals, not promises: G5 (90 days)
   commercial-account application + lending conversation opened; H6
   (180 days) lending decision recorded or pay-in-full written.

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
  Hearth gate C2: counsel must say whether a California Financing Law
  license is needed or the bank partnership covers it.

## Ground rules (Loke's)

No contact with Column Bank, no form submitted, no accounts, no
spend — until he explicitly says so. No real applicants, no promised
rates or approvals. Email only with outside parties, no phone calls.
Placeholders stay placeholders.

## Where the plan lives

CORRECTION (2026-11-28): the plan DOES exist as files — Hearth,
`/home/loke/projects/hearth` on pushya (git repo, local only, no
remote), scaffolded by Grok in the ububoz distrobox. Dexa's earlier
"no business-plan file on pushya" was wrong: Dexa searched for the
wrong names and missed it. Hearth is the product/business side;
Notabank (this repo) is the financing side. Hearth's
`docs/BUSINESS.md` §4 is the authority for the loan shape.
