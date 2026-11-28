# Notabank — Source of Truth

Last updated: 2026-11-28. This file is the project's memory. If a claim here
conflicts with a newer dated note in `docs/`, the newer note wins and this file
gets updated to match.

## 1. Name

- **Notabank by JustaDestination.** Chosen by Loke, 2026-11-28.
- Owner: JustaDestination LLC (JaD LLC).
- "Not a bank" is the point: JaD is not a bank and does not pretend to be one.
  Column N.A. is the bank.

## 2. Goal

Finance regular people's access to personal AI infrastructure: a personal AI
assistant/personality product, the device it runs on, subscriptions, and setup —
paid in fixed monthly payments instead of up front.

This extends JaD's earlier motive, not replaces it: "help people get their lives
back on track" — mainly consolidating expensive debts into one fixed monthly
payment, and covering essential one-off costs. Notabank applies the same
fixed-monthly-payment idea to AI access.

### The product (decided 2026-11-28, per Loke)

Hand-curated personal AI infrastructure, built and tailored for each person so
they have their own sovereign digital AI. Packages:

- **High:** AMD Strix Halo 128GB (Ryzen AI Max+ 395, 128GB unified memory).
  Corrected 2026-11-28: AMD, not Asus. Loke already owns this unit — no new
  purchase needed for his own build; his dogfood unit is the box he has.
  (AMD's own Ryzen AI Halo Developer Platform is ~$3,999; also Framework
  Desktop, GMKtec, Acemagic make 128GB Strix Halo boxes.)
- **Mid:** Jetson Orin class, ~32GB range (e.g. AGX Orin 32GB).
- **Low:** Raspberry Pi 5 16GB.
- **BYOB:** bring your own box — JaD sets up the AI on hardware the person
  already owns.
- **Open source:** an open-source option alongside the curated packages.
- **Ultra (added 2026-11-28, per Loke):** ultra-personalized, ~a week of
  hand-building per unit, ~$15,000. First customer for this tier is probably
  Sheila (see §2, First customer). Most of the $15k is the week of hand work,
  not the hardware — the price breakdown (hardware vs labor/setup/support) must
  be explicit before she commits. A week per unit is the bottleneck: this tier
  does not scale past Loke's own hours.

Financing: through Column, so the rates are reasonable. Rates are NOT automatic
— no published Column pricing; programme pricing/fees are negotiated per
programme, from funding cost + credit risk + servicing + Column's cut.
"Reasonable" is a design/negotiation goal, not a property of using Column.

### First customer (decided 2026-11-28, per Loke)

Loke is customer #1 — as a buyer and dogfood user of his own build. NOT as a
financed borrower through his own programme: partner = programme operator and
borrower = programme customer, and being both is a related-party/self-dealing
problem (Column diligence reviews >20% owners; the Prosper equivalent is tracked
by Partner Source Code and was already checked 2026-11-12). He already owns
the high-end unit, so his own build needs no financing at all — the issue
doesn't even arise for him.
The first *financed* customer is probably Sheila, on the ultra-personalized
tier (~$15k, ~a week hand-built). She still goes through the same underwriting
as anyone else once a programme exists — no approval promised, no rate quoted.
Flag: her laptop hunt in Nov 2026 was sub-$700 budget-unknown territory, so
$15k is a big leap — confirm with her that she wants this and can carry the
monthly before building anything for her.

## 3. What Notabank is not

- Not a bank. No deposits, no bank charter, no direct lending by JaD.
- Not a loan offer. Nothing in this repo offers credit to anyone.
- Not live. No programme, no customers, no volume, no launch date.
- Not a Prosper referral. Prosper Borrower Services (referral, Prosper/WebBank
  decide and fund) was the earlier low-barrier route for consolidation. Notabank
  is a Column bank-partnership product. Different architecture, different work.

## 4. Architecture (Column)

- Column N.A. is a direct-API national bank: API provider and depository are the
  same company, no middleware. It powers Mercury/Slash accounts and originates
  Best Egg loans alongside Cross River.
- Column is API-only for lending: no consumer application page, no public
  offers/prequalification endpoint found (checked 2026-11-13). JaD builds the
  application flow; Column originates the loan via API.
