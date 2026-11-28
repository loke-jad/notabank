# Programme economics — Notabank

The economics sketch for a Column Bank lending programme (legal name
Column National Association, Column N.A.; "Column Bank" throughout
below). Sources: research §5 (capital products), §6.3 (going live /
reserve), §10.3–§10.5 (loan mechanics, secured flag), §12 (addendum
2), and the Regional Management / Oportun precedents.

**No invented numbers in this file.** Every figure that is not the
$5,000 worked example from the research is marked TBN — to be
negotiated with Column Bank. Rates, fees, reserve amounts, minimums
and timelines are all unpublished and negotiated per programme. If a
number is not here, it is because Column Bank has not published it and
JaD has not negotiated it.

## The worked example (only amounts in this file)

A $5,000 loan (research §4.5, §10.3):

- `POST /loans`: `max_principal_balance: 500000` (cents),
  `currency: "USD"`, `is_revolving: false`, `maturity_date` required.
- `POST /loans/disbursements`: `amount: 500000`, `currency: "USD"`,
  `loan_id`, `bank_account_id`.
- `max_principal_balance` is a credit limit — disbursements fail if
  principal would exceed it.

That is the full extent of the numbers in this document. There is no
monthly payment figure here, because a monthly payment needs a rate
and a term, and both are TBN. Do not derive a payment from this file.

## Funding routes — who funds the loans

Column Bank originates every loan. "Who funds it" means who puts up
the money behind the origination and who carries it afterwards.
Four routes, from research §5:

### 1. Column Bank retention

- Column Bank originates and **retains** the loan on its own balance
  sheet.
- Credit risk: Column Bank carries it. JaD carries no loan principal.
- When it fits: programmes that would otherwise need partner
  balance-sheet capital. This is the route Column Bank describes for
  first products.
- Terms: negotiated. No published rate, minimum, or timeline.
- Status for Notabank: candidate first route. Nothing agreed.

### 2. Forward flow

- Column Bank originates, then agrees to sell the loans to a
  third-party capital provider at set terms shortly after origination.
- Credit risk: passes to the forward-flow buyer, on the agreed terms.
  JaD carries no loan principal (unless JaD itself is the buyer —
  see route 4).
- Benefit: certainty of takeout, capital efficiency, less
  balance-sheet risk (research §5).
- Terms: negotiated — purchase price / discount, eligibility, volume.
  Nothing published.
- Status for Notabank: candidate first route. No buyer identified,
  nothing agreed.

### 3. Day 1 Line (debt financing)

- A committed funding line from Column Bank "for companies just
  starting / with no track record". Column Bank's own words: "We can
  support your very first loan. Get a commitment fast to launch your
  lending program." Lower upfront fees, clear terms, draw only what is
  needed, minimal financial covenants (research §5, §10.6).
- Credit risk: shared under the line's terms — Column Bank lends
  against the loan balance, typically at a discount; partners keep
  ownership and share income + credit risk (warehouse description,
  research §5). The exact split for a Day 1 Line is negotiated.
- Terms: negotiated. No published rate, minimum, or timeline.
- Status for Notabank: candidate first route. Nothing agreed.

### 4. JaD buys the loans (platform purchase) / own balance sheet

- Column Bank originates, then offers loans for sale to the platform
  after a seasoning period; the platform may purchase them
  (`POST /loans/{loan_id}/sales`, or `auto_sell: true`). Retained
  loans (`retained_by_column: true`) are not eligible for platform
  purchase (research §10.3).
- Credit risk: JaD carries it, on the loans it buys. This needs JaD
  balance-sheet capital — which JaD does not have at programme scale.
- Precedent: Regional Management must purchase loans Column Bank
  offers for sale, except in limited cases (research §5). Oportun may
  purchase loans except those Column Bank retains.
- Status for Notabank: not a first route. JaD has no balance-sheet
  capital for this. Revisit only if a capital partner is behind JaD.

### Out of reach at the start: warehouse lines

- Warehouse: revolving credit letting the partner fund loans before
  sale or securitisation. Column Bank's stated sweet spot is **$5
  million up to a couple hundred million** (research §5). Committed,
  typically non-recourse, competitive rates, custom terms — for
  established track record + meaningful outstanding balance.
- Status for Notabank: out of reach at start. A first product for
  regular people does not have $5m of outstanding loans. Do not plan
  around warehouse funding.

## Who takes credit risk — summary

| Route | Who carries credit risk | JaD capital needed |
|---|---|---|
| Column Bank retention | Column Bank | None for principal |
| Forward flow | Forward-flow buyer | None for principal |
| Day 1 Line | Shared, per negotiated terms | Draws under the line; terms TBN |
| JaD platform purchase | JaD | Balance-sheet capital — not held |
| Warehouse | Shared (partner keeps ownership) | $5m+ scale — out of reach |

In every route, JaD's economic exposure is not zero: JaD can owe
fees, can share losses under a line, can be on the hook for servicing
failures, and must fund the Programme Reserve (below). "Column Bank
funds the loans" does not mean "JaD takes no risk."

## Reserve mechanics

From the Going Live guide (research §6.3, §12):

- **Program Reserve + Overdraft Reserve accounts** are created
  automatically and belong to the root entity.
- **Funding the Program Reserve is required before originating ACH
  debits.** Funds moved there are locked and cannot be moved during
  evaluation; returned on request only if no outstanding ACH debits
  need collateralising. Purpose: cover returned ACH debits originated
  by JaD as ODFI (often a fraud indicator).
- **Reserve balance must exceed rolling 60-day ACH debit volume.**
  The volume limit correlates directly to the reserve balance.
  Exceeding it makes outgoing ACH debits fail until funds are added
  or volume drops.
