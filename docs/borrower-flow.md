# Borrower flow — Notabank via Column Bank

The borrower journey end to end, grounded in Column Bank's own docs
(legal name Column National Association, Column N.A.; "Column Bank"
throughout below). Source of truth for every step is
`research/column-research.md` — §4 (Loan Origination guide), §6 (working
with the API / going live), §7 (API inventory), §10 (OpenAPI v1.4
verification), §12 (addendum 2). No code here; the API call at each step
is the exact call the sandbox client in `src/column-sandbox/` builds.

Status: design only. There is no programme, no live Column Bank account,
no real applicants. Nothing here takes an application or promises a
decision or a rate. Rates and terms are negotiated per programme with
Column Bank and are unpublished.

## The shape in one paragraph

The borrower applies to JaD, not to Column Bank — Column Bank has no
consumer application page and no offers endpoint. JaD collects the
application, verifies identity, and decides yes/no using credit criteria
pre-agreed with Column Bank. Column Bank originates the loan through its
API. The money lands in the borrower's own Column Bank account, and the
borrower pays JaD from there. JaD services the loan: monthly payments,
lates, defaults, payoff — under Column Bank oversight.

## Step 0 — Package choice (before any lending)

The borrower picks a package: high (AMD Strix Halo 128GB), mid (Jetson
Orin ~32GB), low (Raspberry Pi 5 16GB), BYOB, or open source. Package
pricing is Grok's business-plan side — it is not set here, and no price
is quoted to any borrower in this document. The financed amount is the
package price, all-in; the loan amount is decided here, not later.

Data: package + all-in price, from JaD's product catalogue (business
plan). No Column Bank involvement at this step.

## Step 1 — Application (JaD collects)

Column Bank's Loan Origination guide, activity 1: "you collect
information from customers that helps Column Bank decide whether to approve
a borrower." JaD hosts the application flow (research §4.1, §4.3 L8).

JaD collects, at minimum, what the person-entity and the credit
decision need:

- Identity: first name, last name, date of birth (`YYYY-MM-DD`),
  address (city + country code + line 1 required; postal code/state
  optional in the API, but the application should collect them).
- At least one government ID: SSN, passport, driver's licence, or
  national ID (research §7.3 — which IDs are mandatory vs optional is
  configured per programme by Column Bank; the application collects
  more than the minimum so the programme config, not the form, is the
  constraint).
- Contact: email, phone (E.164).
- Affordability (for the pre-agreed criteria, not for a live offer):
  employment status, occupation, income (pre-tax annual), source of
  income — all optional fields on the person entity, required or not
  according to the programme config.
- Loan: amount requested, purpose (personal AI infrastructure),
  consent to a credit pull (see Disclosures below).

No Column Bank API call at this step. Data lives in JaD's application
system until the entity is created. The application, disclosures and
UI/UX are themselves a diligence item (L8): Column Bank reviews the
application, the disclosures and the UI/UX before go-live.

## Step 2 — Identity verification (KYC / CIP)

Column Bank's rule (KYC/KYB guide, research §6.4, §10.6): "You must
verify every entity in your platform before any bank accounts, loans,
or transfers are created for them." Column Bank periodically
due-diligences JaD's KYC/KYB processes against jointly agreed
compliance policies.

API calls:

- `POST /entities/person` — creates the borrower entity. Spec
  (OpenAPI v1.4, verified §12): required `first_name`, `last_name`,
  `date_of_birth`. Address and ID fields are programme-configured
  mandatory/optional on top of that — the application must supply
  whatever the programme requires, and the client must surface the
  missing-field response rather than guessing.
- `GET /entities/{entity_id}/compliance` — shows which required fields
  are missing / complete / pending.
- `POST /entities/{entity_id}/evidence` — submit third-party KYC
  verification evidence; or `POST /documents` (multipart/form-data,
  research §12.3) to upload an identity document, then link it as
  evidence. Document object fields: `id`, `type`, `description`,
  `tag`, `size`, `checksum`, `url`.
- `GET /entities/{entity_id}` — read back verification status.

Verification statuses (research §7.3): `UNVERIFIED`, `PENDING`,
`MANUAL_REVIEW`, `VERIFIED`, `DENIED`. The borrower cannot proceed to
Step 4 until the entity is `VERIFIED` — accounts, loans and transfers
all require a verified entity first. `MANUAL_REVIEW` is a normal path,
not an error: someone reviews, the entity moves to verified or denied.