- Core calls (see `research/column-research.md` for the full list):
  - `POST /loans` — create the loan (entity_id, currency, is_revolving,
    max_principal_balance in cents; optional loan_program_id, retained_by_column,
    auto_sell, seasoning_days)
  - `POST /loans/disbursements` — send the money
  - `POST /loans/{id}/payments` — collect payments
  - `POST /loans/{loan_id}/sales` — sell the loan
- Underwriting criteria are jointly pre-agreed per programme, not returned
  per-applicant in real time. The borrower may never touch Column.
- Column may hold the loan or sell it to third parties, including the partner.
  Partner typically services under Column oversight; Column disburses from a
  Column-owned reserve account.
- Intake: no published lending-partner email. Contact form at
  https://column.com/contact/ (asks company stage, customer type, what you're
  building, whether you'll operate your own compliance programme). Sandbox
  registration at https://dashboard.column.com/register (test_ keys).

## 5. What Column expects before a programme goes live

From the Loan Origination / Going Live docs (full detail in research file):

- Diligence pack: org docs, major owners (>20% equity) and controllers,
  historical + forecast financials, governance, internal controls, loan-lifecycle
  vendor list, audits (compliance, SSAE/SOC, BSA/AML, financial), marketing
  approval process, origination process / disclosures / UI-UX review, underwriting
  model review, servicing and collections plan, policies, IT/infosec.
- Root entity KYC/KYB, program reserve + overdraft reserve accounts, fund the
  program reserve before originating ACH debits.
- A business with customers/audience — JaD does not have one yet for this product.
  Expect distribution to be pushed first.
- A compliance-programme answer. Programme approval + compliance does not remove
  licensing questions — get state-specific legal advice before taking applications,
  negotiating terms, or accepting per-funded-loan pay.
- Prior readiness check (2026-11-13): inquiry-ready, not application-ready. The
  diligence pack and compliance-programme answer do not exist yet.

## 6. Decisions log

- 2026-11-12: Partner drafts written for Prosper (email, bizdev@prosper.com) and
  Column (contact form). NOT sent. Loke narrowed to Prosper only, then added
  "do whatever it is that needs to be done for Column". Email only, no calls.
  Do not resend until he explicitly asks again.
  (Source: `~/workspace/prosper-column-partner-inquiry-drafts.md`)
- 2026-11-28: Notabank named. Scope set to financing personal AI access.
  Column research + scaffold commissioned. Public repo, permissive license.
- 2026-11-28: Exhaustive Column research done (`research/column-research.md`,
  737 lines, 125 sources, all checked 2026-11-28). Key additions: 12-item
  lending diligence checklist, Going Live reserve rule (fund Program Reserve
  before ACH debits; balance must exceed rolling 60-day ACH debit volume),
  warehouse sweet spot $5m–couple hundred million (out of reach at start;
  realistic first routes are Column retention, forward flow, or Day 1 Line —
  all negotiated, none with published pricing/minimums/timeline). Gaps in its
  §9: some pages snippet-only after an upstream 429; some endpoint paths and
  error/rate-limit docs unverified — verify against the OpenAPI spec before coding.

## 7. Open questions

- Package pricing: what does each tier cost, all-in (hardware + setup + support)?
  What price range and term for the financing? ($5k used as an example loan size,
  not a decision.)
- Secured vs unsecured: loans default to unsecured in Column's API. Securing
  against the hardware could lower rates in theory, but needs collateral
  repossession/sale processes for a box in someone's home. Undecided.
- Disbursement flow: the loan disburses to the borrower's Column bank account,
  funds then leave via ACH/wire — so the borrower pays JaD, not Column paying
  JaD directly. Checkout design must follow that.
- Who is the first financed customer (not Loke — see §2), and where do they come from?
- Funding split: does Column retain, does JaD buy, does a third party buy?
  Reserve size, credit-risk split, programme economics — all undecided.
- What compliance programme does JaD operate, vs what Column covers?
- Timeline: none set. Programme approval timeline unknown until Column answers.
- JaD business standing: no D-U-N-S / business credit file known, no revenue
  history known (assessed 2026-11-27 for a business loan). Affects diligence.

## 8. Hard limits (Loke's standing rules)

- No spend without explicit approval for the specific purchase.
- Nothing destructive that can't be rolled back; backup before changing something.
- No sending, publishing, or committing in his name without explicit say-so on the
  specific thing. (This repo is public by his instruction, 2026-11-28.)
- No private material in the public repo: no credentials, keys, identity details,
  no customer data, no financial account numbers.
- Email only with outside parties, no phone calls.
