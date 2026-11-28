# Notabank — Source of Truth

Last updated: 2026-11-28. This file is the project's memory. If a claim here
conflicts with a newer dated note in `docs/`, the newer note wins and this file
gets updated to match.

## 1. Name

- **Notabank by JustaDestination.** Chosen by Loke, 2026-11-28.
- Owner: JustaDestination LLC (JaD LLC).
- "Not a bank" is the point: JaD is not a bank and does not pretend to be one.
  Column Bank is the bank.
- **Naming rule (Loke, 2026-11-28):** always refer to the bank as "Column Bank"
  in project writing, to avoid any unfortunate misunderstandings. Its legal
  name is Column National Association (Column N.A.) — use that only where a
  legal name is required, and say so. Older research quotes keep the name as
  the source wrote it.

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
- **Ultra (scaffolding placeholder, 2026-11-28):** ultra-personalized, ~a week
  of hand-building per unit, ~$15,000. Loke corrected 2026-11-28: he made
  these numbers up to fill the scaffold — the price and the week are NOT real
  and NOT decisions. Do not quote $15k or a week as fact. Same for the
  customer: see §2, First customer.

### Hearth — the product side (corrects the earlier Grok check-in)

Hearth is the real product and business scaffold, built by Grok (zee)
in the ububoz distrobox on pushya: `/home/loke/projects/hearth` (git
repo, local only, no remote). Dexa's earlier "no business-plan file on
pushya" was wrong — Dexa searched for the wrong names and missed it.
Hearth is the product/business side; Notabank (this repo) is the
financing side. Hearth's `docs/BUSINESS.md` §4 is the authority for
the loan shape, and it changes the financing design:

- The offer: Hearth Desk (AMD Strix Halo computer in the house),
  Hearth Room (Jetson Orin Nano Super, voice/presence), personal
  server VM, private wire, Shelf, Voice card, Workshop, Care.
- Financed: hardware line ONLY. 15% down, 36-month closed-end
  installment, no fee and no rate markup in v1. Care is never financed.
- Servicing: Column Bank, or whoever the program agreement names.
- Real planning numbers live in Hearth (`*vague*` tagged): setup $900
  / $400 founding (first five), care $90 / $60 founding 12 mo,
  hardware 64GB ~$2,200–$2,800, 128GB ~$3,500–$4,200.
- California only in year one. No warehousing consumer paper in year
  one. No "financing available" in public until gates C1–C4 genuinely
  open with dated evidence.
- **Gates warning:** Hearth `docs/GATES.md` marks EVERY gate "Closed"
  with no date recorded — including C1 (signed loan program) and C2
  (counsel review). Those read as scaffold defaults, not evidence. C1
  is definitely NOT open: there is no signed program. Do not treat any
  Hearth gate as open until dated evidence exists.
- Open mismatch: Hearth's offer shape (Desk + Room + server + care)
  vs Notabank's tier framing (high/mid/low/BYOB/open source) are two
  framings of the same product, not yet reconciled. Loke/Grok to settle;
  do not silently merge them.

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
The first *financed* customer is UNDECIDED. Loke corrected 2026-11-28: when
asked for a first customer he made one up (Sheila) to fill the scaffold, and
the $15k / one-week numbers are made up too. Sheila is NOT the first customer
and $15k is NOT the price — both are placeholders until real numbers and a
real customer exist. Whoever it is goes through the same underwriting as
anyone else once a programme exists — no approval promised, no rate quoted.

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
- 2026-11-28: Grok check-in, CORRECTED (Dexa, via pushya): Grok (zee)
  runs in the ububoz distrobox on pushya (Up 8 days, ubuntu:rolling;
  confirmed the box exists and is up). The business plan DOES exist as
  files — Hearth, `/home/loke/projects/hearth` (see §2). Dexa's first
  check-in was wrong on both counts (mistook the Grok Bot desktop app
  for the Grok instance, and searched the wrong names so missed Hearth).
  Ardra (Grok's seat host) still refused Dexa's key; that part stands.
  Notabank docs aligned to Hearth BUSINESS §4 the same day
  (borrower-flow + programme-economics alignment sections, handoff
  note corrected).
- 2026-11-28: Financing-side build commissioned (Loke): borrower flow,
  diligence-pack inventory, compliance-programme outline, programme economics,
  sandbox client skeleton (dry-run only, no keys, no live calls, no accounts),
  §11 gap closure. No contact with Column Bank, no form submitted, no accounts
  created — all still need Loke's explicit say-so.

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