Data: identity documents and verification evidence live with Column Bank
(Documents API) and with JaD's KYC vendor, if any. Which vendor
does KYC is a diligence item (L5) and a compliance item — Column Bank
reviews and approves JaD's processes and third-party providers.

## Step 3 — Credit decision (pre-agreed criteria, no live offer)

Column Bank's Loan Origination guide, activity 2: "work with Column Bank to
create a set of criteria to decide whether a borrower is approved."
There is **no** offers/prequalification endpoint in the Lending API
(verified from the full index, research §7.1, and from the OpenAPI
spec, §10.2). The decision is JaD applying the jointly built criteria
to the application + credit data — not a real-time API response from
Column Bank.

What happens:

1. JaD pulls credit from the bureau vendor (vendor named in L5;
   FCRA compliance is a legal-advice item, research §8).
2. JaD applies the pre-agreed underwriting model: variables, data
   sources, underwriting policies (L9). The model is reviewed by
   Column Bank — model development and monitoring are diligence items.
3. Decision: approve (with loan terms from the programme's interest
   config), decline, or refer for manual review.

Declines: adverse-action handling is an open question (research §8).
Whose letterhead the decline notice goes out on, and whose process it
is, is not described in Column Bank's docs — it must be settled with
Column Bank and counsel before any decline is ever sent. Do not build
a decline flow that assumes an answer here.

No Column Bank API call makes the decision. The loan is not created
until after approval (Step 5).

## Step 4 — Borrower Column Bank account

One bank account per consumer entity (research §4.4). The borrower
needs a Column Bank account before any disbursement (to receive it)
and before any payment (to make it).

API call:

- `POST /bank-accounts` — create the borrower's account. (Verified
  in the OpenAPI spec: `BankAccount_CreateBankAccount`, §12 research.)

Because this is a consumer account, Column Bank's Bank Accounts guide
adds duties (research §6.4): Truth in Savings, EFTA, Expedited Funds
Availability, Error Resolution policies; periodic statements;
a customer-service phone number; a dispute intake/resolution process.
The borrower must be given the Electronic Communications Agreement and
the Deposit Account Agreement before onboarding. These are JaD's to
provide and Column Bank's to review.

Data: account + account numbers live with Column Bank. The borrower
never logs in to Column Bank — they see their account through JaD's
surface (statements via the Reporting / Documents APIs,
research §6.4, §12.3).

## Step 5 — Loan creation

API call:

- `POST /loans` — required: `entity_id`, `max_principal_balance`,
  `currency: "USD"`, `is_revolving: false`. `maturity_date` is required
  for a non-revolving loan. `type` defaults to `unsecured`.
  `loan_program_id` optional (platform default if omitted).
  Interest: `interest_config_id` or inline `interest_config`, one or
  neither — neither means the programme's default interest config.
  (Research §10.3, verified against OpenAPI v1.4.)

Worked example (the only amounts in this document — research §4.5,
§10.3): a $5,000 loan is `max_principal_balance: 500000` (cents).
`max_principal_balance` acts as a credit limit: disbursements fail if
principal would exceed it. Send an `Idempotency-Key` on the call
(research §10.4, §12.2).

What the borrower is told at this point: loan amount, term
(`maturity_date`), and the rate from the programme interest config —
all from the pre-agreed programme, disclosed under TILA/Reg Z (see
Disclosures below). No rate is promised before the programme exists.

## Step 6 — Disbursement (money reaches the borrower, then JaD)

API call:

- `POST /loans/disbursements` — required: `loan_id`, `amount`,
  `currency: "USD"`, plus `bank_account_id` or `account_number_id`.
  Optional: `description`, `hold: true` (hold state until cleared —
  use it if the disbursement needs review first), `is_offline`.
  (Research §7.1, §10.3.)

Flow of funds (research §4.4, §10.5 — matches the spec):

1. Column Bank disburses from a Column Bank-owned reserve account.
   Loan principal increases; the receiving account balance increases.
2. The money lands in the **borrower's** Column Bank account — not
   directly in JaD's account. The receiving account can be any Column Bank
   bank account, but the Notabank design is the borrower's account.
3. The borrower pays JaD from that account via ACH or wire (funds
   leave Column Bank via ACH or wire; research §4.4). JaD then ships /
   builds / sets up the package.