- No published minimum reserve amount, fee, or timeline.

What this means in practice:

- The reserve is a live operational constraint, not a one-time
  payment. As monthly ACH debit volume grows, the reserve has to grow
  with it — the reserve is roughly a function of 60 days of debit
  volume, and the exact multiple is negotiated.
- JaD must fund the reserve from its own money before the first
  loan's first ACH debit. The amount is TBN. Until Grok's plan gives
  a volume forecast, the reserve cannot even be estimated.
- A reduced reserve is possible with financial due diligence (company
  overview, compliance team overview, most recent financial
  statements, all on/off balance sheet liabilities — research §6.4).
  That is a negotiation, not a default.

## What determines the rate

There is no published rate. The borrower rate for a programme is
negotiated and comes from, at minimum:

1. **Funding cost** — what the money behind the loan costs under the
   chosen route (retention, forward flow, or Day 1 Line terms).
2. **Credit risk** — expected losses on the borrower population, under
   the pre-agreed underwriting criteria. Higher-risk borrowers mean a
   higher rate or a narrower approval box.
3. **Servicing cost** — what it costs to service and collect, in-house
   or via a third party.
4. **Column Bank's cut** — platform / usage fees (Regional Management
   pays "monthly platform and usage fees" — amounts not disclosed,
   research §8) plus Column Bank's margin on the funding.
5. **JaD's margin** — what JaD keeps for building, selling and
   servicing the product.

"Reasonable rates" is a design goal for the negotiation, not a
property of using Column Bank. The rate JaD can offer is whatever
comes out of those five inputs — and if the inputs do not allow a
rate regular people can afford, the programme does not work, however
good the API is. That is a business-plan question (Grok's side), not
a technical one.

## Unsecured (default) vs secured-against-hardware

- Loans default to `unsecured` in Column Bank's API (research §10.3).
  Unsecured means no collateral: simpler, no repossession process,
  higher credit risk, and therefore — all else equal — a higher rate.
- The spec's secured model is collateralised by a **bank account**
  (`collateral_bank_account_id`), i.e. cash in an account, and
  `apply_collateral` applies *locked collateral* to principal
  (research §10.5, §12). Nothing in the spec describes a physical
  device as collateral.
- Securing against the hardware itself would need Column Bank to agree
  that a device maps to their secured-loan model at all, plus a
  collateral repossession/sale process for a box in someone's home
  (research §4.2). That process is undecided in the plan.
- Decision status: **undecided** (SOURCE_OF_TRUTH §7). The economics
  of the two are different — secured should be cheaper for the
  borrower if the collateral is real and recoverable, unsecured is
  simpler to operate — but the secured version may not exist for this
  product at all. Ask Column Bank before modelling either rate.

## Fees — what is known and what is not

- Programme / platform / usage fees: not published. Regional
  Management's PMA includes monthly platform and usage fees paid to
  Column Bank; amounts are not disclosed (research §8).
- Servicing fees: the loan object carries `servicing_fee_payable` to
  the platform (research §7.1) — the mechanism exists; the amount is
  programme-specific (TBN).
- No fee is quoted to any borrower anywhere in this project until the
  PMA sets it.

## What Grok's business plan has to answer for the economics

(Detail in `docs/handoff-to-grok.md`; summarised here because the
economics cannot close without them.)

- Package pricing, all-in per tier — the loan amounts.
- Volume forecast — how many loans, how fast. This drives the reserve.
- Funding route preference — retention, forward flow, or Day 1 Line —
  and what JaD can offer Column Bank in return.
- Who services and collects, and at what cost.
- What rate the product needs to be viable for regular people, and
  whether the five rate inputs above can produce it.

Until those exist, this file is a map of the negotiation, not a model.

## Alignment with Hearth — the product/business side (added 2026-11-28)

Hearth is the product and business scaffold, built by Grok (zee) in the
ububoz distrobox on pushya: `/home/loke/projects/hearth` (local only, no
remote). Its planning numbers govern the economics below — all of them
`*vague*` planning numbers in Hearth `docs/BUSINESS.md` §2 and §7, not
offers:

- Setup $900 ordinary / $400 founding (first five households, in
  exchange for a publishable note). Care $90/mo ordinary / $60/mo
  founding for 12 months. Hardware pass-through at the week's vendor
  quote, no markup in year one: 64GB Desk ~$2,200–$2,800 complete,
  128GB ~$3,500–$4,200, Jetson Orin Nano Super kit ~$250 before audio
  parts, UPS ~$80–$120.
- **Financed: hardware line only.** 15% down, 36-month closed-end
  installment, no fee and no rate markup in v1. Care is never financed.
- **No warehousing consumer paper in year one** (Hearth §4). If Column
  Bank prefers to sell loans onward under loan purchase, that is their
  balance sheet.
- **Servicing: Column Bank**, or whoever the program agreement names.
- **Goals that bind this file:** G5 (90 days) — Column Bank
  commercial-account application submitted and the lending conversation
  opened in the same application; H6 (180 days) — lending decision
  recorded, either the program is signed or Foundry writes "pay-in-full
  through the rest of the year." If H6 lands on pay-in-full, marketing
  removes every draft sentence about loans — and that is a success. The
  product does not depend on the loan.
- **Gates warning:** Hearth `docs/GATES.md` marks every gate "Closed"
  with no date recorded — including C1 (signed loan program) and C2
  (counsel review). Those read as scaffold defaults, not evidence. C1
  is definitely NOT open: there is no signed program. Until C1 and C2
  genuinely open with dated evidence, the only price sentence in public
  is pay-in-full.