That two-hop flow matters for checkout design: the borrower authorises
a payment to JaD after receiving the funds. It is not a single
Column Bank-to-JaD transfer, and the product must not present it as
one. The `hold` option exists so a disbursement can sit for review
before it clears — decide with Column Bank whether Notabank uses it
(e.g. hold until the package ships).

## Step 7 — Monthly payments

The borrower pays monthly. The mechanics (research §4.4, §4.5, §7.1):

1. The borrower funds their Column Bank account — e.g. an ACH debit
   from their external bank account into the Column Bank account.
   (For credit-card programmes the guide describes exactly this:
   issue an ACH debit, wait for settlement, then pay the loan —
   research §12.4.)
2. API call: `POST /loans/payments` — required: `loan_id`,
   `currency: "USD"`, at least one of `amount` / `principal_amount`
   (cents), source `bank_account_id` or `account_number_id`.
   `amount` pays interest first, then principal; `principal_amount`
   alone pays principal only; both together split explicitly.
   Optional: `description`, `ignore_retained_balances`,
   `is_offline`. Send an `Idempotency-Key`.
3. Servicing fees: the loan object carries a fees balance
   (`servicing_fee_payable` to the platform). Payments split pro-rata
   between Column Bank and the platform when ownership is shared
   (research §4.5, §7.1).

Loan status through the life of the loan (research §7.1):
`current`, `delinquent`, `charged_off`, `in_dispute`, `canceled`,
`paid_off`. `GET /loans/{loan_id}` reads status and balances;
`GET /loans/{loan_id}/history` reads daily summaries. Webhook events
fire on state changes (reconcile via the Events API — research §7.4;
the full event list is pulled from "List all webhook events", not
assumed).

## Step 8 — Late, default, payoff, sale

- **Late:** a missed payment moves the loan toward `delinquent`
  (`delinquent_at` is a loan field). Servicing + collections follows
  the plan in L10 — in-house or a named third party. Column Bank's
  guide notes companies often use a third party for servicing /
  collections (research §4.2).
- **Payoff:** payments continue until principal + interest + fees are
  $0; status becomes `paid_off`. `allow_overpayment` on the loan
  controls whether payments that would drive principal below $0 are
  blocked (research §10.3).
- **Sale (programme-level, not borrower-facing):** Column Bank may
  offer the loan for sale to the platform after a seasoning period
  (`POST /loans/{loan_id}/sales`, `amount` or `percentage` up to
  `1.00`, or `auto_sell: true` on the loan/programme). Retained loans
  (`retained_by_column: true`) are not eligible for platform purchase.
  The borrower is not a party to the sale; servicing continuity must
  be covered in the PMA (research §5, Regional Management precedent).
- **Default / charge-off:** status `charged_off`. Collections process
  per L10. Secured loans: `POST /loans/{loan_id}/apply_collateral`
  applies locked collateral to principal — but see the secured flag
  below.
- **Disputes:** status `in_dispute`. Borrower disputes go through the
  dispute intake/resolution process (Step 4 duties). Who furnishes to
  credit bureaus and who handles FCRA/Reg Z disputes is an open
  question (research §8) — not described in Column Bank's docs.

### The secured-against-hardware flag

Loans default to `unsecured` in Column Bank's API (research §10.3).
The spec's secured model is collateralised by a **bank account**
(`collateral_bank_account_id` — "the bank account that
collateralizes a secured loan"), i.e. cash in an account, and
`apply_collateral` applies *locked collateral* to principal. Nothing
in the spec describes a physical device as collateral (research
§10.5, §12). If Notabank wants loans secured against the hardware
itself, ask Column Bank whether that maps to their secured-loan model
at all — do not assume it does. Repossession of a box in someone's
home is an open plan question either way, and it is undecided
(SOURCE_OF_TRUTH §7).

## Disclosures (required, not optional)

The diligence checklist (L8) requires the origination process mapped
end to end, including review of the application, disclosures and UI/UX.
Column Bank reviews these before go-live. The disclosure set is a
legal-advice item (research §8), not something this document settles:

- TILA / Regulation Z loan disclosures (amount, rate, term, payment
  schedule, total cost) — at application and at consummation, as
  counsel directs.
- ECOA / adverse-action notices on declines (whose letterhead and
  process: open question, Step 3).
- FCRA: consent to pull credit; who furnishes to bureaus (open
  question, Step 8).
- UDAAP: marketing and servicing reviewed against Column Bank's
  marketing guidelines (L7).
- Consumer account disclosures (Step 4): Truth in Savings, EFTA,
  Expedited Funds Availability, Error Resolution; Electronic
  Communications Agreement; Deposit Account Agreement.
- Privacy: Data Safeguarding Checklist + Privacy Policy; what data JaD
  collects, what Column Bank collects, what the KYC/credit vendors
  collect.

No disclosure text is drafted here. Drafting is for counsel + Column Bank
review.

## Where each step's data lives

| Step | Data | System of record |
|---|---|---|
| 0 Package choice | Package, all-in price (TBN) | JaD product catalogue (business plan) |
| 1 Application | Application fields, consent | JaD application system |
| 2 Identity | Entity, verification status, evidence, documents | Column Bank (Entities + Documents APIs); JaD KYC vendor |
| 3 Credit decision | Credit report, decision, criteria version | JaD underwriting system; bureau vendor |
| 4 Account | Bank account, account numbers | Column Bank (Bank Accounts API) |
| 5 Loan | Loan object, balances, interest config | Column Bank (Lending API) |
| 6 Disbursement | Disbursement object, hold state | Column Bank (Lending API) |
| 7 Payments | Payment objects, balances, status | Column Bank (Lending API); JaD servicing |
| 8 Late/default/sale | Status, history, sale objects | Column Bank (Lending API); JaD servicing/collections |

Reconciliation across all of it: the Events API + webhooks
(research §7.4), and the Reporting API (settlement reports, bank
account statements). Pull the webhook event list from Column Bank
before building handlers — do not assume the third-party count of
175 event types (research §12.6).

## What this flow deliberately does not contain

- No offers endpoint, no prequalification, no live rate quote.
- No borrower login to Column Bank. The borrower never touches Column
  Bank directly.
- No promise of approval, no promised rate, no promised timeline.
- No first-customer name, no price. First financed customer is
  undecided; package pricing is to be decided.

## Alignment with Hearth — the product/business side (added 2026-11-28)

Hearth is the product and business scaffold, built by Grok (zee) in the
ububoz distrobox on pushya: `/home/loke/projects/hearth` (local only, no
remote). It is the authority for the product side. Where this document
and Hearth disagree, Hearth governs — the following deltas supersede
the matching lines above:

- **Financed scope: hardware line ONLY** (Hearth `docs/BUSINESS.md` §4,
  Phase 2). Not the all-in package price. Setup and care are never
  financed. The "financed amount is the package price, all-in" line in
  Step 0 above is wrong and is superseded by this section.
- **Down payment 15%**, invoiced by JaD first (or full price if the
  borrower declines financing). The loan application goes to Column Bank
  only after the down-payment invoice. Never order hardware on an
  unfunded application.
- **Closed-end installment, 36 months.** Not revolving, not a card.
- **No fee, no rate markup in v1.** JaD takes no fee on the loan and
  does not mark up the rate.
- **Servicing: Column Bank**, or whoever the program agreement names.
  The "JaD services the loan" line in the shape paragraph above is
  superseded — JaD does not service in the Hearth plan.
- **Care is separate**: month-to-month ACH, starts at install, never
  inside the loan.
- **California only in year one.** Out-of-state customers buy the
  computer themselves and hire JaD for setup and care.
- **Speech rules (Hearth gates C1–C4):** until the program is signed
  and counsel has reviewed the ad, the only price sentence in public is
  pay-in-full. Never publish "financing available" before gate C opens.
  The rate on any page is the rate in that applicant's Column Bank
  disclosure — never a teaser rate.
- **KYC and credit decisions are Column Bank's.** JaD keeps customer
  name, invoice, program application id, and funded amount only. No
  shadow copy of a full credit file on the fleet.
- **The Desk never calls Column Bank.** No bank SDK on the customer's
  machine. Billing runs from JaD's books.
- **Pricing lives in Hearth** (`docs/BUSINESS.md` §2, §7 — all
  `*vague*` planning numbers): setup $900 ordinary / $400 founding
  (first five households), care $90/mo ordinary / $60/mo founding for
  12 months, hardware 64GB Desk ~$2,200–$2,800, 128GB ~$3,500–$4,200,
  Jetson Orin Nano Super kit ~$250 before audio parts, UPS ~$80–$120.
