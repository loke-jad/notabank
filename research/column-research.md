# Column N.A. — exhaustive research for Notabank

**Project:** Notabank by JustaDestination — financing regular people's access to
personal AI infrastructure, with Column N.A. as the originating bank.
**Researched:** 2026-11-28 (all sources checked this date unless noted).
**Method:** `browser.search` + `browser.open` on column.com and docs.column.com.
No form submitted, no account created, no money spent, no contact made.
**Status of this file:** research only. Nothing here is a partnership, an offer of
credit, or a commitment by Column. A non-lender cannot offer loans to anyone;
any lending happens only through an approved bank programme, with legal advice first.

## 0. Verdict in one paragraph

Column N.A. is a nationally chartered US bank that is API-only: there is no
consumer website where a person applies for a loan, and no public
offers/prequalification endpoint. The partner (Notabank/JaD) builds the whole
product — application, KYC/KYB, credit decisioning against criteria pre-agreed
with Column, disclosures, disbursement, servicing and collections — and Column
originates the loan via its API, then either retains it or sells it to the
partner. Production is not self-serve: it needs programme approval, a diligence
pack, a compliance programme, a Program Management Agreement, and funded
reserves. Sandbox is self-serve with `test_` keys. The $5,000 loan itself is
trivial (one `POST /loans` + one `POST /loans/disbursements`); the programme
around it is the whole job.

## 1. What Column is

- **Legal identity:** Column National Association (Column N.A.), a nationally
  chartered bank, OCC Charter No. 24626, FDIC certificate 58224 (per Wikipedia /
  third-party sources — not stated on the docs pages read; see §9).
  Member of the Federal Reserve System, FDIC-insured deposits.
  HQ San Francisco. CEO William Hockey (Plaid co-founder).
- **Positioning (column.com homepage, via search snippets; direct open
  rate-limited 2026-11-28 — see §9):** "The only bank built from the ground up
  for developers", "Move, hold, and lend the dollar at scale", "The platform
  bank built for scale". No middleware: direct connections to the Federal
  Reserve (Fedwire, FedNow), FedACH, The Clearing House (RTP), Visa/Mastercard,
  SWIFT. Own core/ledger built from scratch after acquiring Northern California
  National Bank; public launch April 2022.
- **Audience:** strictly B2B. Fintechs / technology companies building financial
  products. Individuals and companies cannot open an account directly; they
  reach Column through its programmes (e.g. Mercury, Brex, Ramp, Bilt, Plaid).
- **Named customers/partners seen in sources:** Mercury, Brex, Ramp, Bilt,
  Plaid, Slash, Best Egg, Parafin, Finvari, Oportun, Regional Management,
  Propel/CreditFresh, Zip.
- **No consumer product surface.** No login for borrowers, no loan application
  page, no rate calculator found anywhere on column.com or docs.column.com.

## 2. column.com — pages covered

Checked 2026-11-28. "Read" = full text fetched via browser.open; "Snippet" =
only search-result text seen (direct open rate-limited at the end of the sweep).

| Page | URL | Read? | What it says |
|---|---|---|---|
| Homepage | https://column.com/ | Snippet | "The only bank built from the ground up for developers"; "Move, hold, and lend the dollar at scale" |
| Loan Origination (product) | https://column.com/loan-origination | Read | "Build a national lending program. Lend funds nationally in partnership with Column." API-first, program flexibility, modern compliance, credit experience, speed to market, transparent process. No pricing, no minimums, no timeline on the page. |
| Debt Financing | https://column.com/debt-financing/ | Snippet | "Fund loans with bank capital"; Day 1 Line (committed funding in days, lower upfront fees, draw only what you need, minimal covenants — for companies just starting / no track record); Warehouse Financing (committed, typically non-recourse, competitive rates, custom terms — for established track record + meaningful outstanding balance). |
| Card Issuing | https://column.com/card-issuing/ | Snippet | "The bank, processor, and capital. One integration for BIN sponsorship, issuer processing, and funding." Credit line → card account → card in three API calls (example curls: `POST https://api.column.com/loans`, `POST https://api.column.com/issuing/card-accounts`, `POST https://api.column.com/issuing/cards`). |
| Card Programs | https://column.com/card-programs/ | Snippet | Custom card program, dedicated BIN, choice of issuing processors, own 100% of interchange. |
| Credit at Column (blog, 2025-10-03) | https://column.com/blog/credit-at-column/ | Snippet | Three new capital products: warehouse lines, forward flows, loan retention (see §5). "We originate the loans, provide both initial and scaled capital." Works "from multi-billion dollar originators to companies offering their first credit products". |
| Privacy Notice (last updated 2025-05-02) | https://column.com/legal/privacy-notice | Snippet | GLBA notice. Collects SSN, account/transaction/payment history, credit history, income. Shares for everyday business + marketing + joint marketing; does not share with affiliates/nonaffiliates for marketing. Contact phone 415-702-2703; questions.column.com. |
| CA Consumer Privacy Policy (2025-05-02) | https://column.com/legal/california-consumer-privacy-policy | Snippet | CCPA policy; does not apply to GLBA/FCRA-covered consumer financial data. |
| API Terms of Service | https://column.com/legal/api-terms-of-service | Snippet | Limited, non-exclusive, non-assignable, non-transferable licence to use the APIs per the Agreement; prohibits reselling access, using APIs for unauthorised purposes, reverse engineering, building a competitive product, storing/transmitting unlawful material. |
| Notice to Recruiters | https://column.com/legal/notice-to-recruiters-and-staffing-agencies | Snippet | No unsolicited resumes; no fee without signed agreement. |
| Contact / partner intake | https://column.com/contact/ | Not opened | See §3. Intake form; no lending-partner email published. |
| Pricing page | — | Not found | **No public pricing page found.** Third-party aggregators list "$0.50 per transaction" (SourceForge/Slashdot) — unverified, do not rely on it. Loan programme pricing/fees are by agreement (see §5). |

Other column.com product surfaces named in a third-party listing (not individually
verified): `/ach/`, `/wire/`, `/book-transfers/`, `/ledger/`, `/bank-accounts/`,
`/card-programs/`, `/checks/`, `/realtime/`, `/international-wires/`,
`/loan-purchase/`, correspondent banking, protected deposits. Treat as unverified
until opened.

## 3. Partner intake — how you actually start

- **No lending-partner email is published.** Column publishes no
  `bizdev@` / partnerships email for lending. Intake is the contact form at
  https://column.com/contact/ (confirmed in prior research and in third-party
  listings; the form itself was not opened/submitted in this sweep).
- **Contact form fields (verified live 2026-11-28, https://column.com/contact/):**
  First name, Last name, Your email, Company Website, Company name, Number of
  employees; "What stage is your company?"; "Who are your customers?" (select
  all that apply); "How did you hear about us?"; "What are you building?";
  "Do you intend to operate your own compliance program?"; plus a free-text
  questions/comments box. No lending-specific email; this form is the intake.
- **Other published contacts (from docs home):** developers@column.com
  (feedback), support@column.com (technical support), william@column.com (CEO).
  These are docs/support contacts, not a lending-partner intake channel.
- **Dashboard:** https://dashboard.column.com/register (self-serve sandbox
  signup) and https://dashboard.column.com/login. Sandbox keys are issued
  instantly; live keys only after approval for production.
- **Expectation from prior readiness check (2026-11-13):** both partners expect
  a business with customers / a lending audience — JaD does not have one yet;
  expect distribution to be pushed first. Column expects the full diligence pack
  and a compliance-programme answer on its form; none of that exists for JaD yet.

## 4. Loan Origination guide — the core document

Source: https://docs.column.com/guides/loan-origination — read in full 2026-11-28.

### 4.1 How it works (verbatim substance)

Column partners with your company to build lending/credit products. Most
commonly Column originates the loans; it may hold them on its balance sheet or
sell them to third parties (including you). Works for consumer and commercial
customers. The five lending-specific activities:

1. **Application processing:** you collect information from customers that
   helps Column decide whether to approve a borrower.
2. **Credit decisioning:** work with Column to create a set of criteria to
   decide whether a borrower is approved.
3. **Loan disbursement:** once approved, Column works with you to properly and
   promptly transfer funds to the borrower.
4. **Loan payment processing:** when you receive payments, Column makes sure
   funds go to the right place.
5. **Loan servicing and collections:** process to follow up on delinquencies.

Only a bank or an entity with certain regulatory licences can lend money;
Column as a bank can originate, and may hold or sell.

### 4.2 Risks (as listed by Column)

- **Credit risk:** borrowers may not repay; losses of capital.
- **Compliance risk:** facilitators/lenders/collectors must comply with state
  and federal requirements; failure can mean fines, lawsuits, and in extreme
  cases actions against management.
- **Liquidity risk:** lenders need enough money on hand to originate loans
  committed to.
- **Drawbacks:** compliance and due-diligence burden is heavier; lending
  requires capital (own balance sheet, or a bank / another company);
  infrastructure needed to track due payments, route funds, chase delinquents;
  secured loans need collateral repossession/sale processes; companies often
  use a third party for servicing/collections.

### 4.3 Compliance, due diligence & legal requirements — checklist

Column's own words: this list is "in addition to many of the standard
Compliance items from our other use cases" and "is not an exhaustive or
detailed list. Certain situations may necessitate additional requirements."

| # | Requirement (Loan Origination guide) | Status for Notabank |
|---|---|---|
| L1 | Organisational documents — business structure, key legal entities, major owners (>20% equity), people who control the business | Not prepared |
| L2 | Financial & strategy information — historical and forecasted financial position, business lines, other liabilities, capital-raising history | Not prepared |
| L3 | Governance — board, controls for strong governance | Not prepared |
| L4 | Internal controls — role of compliance, auditing internal operations, controls by activity, training programme | Not prepared |
| L5 | Loan lifecycle vendor management — list of all third-party vendors in the loan lifecycle, what they do, how you choose them | Not prepared |
| L6 | Audit — third-party audits completed or planned: compliance, SSAE/SOC, BSA/AML, financial, any others | Not prepared |
| L7 | Marketing — marketing approval process, collateral types, platforms, lead-generation providers | Not prepared |
| L8 | Origination process — map the entire process application → disbursement → ongoing monitoring; review of application, disclosures, UI/UX | Not prepared |
| L9 | Underwriting — implement an underwriting model; review model development and monitoring; variables, data sources, underwriting policies | Not prepared |
| L10 | Servicing & collections — how you manage customer service and delinquent accounts, incl. third parties | Not prepared |
| L11 | Policies — existing policies/procedures documenting management of each programme aspect | Not prepared |
| L12 | IT & infosec — IT infrastructure, data safeguarding, redundancy planning, controls, third-party cybersecurity audits/testing | Not prepared |

Plus the standard (non-lending) requirements that also apply — see §6
(Bank Accounts / Payment Origination guides): KYB on your business, Electronic
Communications Agreement, Deposit Account Agreement, BSA/AML + CIP + OFAC
policies, customer application/onboarding overview, proposed Terms &
Conditions, ACH risk validation, Data Safeguarding Checklist + Privacy Policy,
governmental issues/litigation disclosure (any inquiries, investigations,
CIDs, enforcement actions since inception; all litigation since inception),
Marketing guidelines & reviews, Vendor Management Policy + vendor list, fraud
monitoring + complaints process, and for consumer accounts: Truth in Savings,
EFTA, Expedited Funds Availability, Error Resolution policies; periodic
statements, customer-service phone number, dispute intake/resolution process.
Programme Management Agreement (PMA) governs the relationship; partner acts
as a third-party service provider / agent of the bank. Column keeps full
control over credit terms, underwriting and programme oversight (confirmed by
the Regional Management 8-K, §5).

### 4.4 Data model & flow of funds (Loan Origination guide)

- One Root Entity, KYC/KYB-verified.
- Program Reserve and Overdraft Reserve bank accounts (created automatically),
  belonging to the root entity.
- One entity per end consumer/business, KYC/KYB-verified.
- One bank account per consumer/business entity.
- One loan object per consumer/business entity.
- **Disbursement:** create a disbursement from a loan to a Column bank account;
  loan principal increases; receiving account balance increases; receiving
  account can be any Column bank account (customer entity or another entity);
  funds can then leave Column via ACH or wire; Column-owned reserve account
  provides the funds for the loan.
- **Payment:** create a payment from a Column bank account to the loan; account
  balance decreases; loan principal decreases; funds must first be transferred
  to a Column bank account before payment; paying account can be any Column
  bank account, not necessarily related to the entity.
- Switch platform to live mode per the Going Live guide before any of this
  moves real money.

### 4.5 What a single $5,000 loan looks like in the API

1. Borrower is a verified person entity (`POST /entities/person` — see §8).
2. Borrower has a Column bank account (for receiving the disbursement and
   making payments).
3. `POST /loans` with `entity_id`, `currency: USD`, `is_revolving: false`,
   `max_principal_balance: 500000` (cents), `maturity_date` (required for
   non-revolving), `loan_program_id` (or platform default), interest config
   (or programme default). `type` defaults to `unsecured`.
4. `POST /loans/disbursements` with `loan_id`, `amount: 500000`,
   `currency: USD`, `bank_account_id` (or `account_number_id`).
   `hold: true` is available if the disbursement needs review first.
5. Repayment: borrower funds a Column account (e.g. ACH debit), then
   `POST /loans/payments` with `loan_id`, `amount`, `currency: USD`,
   `bank_account_id`. `amount` pays interest first then principal;
   `principal_amount` alone pays principal only; both together split
   principal/interest explicitly. Payments are split pro-rata between Column
   and the platform when ownership is shared; `ignore_retained_balances: true`
   applies a payment to sold balances only.
6. Optionally sell the loan (or seasoned principal/interest) to the platform:
   `POST /loans/{loan_id}/sales` with `amount` or `percentage` (max `1.00`),
   or set `auto_sell: true` on the loan/programme.

## 5. Capital products — who funds the loans

Sources: https://column.com/blog/credit-at-column/ (2025-10-03) and
https://column.com/debt-financing/ (snippets; direct open rate-limited).

- **Credit origination (the base product):** Column originates loans/credit
  cards to businesses and consumers in all 50 states.
- **Warehouse lines:** revolving credit letting you fund loans before sale or
  securitisation. Column lends against the loan balance, typically at a
  discount. Partners keep ownership and share income + credit risk. Sweet spot
  **$5 million up to a couple hundred million**; Column helps transition to
  larger institutions past its limits.
- **Forward flow:** Column agrees to purchase loans at set terms shortly after
  origination, taking on income and credit risk. Certainty of takeout,
  capital efficiency, less balance-sheet risk.
- **Loan retention:** Column retains loans it originates through partnerships
  that would otherwise need partner balance-sheet capital.
- **Day 1 Line (debt financing page):** for companies just starting / with no
  track record — committed funding in days, lower upfront fees, clear terms,
  draw only what you need, minimal financial covenants. "We can support your
  very first loan."
- **Warehouse Financing (debt financing page):** for established track record +
  meaningful outstanding portfolio balance + stable historical performance —
  committed, typically non-recourse, competitive rates/fees, custom terms.
- **Implication for Notabank:** the $5m warehouse sweet spot is far above a
  first product for regular people. The realistic first funding routes are
  Column retention, a forward flow, or a Day 1 Line — all of which are
  negotiated, not published, and none of which has a published minimum, rate,
  or timeline. Do not quote any of these as available to JaD until Column says so.
- **Precedent — Regional Management Corp (8-K, 2026-03-02):** long-term
  Program Management Agreement; Column is lender for secured/unsecured
  instalment loans; Regional Management is service provider/programme manager
  (marketing, processing, servicing); Column pays fees to RM, RM pays Column
  monthly platform/usage fees; **Column keeps full control over credit terms,
  underwriting and programme oversight**; RM must maintain a risk/compliance
  programme; Column initially holds each loan for a defined hold period, then
  may offer loans for sale to RM, which must purchase them except in limited
  cases; monthly liquidity and net-worth covenants; term through 2031-03-31,
  auto-renewing 2-year terms, 365 days' termination notice.
- **Precedent — Oportun (agreement 2026-06-30):** Column originates, Oportun
  markets/services, may purchase loans except those Column retains.
- **Precedent — Best Egg:** Column N.A. (or Cross River Bank) as originator per
  current disclosures; Column originates and provides capital by retaining and
  financing those loans.

## 6. Working with the API — auth, sandbox, going live

### 6.1 Base URL, auth, keys

- **Base URL:** `https://api.column.com` (from Column's own curl examples).
- **Auth:** HTTP Basic Auth. API key as the Basic Auth **password**; username
  left blank (note the colon before the key). All requests over HTTPS.
  No OAuth, no scoped tokens (third-party report card confirms).
- **Keys:** created/managed in the dashboard, not via the API. Each key is
  bound to one platform and one mode; a key's mode cannot change after creation.
  Sandbox keys prefixed `test_`, live keys prefixed `live_`.
- **Key permissions:** Full Access / View Only / Custom (starting from View
  Only, add permissions). Keys cannot create, delete or access other keys;
  platform & user management is dashboard-only. Transfer approvals can be
  required on transfers.
- **IP whitelisting:** available on request ("If this is of interest to you,
  we're happy to chat").
- **OpenAPI spec:** Column's API is defined by a versioned OpenAPI spec
  (linked from docs home as "OpenAPI spec" and JSON; also on GitHub with dated
  releases — v1.3 shipped August 2026 per third-party report card). Use it to
  generate type-safe SDKs, import into Postman/Insomnia, or mock locally.
  **Verified 2026-11-28 18:07 UTC — see §10:** live spec at
  https://docs.column.com/openapi.json is OpenAPI 3.0.3, version **1.4**
  (newer than the v1.3 the report card cited). All lending paths, the
  `CreateLoanRequest` required fields, idempotency and the error body shape
  were checked against it; rate limits appear nowhere in it.
- **Errors / rate limits / idempotency — partially resolved 2026-11-28, see
  §10.** Idempotency is now **Column-documented, not third-party**: the
  OpenAPI spec puts an `Idempotency-Key` header on every lending POST
  (≤255 chars, case-sensitive, ASCII printable 32–126; Column may expire
  keys after 30 days). Error body shape is also Column-documented:
  `{code: integer, message: string, type: string}` on 400/401/404 — the
  only error statuses the spec lists. **Rate limits are still not
  documented anywhere in Column's own docs or spec** — a full-text search
  of the spec for "rate limit" returned nothing and no 429 appears in any
  endpoint. Do not build retry logic assuming a documented 429; ask
  Column (or test in sandbox) what actually happens under load.

### 6.2 Sandbox & testing

- Sandbox is self-serve and free; full API works against simulated money.
- `/simulate/*` endpoints simulate production behaviours and are **not
  available in production** (e.g. `POST /simulate/transfers/ach/settle`).
- Getting Started flow (docs): create entity → create bank account → simulate
  incoming wire $1,000 → create counterparty → send ACH credit $400. ACHs
  usually take two business days to settle; sandbox settle endpoint speeds
  this up.
- Card sandbox: create a sandbox card program with
  `POST /simulate/issuing/card-programs`; sandbox assigns/activates a BIN
  range; virtual cards fastest (no shipping); physical cards need a card
  template added by Column; PAN/CVV2 never returned on card creation — use
  Column's card-reveal SDKs (`@column-na/card-reveal`, React Native) with a
  single-use reveal token from `POST /issuing/cards/:card_id/reveal-tokens`.
- **Pagination (list endpoints):** `limit` 1–100, default 10; cursor
  pagination with `starting_after` / `ending_before`; `created.gt/gte/lt/lte`
  filters. Same pattern across loans, disbursements, payments, sales, ACH.
- **Money units:** amounts in cents (integer). $1.75 = `175`. $5,000 = `500000`.
  Currency: currently only `USD` for loans/payments/disbursements.

### 6.3 Going live

Source: https://docs.column.com/guides/going-live — read in full 2026-11-28.

- Provides "details about steps you must take to get a live Column
  environment enabled (and start moving real money)".
- Depending on intended use case, **additional details about your business may
  be required before production**.
- After switching account to Live, you are prompted to create a **Root Entity**
  (personal or business info; also possible via API).
- **Funding your program reserve account is required before you can originate
  ACH debits.** Funds moved there are locked and cannot be moved during
  evaluation; returned on request only if no outstanding ACH debits need
  collateralising. Purpose: cover returned ACH debits originated by you as
  ODFI (often a fraud indicator).
- **ACH debit limits:** volume limit correlates directly to program reserve
  balance. Because of the 60-day return window, **Program Reserve balance must
  be greater than rolling 60-day ACH debit volume**; exceeding it makes
  outgoing ACH debits fail until you add funds or volume drops.
- No published timeline, fee, or minimum reserve amount in the guide.

### 6.4 Other use-case guides (read 2026-11-28)

- **Bank Accounts** (https://docs.column.com/guides/bank-accounts): open FDIC-
  insured DDAs for consumer/business customers under a Program Management
  Agreement; partner is a third-party service provider for Column. FBO, sweep,
  clearing, custom account types. Consumer accounts trigger extra duties:
  Truth in Savings, EFTA, Expedited Funds Availability, Error Resolution;
  periodic statements, customer-service phone number, dispute process. Also
  UDAAP compliance via marketing guidelines. Financial due diligence for a
  reduced reserve: company overview, compliance team overview, most recent
  financial statements, all on/off balance sheet liabilities.
- **Payment Origination** (https://docs.column.com/guides/payment-origination):
  hold/move money on customers' behalf in an FBO account in Column's name;
  Third-Party-Sender agreement required; you may not need money transmission
  licences in this configuration (discuss with counsel); cannot market bank
  accounts to customers in this configuration; migrating to bank-account
  structure needed if you later offer cards.
- **Card Programs** (https://docs.column.com/guides/card-programs): BIN sponsor
  + optional issuer processor; Visa, Mastercard, Discover; partner operates as
  agent of the bank under a PMA; Column owns BIN, handles settlement,
  programme oversight, transaction monitoring / BSA/AML / OFAC screening.
  Same compliance family as Bank Accounts, plus rewards terms, cardholder
  agreement, UAT / card stock / delivery operations.
- **KYC/KYB Verifications** (https://docs.column.com/guides/kyc-kyb — via
  search snippets; direct open rate-limited): customers are responsible for
  KYC/KYB on every entity before any bank account, loan or transfer is created
  for them. Bring your own process or use Column's verifications with manual
  review support. Column periodically due-diligences your KYC/KYB processes
  against jointly agreed compliance policies. Column reviews/approves your
  processes and third-party providers. Only one root entity per platform
  (sandbox and live); root entity is created automatically in live mode on
  registration/onboarding.
- **Reporting** (https://docs.column.com/guides/reporting — via search
  snippets): reports `bank_account_transaction` and `bank_account_summary`,
  CSV/JSON/Parquet; on-demand settlement reports via Schedule Settlement
  Report API; download via Document API; webhook events
  `reporting.bank_account_summary.{scheduled,completed,failed}` and
  `reporting.bank_account_transaction.{scheduled,completed,failed}`.
- **Bank Statements:** monthly statements auto-produced for all open bank
  accounts; `reporting.bank_account_monthly_statement.completed` event with
  CSV+PDF download URL; also via dashboard/documents.
- **Roles & Permissions, API Key Safety, Sandbox and Testing:** listed on the
  Guides index (https://docs.column.com/guides/) — not opened individually in
  this sweep; see §9.

## 7. API reference — complete inventory

Source: https://docs.column.com/api/ — read 2026-11-28. 24 resource sections.
Third-party report card (Nov 2026) counts 306 public docs pages and 175
distinct webhook event types (ACH 22, check 39, realtime 31, wire 29, SWIFT 23,
loan 14, reporting 10, book 5). The inventory below is what was verified from
Column's own index pages in this sweep. **Paths are given only where the
endpoint page itself showed the path; where the index page showed only method
+ name, the path is marked "not shown in fetched text" — do not guess it.**

### 7.1 Lending — full endpoint table (31 entries)

Index: https://docs.column.com/api/lending/ — read 2026-11-28.
Concept page: https://docs.column.com/lending/ — read 2026-11-28.

Objects (7):

| Object | Description (Column) |
|---|---|
| Loan object | A loan lives under an entity, at the same level as a bank account. Foundation for charge cards and term loans. |
| Loan program object | Configuration for loan programs incl. purchase, auto-selling, account settings. Created by your Column support team; you get the programme ID; platform may have several; one is the default. |
| Loan summary object | Daily snapshots of loan performance and financial data. |
| Loan disbursement object | Release of loan funds to a borrower. |
| Loan payment object | A repayment made toward a loan. |
| Loan sale object | Sale of a loan from Column to your platform. |
| Loan sale summary object | Aggregated daily summaries of loan sale activity. |

Loan object fields (verified from the Loan object page via search):
`allow_overpayment` (bool), `auto_sell` (bool), `balances` (object:
`interest_paid`, `interest_receivable`, `principal_charged_off`,
`principal_holding`, `principal_outstanding`, `principal_paid`,
`retained_interest_paid`, `servicing_fee_payable`, …), `canceled_at`,
`collateral_bank_account_id`, `collateral_locked_amount` (int, cents),
`created_at`, `currency` (only `USD`), `delinquent_at`, `id`,
`interest_config_id`, `is_revolving`, `loan_program_id`, `maturity_date`
(required if not revolving), `max_principal_balance` (int, cents),
`primary_signer_entity_id`, `retained_by_column` (bool — retained loans are
not eligible for platform purchase), `search_metadata`, `status`
(`current`, `delinquent`, `charged_off`, `in_dispute`, `canceled`,
`paid_off`), `type` (`unsecured`, `secured`).

Loan balance model (from https://docs.column.com/lending/): three balance
families — principal, interest, fees (servicing fees payable to your
platform) — each split into total (Column + platform) vs retained (Column).
Worked example in the docs: $1,000 disbursed → $10 interest + $1 servicing
fee accrued → loan fully sold to platform → $200 paid ($10 interest, $190
principal). After sale, `retained_*` balances go to $0; `principal_outstanding`
falls $1,000 → $810.

Endpoints (24):

| Method | Path (as shown on endpoint page) | Name / notes |
|---|---|---|
| GET | path not shown in fetched text | List all loans. Filters: `entity_id`, `loan_program_id`, `status`, `type`, `created.gt/gte/lt/lte`, `limit` 1–100 (default 10), `starting_after`/`ending_before`. |
| POST | `/loans` | Create a new loan. Required: `currency`, `entity_id`, `is_revolving`, `max_principal_balance`. Optional: `allow_overpayment`, `auto_sell`, `collateral_bank_account_id`, `description`, `interest_config_id` OR inline `interest_config` (not both), `is_business_seasoning_days`, `loan_program_id`, `maturity_date` (required if not revolving), `retained_by_column`, `seasoning_days`, `type` (default `unsecured`). Inline interest config: `accrual_method` required (`actual_360`, `actual_365`, `actual_actual`); `history` array required (≥1 snapshot); per snapshot `fixed_rate` (e.g. `0.045` = 4.50%), `pivot_percentage`, `pivot_relative`, `effective_date` OR `effective_after_days` (not both), `effective_day_mode` (`business_day`, `next_business_day`). |
| GET | `/loans/{loan_id}` | Get a loan by ID. |
| PATCH | path not shown in fetched text (index: PATCH Update a loan) | Update a loan. Optional: `allow_overpayment`, `auto_sell`, `description`, `interest_config_id`, `is_business_seasoning_days`, `is_revolving`, `loan_program_id`, `maturity_date`, `max_principal_balance`, `retained_by_column`, `seasoning_days`, `status` (`current`, `delinquent`, `charged_off`, `in_dispute`, `canceled`, `paid_off`). |
| POST | `/loans/{loan_id}/apply_collateral` | Apply collateral. Required: `amount` (cents), `currency_code` (must match loan). Optional: `description` (max 127 chars). |
| GET | `/loans/{loan_id}/history` | Get loan summary history (daily summaries). |
| POST | `/loans/{loan_id}/sales` | Create a loan sale. Required: `currency_code` (must match loan). `amount` OR `percentage` (max `1.00`, e.g. `"0.80"`), not both. Optional: `description` (max 255), `purchase_funding_account_number_id` (else programme default). |
| GET | path not shown in fetched text | List all disbursements. Filters: `bank_account_id`, `loan_id`, `created.*`, `limit`, cursors. |
| POST | `/loans/disbursements` | Create a disbursement. Required: `amount` (cents), `currency` (only `USD`), `loan_id`. Either `bank_account_id` or `account_number_id` must be specified. Optional: `description` (max 127), `hold` (true = hold state until `clear`), `is_offline` (true = record only; increases sold principal only, no funds credited), `details` object (address, authorisation method, FX, MCC, merchant name, sender name, statement description, website). |
| GET | `/loans/disbursements/{loan_disbursement_id}` | Get a disbursement. |
| PATCH | `/loans/disbursements/{loan_disbursement_id}` | Update a disbursement hold. Required: `amount`, `currency` (only `USD`). |
| POST | `/loans/disbursements/{loan_disbursement_id}/cancel` | Cancel a disbursement hold. |
| POST | `/loans/disbursements/{loan_disbursement_id}/clear` | Clear a disbursement hold. Optional: `amount`, `currency`. |
| GET | path not shown in fetched text | List all payments. Filters: `bank_account_id`, `loan_id`, `created.*`, `limit`, cursors. |
| POST | `/loans/payments` | Create a payment. Required: `currency` (only `USD`), `loan_id`. At least one of `amount` / `principal_amount` (cents). Source account (`bank_account_id` or `account_number_id`) required unless offline or loan 100% platform-owned. Optional: `description` (max 127), `ignore_retained_balances`, `is_offline` (default false). |
| GET | `/loans/payments/{loan_payment_id}` | Get a payment. |
| POST | `/loans/payments/{loan_payment_id}/return` | Return a payment. |
| GET | `/loans/programs` | List loan programs. No query params — all programmes returned. |
| GET | `/loans/programs/{loan_program_id}` | Get a loan program. |
| PATCH | `/loans/programs/{loan_program_id}` | Update loan program. "It's unlikely that you will need to update a loan program. Please work with your Column team / Solution Engineer." Optional: `auto_sell`, `collection_account_number_id`, `default_interest_config_id`, `purchase_funding_account_number_id`. No create-loan-program endpoint: programmes are created by Column. |
| GET | path not shown in fetched text | List all loan sales. Filters: `loan_id`, `created.*`, `limit`, cursors. |
| GET | `/loans/sales/{loan_sale_id}` | Get a loan sale. |
| GET | `/loans/sales/summaries/available` | Loan sale summaries, loans available for sale. Updated daily after `loan_daily_summary` reports. Query: `date` (`YYYY-MM-DD`, default latest), `expand` (`loans`), `loan_program_id`. |
| GET | `/loans/sales/summaries/sold` | Loan sale summaries, loans already sold. Same query params. |

**No offers/prequalification endpoint exists in the Lending API.** Verified:
the Lending index lists no endpoint that returns an offer, a decision, or a
rate for an applicant. Credit decisioning is a jointly-built set of criteria
(§4.1), not a real-time API response. **No interest-config create/list
endpoint** is listed either — interest configs are referenced by ID or created
inline at loan creation; Column's docs say to work with the support team on
interest configuration.

### 7.2 All other API sections — inventory

Each row: section index URL (read 2026-11-28), entry count, entry names.
Paths are not repeated here except where an endpoint page was opened and
showed the path; for full per-endpoint params use the docs pages listed.

| Section | Index URL | Entries | Contents (method + name, as listed by Column) |
|---|---|---|---|
| Entity | https://docs.column.com/api/entity/ | 21 | Objects: Person entity, Business entity. GET List all entities; DELETE Delete an entity (all underlying accounts must be deleted first); GET Get an entity by ID; GET Get additional requirements; POST Submit additional requirements; GET List associated persons; POST Link an associated person; PUT Update associated persons; GET Get entity compliance; GET Get entity evidence; POST Create entity evidence; GET List entity narratives; POST Create an entity narrative; DELETE Delete an entity narrative; POST Create a business entity; PATCH Update a business entity; POST Create a person entity; PATCH Update a person entity; POST Create evidence with file upload. |
| Bank Account | https://docs.column.com/api/bank-account/ | 12 | Objects: Bank account, Bank account overdraft alert, Bank account summary, Activity line item. GET List all bank accounts; POST Create a new bank account; DELETE Delete a bank account ($0 balance required); GET Get a bank account by ID; PATCH Update a bank account; GET List bank account activities; GET Get bank account summary history; POST Add a bank account owner. |
| Account Number | https://docs.column.com/api/account-number/ | 5 | Object: Account number. GET Get an account number; PATCH Update an account number; GET List all account numbers from a bank account; POST Create a new account number. |
| Counterparty | https://docs.column.com/api/counterparty/ | 10 | Objects: Counterparty, Financial institution, IBAN validation. GET List all counterparties; POST Create a counterparty; DELETE Delete a counterparty; GET Get a counterparty by ID; GET Validate an IBAN; GET List financial institutions; GET Get a financial institution — `GET /institutions/{routing_number}` (verified on endpoint page). |
| ACH Transfer | https://docs.column.com/api/ach-transfer/ | 12 | Objects: ACH transfer, ACH return, IAT transfer sub-object. GET List all ACH transfers — `GET /transfers/ach`; POST Create an ACH transfer (required: `currency_code`, `entry_class_code` (`CCD`, `CTX`, `CIE`, `PPD`, `TEL`, `WEB`), `type` (`CREDIT`/`DEBIT`); optional: `amount` (cents; `0` = prenote or zero-dollar remittance), `bank_account_id`, `counterparty_id` / inline `counterparty`, `effective_date` `YYYY-MM-DD`, `hold`, `payment_related_info`, …); GET Get an ACH transfer — `GET /transfers/ach/{ach_transfer_id}`; POST Cancel an ACH transfer — `POST /transfers/ach/{ach_transfer_id}/cancel` (only `INITIATED`/`HOLD`); POST Clear a held ACH transfer — `POST /transfers/ach/{ach_transfer_id}/clear`; GET Get an ACH return; POST Create an ACH return; POST Reverse an ACH transfer; GET List all ACH returns. ACH statuses: `PRE_REVIEW`, `INITIATED`, `HOLD`, `PENDING_SUBMISSION`, `SUBMITTED`, `SETTLED`, `RETURNED`, `COMPLETED`, `CANCELED`, `SCHEDULED`, `PENDING_RETURN`, `RETURN_DISHONORED`, `RETURN_DISHONORED_FUNDS_UNLOCKED`, `RETURN_CONTESTED`, `MANUAL_REVIEW`, `MANUAL_REVIEW_APPROVED`. Outgoing debit funds available opening of business 2nd banking day after effective date; 60-day unauthorised-return window (consumer). |
| Book Transfer | https://docs.column.com/api/book-transfer/ | 7 | Object: Book transfer. GET List all book transfers; POST Create a book transfer; GET Get a book transfer; PATCH Update a book transfer; POST Cancel a book transfer — `POST /transfers/book/{book_transfer_id}/cancel` (must be in `hold` state); POST Clear a book transfer. |
| Check Transfer | https://docs.column.com/api/check-transfer/ | 18 | Objects: Check transfer, Check return, Check lockbox. GET List all check transfers; GET Get a check transfer; GET Get a check preview PDF; POST Create a check return; GET Get check transfer returns; POST Stop a check transfer; POST Deposit a check; POST Capture back of check; POST Capture front of check; POST Issue a check; GET List all check lockboxes; POST Create a check lockbox; DELETE Delete a check lockbox; GET Get a check lockbox; GET List all check returns. |
| International Wire | https://docs.column.com/api/international-wire/ | 18 | Objects: International wire tracking (GPI), International wire transfer, FX quote, FX rate sheet. GET List all international wire transfers; POST Create an international wire transfer (SWIFT); GET Get international wire transfer; POST Create international wire amendment; POST Cancel an outgoing international wire; POST Clear a held international wire transfer; POST Cancel a held international wire transfer; POST Return an incoming international wire; GET Track an international wire transfer; POST Request a foreign exchange quote; GET Get FX rate sheet; GET Get a foreign exchange quote; POST Book a foreign exchange quote; POST Cancel a foreign exchange quote. |
| Wire Transfer | https://docs.column.com/api/wire-transfer/ | 18 | Objects: Wire transfer, Wire drawdown request, Wire return request. GET List all wire transfers; POST Create a wire transfer; GET Get wire transfer; POST Cancel a held outgoing wire transfer; POST Clear a held wire transfer; POST Create a wire return request; POST Reverse an incoming wire transfer; GET List all wire drawdown requests; POST Create a wire drawdown request; GET Get a wire drawdown request; POST Approve a wire drawdown request; GET List all wire return requests; GET Get a wire return request; POST Approve a wire return request; POST Reject a wire return request. Fedwire hours: processed by the Fed 9:00pm ET preceding day – 6:45pm ET Mon–Fri excl. holidays; Column accepts wires 24/7. |
| Realtime Transfer | https://docs.column.com/api/realtime-transfer/ | 19 | Objects: Realtime transfer, Realtime RFP, Realtime return request. GET List all realtime transfers; POST Create a realtime transfer (RTP/FedNow); GET Get a realtime transfer; POST Cancel a held realtime transfer; POST Clear a held realtime transfer; POST Return a realtime transfer; POST Create a realtime return request; GET List all realtime RFPs; POST Create a realtime RFP; GET Get a realtime RFP; PATCH Accept a realtime RFP; PATCH Reject a realtime RFP; GET List all realtime return requests; GET Get a realtime return request by ID; PATCH Accept a realtime return request; PATCH Reject a realtime return request. RFP: incoming RFP arrives as webhook `realtime.incoming_request_for_payment.received`; max expiry 365 days; Column sends outgoing RFPs expiring 1 business day after origination. |
| Transfer | https://docs.column.com/api/transfer/ | 1 | GET List all transfers — `GET /transfers` (unified across types; filters incl. `type` (`ach`, `wire`, `book`, `realtime`, `check`, `swift`), `ach_type`, `amount`, `amount_gt`, `account_number_id`). |
| Simulation | https://docs.column.com/api/simulation/ | 32 | All POST, sandbox-only: Deposit an issued check; Create/Close sandbox card program; Simulate capture; Simulate incremental authorization; Simulate refund; Simulate reversal; Simulate ATM withdrawal; Simulate card authorization; Simulate full financial transaction; Simulate 3DS authentication; Simulate approve provisioning; Simulate token deactivate; Simulate device binding; Simulate token resume; Simulate step-up complete; Simulate step-up retrieve methods; Simulate step-up send passcode — `POST /simulate/issuing/cards/tokens/{card_token_id}/step-up/send-passcode`; Simulate token suspend; Simulate token eligibility check; Complete simulated 3DS challenge; Receive an ACH Credit; Receive an ACH Debit; Receive an international wire; Receive a wire transfer; Receive a wire drawdown request; Receive a wire return request; Settle ACH transfer — `POST /simulate/transfers/ach/settle`; Settle check deposit; Receive a realtime transfer; Receive a realtime RFP; Settle wire transfer. |
| Events | https://docs.column.com/api/events/ | 4 | Object: Event (snapshot of a data object at a point in time, created on each state change). GET List all events; GET Get an event; GET List all webhook events. |
| Webhooks | https://docs.column.com/api/webhooks/ | 9 | Object: Webhook. GET List all webhook deliveries; GET List webhook deliveries by event; GET List all webhook endpoints; POST Create a webhook endpoint; DELETE Delete a webhook endpoint; GET Get a webhook endpoint; PATCH Update a webhook endpoint; POST Verify a webhook endpoint — `POST /webhook-endpoints/{webhook_endpoint_id}/verify` (body: `event_type` required). Webhooks carry a `Column-Signature` header for validation. |
| Reporting | https://docs.column.com/api/reporting/ | 5 | Object: Settlement report. GET List all settlement reports; POST Schedule a settlement report; GET Get a settlement report by ID; GET Get a customized bank account statement. |
| Card Program | https://docs.column.com/api/card-program/ | 10 | Objects: Card program, Card template, Card program fee. GET List card programs; GET Get card program by ID; PATCH Update card program; GET List card templates; GET List card program fees; DELETE Delete card program fee; PUT Set card program fee — `PUT /issuing/card-programs/{card_program_id}/fees/{fee_type}` (per Card Fees guide). |
| Card Account | https://docs.column.com/api/card-account/ | 8 | Object: Card account. GET List card accounts; POST Create card account — `POST /issuing/card-accounts` (required: `card_program_id`; optional: `bank_account_id` debit only, `card_authorization_policy_id`, `loan_id` — for `cardholder_secured` the loan must be `type=secured`); GET Get card account by ID; PATCH Update card account; PATCH Close card account; PATCH Reinstate card account; PATCH Suspend card account. |
| Card | https://docs.column.com/api/card/ | 16 | Objects: Card, Manufacturing details, Shipping details. GET List cards; POST Create card — `POST /issuing/cards`; GET Get card; PATCH Update card; PATCH Activate card; PATCH Deactivate card (cannot be undone); PATCH Pause card; DELETE Delete card PIN; PATCH Update card PIN; POST Unblock card PIN; PATCH Renew card; PATCH Replace card; POST Create card reveal token — `POST /issuing/cards/:card_id/reveal-tokens` (per Card Sandbox Simulation guide). |
| Card Authorization Policy | https://docs.column.com/api/card-authorization-policy/ | 11 | Objects: Card authorization policy summary, Card authorization policy version, Card spend policy, Card authorization policy config. GET List card authorization policies; POST Create card authorization policy — `POST /issuing/card-authorization-policies`; GET List card authorization policy versions; POST Create card authorization policy version — `POST /issuing/card-authorization-policy-versions`; DELETE Delete card authorization policy version; GET Get card authorization policy version; PATCH Update card authorization policy version. |
| Card Transaction | https://docs.column.com/api/card-transaction/ | 5 | Objects: Card transaction, Card transaction event, Card transaction webhook payload. GET List card transactions; GET Get card transaction by ID. |
| Card Dispute | https://docs.column.com/api/card-dispute/ | 14 | Objects: Card dispute, Card dispute webhook payload. POST Check card dispute eligibility; GET List card disputes; POST Create card dispute; GET Get card dispute by ID; POST Close card dispute; POST Add card dispute evidence; DELETE Remove card dispute provisional credit; POST Issue card dispute provisional credit; POST Respond to card dispute; POST Submit card dispute; POST Upload card dispute document (multipart/form-data); GET Get card dispute document. |
| Card Token | https://docs.column.com/api/card-token/ | 8 | Objects: Card token, Provisioning decisioning details, Send passcode webhook payload. GET List card tokens; GET Get card token by ID; PATCH Activate card token; PATCH Deactivate card token (cannot be undone); PATCH Pause card token. |
| Card Real-Time Decisioning | https://docs.column.com/api/card-real-time-decisioning/ | 7 objects, 0 endpoints | Objects only (webhook-driven, no REST endpoints listed): Real-time decision request, Real-time decision response (must be returned within **3 seconds**), 3DS authentication decision request, 3DS authentication decision response (within **1 second**), 3DS attempt, 3DS OTP generated webhook payload, 3DS data-only authentication. Subscribe a dedicated endpoint to `decision.issuing.card_transaction` (and `decision.issuing.card_authentication` for 3DS); decisions: `approve`, `decline`, `partially_approve`; Column waits 3 seconds total. |
| Documents | https://docs.column.com/api/documents/ (found via search, not in API index) | — | Object: Document — pointer to documents created/stored on Column: KYC/KYB uploads, or Column-generated reports. Endpoints not enumerated in this sweep — unverified. |

**Total counted in this sweep:** 24 API sections; ~300 entries (objects +
endpoints) across them; Lending 31, Entity 21, Simulation 32, Realtime 19,
Wire 18, Check 18, Intl Wire 18, Card 16, Card Dispute 14, Bank Account 12,
ACH 12, Card Auth Policy 11, Counterparty 10, Card Program 10, Webhooks 9,
Card Account 8, Card Token 8, Book 7, Card RT Decisioning 7, Reporting 5,
Account Number 5, Card Transaction 5, Events 4, Transfer 1.
(Counts are from Column's own section index pages as fetched 2026-11-28.)

### 7.3 Entities — the KYC/KYB data model (needed before any loan)

- An entity is a person or organisation with separate legal rights; parent of
  bank accounts and loans. **No account or loan without an entity first.**
- **Person entity** (`POST /entities/person` — path as shown in docs URL
  structure; endpoint page title verified, path line not quoted here):
  required by default: `first_name`, `last_name`, `date_of_birth`
  (`YYYY-MM-DD`), `address` (city + country_code + line_1 required; postal
  code/state optional). At least one ID: `ssn`, `passport`,
  `drivers_license`, or `national_id`. Optional: `email`, `phone_number`
  (E.164), `country_of_citizenship`, `employment_status`, `occupation`,
  `role`, `income` (array, pre-tax annual), `source_of_income`,
  `purpose_of_account`, `expected_payment_rails` (`ach`, `wire`, `swift`,
  `check`, `rtp`, `card_spend`), `pep_status` (`not_checked`, `no`, `yes`,
  `potential`), `is_high_risk`, `makes_international_payments`, `is_root`,
  `collected_at` (RFC3339 timestamps per field).
- **Business entity:** `business_name`, `ein` or `registration_id` (one
  required), `address`, `legal_type` (`llc`, `corporation`,
  `sole-proprietorship`, `limited-partnership`, `general-partnership`,
  `trust`, `revocable_trust`, `irrevocable_trust`, `non-profit`,
  `professional-association`, `government`, `other`, `pic-piv`, `spv`),
  `date_of_incorporation`/`year_of_incorporation`, `country/state_of_incorporation`,
  `dba_name`, `countries_of_operation`, `source_of_funds`,
  `end_customer_type`, `description` (root only), `account_usage` (root only).
- **Associated persons:** link person entities to a business with roles
  `control_person`, `beneficial_owner`, `account_opener`, `grantor`,
  `trustee`, `beneficiary`, `card_holder`; `ownership_percentage` 0–100.
- **Verification statuses:** `UNVERIFIED`, `PENDING`, `MANUAL_REVIEW`,
  `VERIFIED`, `DENIED`. `Get entity compliance` shows which required fields
  are missing/complete/pending; entities must have all required fields to be
  fully compliant and are subject to restrictions if not.
- **Evidence:** submit third-party KYC verification evidence, or upload a
  file directly in a single request; narratives (free-form reviewer notes) can
  be appended/deleted.
- **Consumer vs business products:** consumer products (personal accounts /
  personal loans) require person entities as primary owner; business products
  require business entities + associated persons. One person entity can serve
  both roles.
- **Requirements are programme-specific:** Column works with you to define
  which entity fields are mandatory vs optional, based on products and
  customer type; your Column team configures them for your platform.

### 7.4 Webhooks & events

- Events are generated on every state change; some result in webhooks. The
  event that you yourself initiate (e.g. `POST /transfers/ach` creating an
  `ach_transfer_initiated` event) fires **no** webhook; every subsequent state
  transition records an event and a webhook. Use the Events API to reconcile.
- Webhook endpoints are managed via the Webhooks API; verify with a test
  event; `Column-Signature` header validates origin.
- Third-party count (unverified): 175 event types across ACH (22), check (39),
  realtime (31), wire (29), SWIFT (23), loan (14), reporting (10), book (5).
  Loan-family events were not individually enumerated in this sweep — the
  Events API "List all webhook events" endpoint is the authoritative list;
  pull it before building.

## 8. What this means for Notabank (JaD)

Checklist of what JaD must have before a first real loan — all from Column's
own requirements above:

- [ ] JaD LLC formed, with organisational documents, >20% owners, controllers
- [ ] Existing customers / audience for the product (Column expects
      distribution first)
- [ ] Business plan + historical/forecast financials, liabilities, capital
      history
- [ ] Governance, internal controls, compliance role, training programme
- [ ] BSA/AML + CIP + OFAC policies; KYC/KYB process (own or vendor) that
      Column reviews/approves
- [ ] Underwriting model: variables, data sources, policies — jointly built
      with Column; model development + monitoring
- [ ] Application flow + disclosures + UI/UX mapped end-to-end with Column
- [ ] Servicing + collections plan (in-house or named third party)
- [ ] Vendor list for the whole loan lifecycle
- [ ] Audit plan (compliance, SSAE/SOC, BSA/AML, financial)
- [ ] IT/infosec: infrastructure, data safeguarding, redundancy, third-party
      security audits/testing
- [ ] Marketing approval process + materials; lead-gen providers named
- [ ] Terms & Conditions for borrowers; Electronic Communications Agreement;
      Deposit Account Agreement (for the borrower accounts)
- [ ] Data Safeguarding Checklist + Privacy Policy; litigation/government
      inquiry disclosure
- [ ] Program Management Agreement signed; loan programme created by Column
      (programme ID, default interest config, retained/auto-sell/seasoning
      settings, collection + purchase-funding account numbers)
- [ ] Root Entity verified; Program Reserve funded (amount negotiated;
      must exceed rolling 60-day ACH debit volume)
- [ ] Funding route decided: Column retention vs forward flow vs Day 1 Line
      vs own balance sheet (warehouse $5m sweet spot is out of reach at start)
- [ ] Legal advice on: state/federal lending compliance, TILA/Reg Z
      disclosures, FCRA (credit pulls), ECOA/adverse action, UDAAP, state
      rate caps (Column as national bank exports rates, but the programme
      structure and marketing must still be reviewed), debt-collection rules,
      credit reporting (furnishing to bureaus is not described anywhere in
      Column's docs — confirm who furnishes)
- [ ] Sandbox build first: entities → accounts → loans → disbursements →
      payments → sales, plus webhooks, reporting, and the `/simulate/*` flows

Open product questions Column's docs do not answer (ask Column / counsel):

1. Minimum loan size, minimum programme volume, minimum reserve — none published.
2. Programme fees / platform fees / usage fees — none published (Regional
   Management pays "monthly platform and usage fees" — amounts not disclosed).
3. Who furnishes to credit bureaus, and who handles borrower disputes under
   FCRA/Reg Z — not described in the docs read.
4. Adverse-action / decline notices — whose letterhead, whose process.
5. Error/rate-limit/idempotency behaviour of the API — not in Column's docs
   found in this sweep.
6. Timeline from first contact to live programme — not published anywhere.
7. Whether a first-time, no-track-record consumer programme for small
   personal loans ($5k) is in appetite at all — the Day 1 Line page suggests
   first loans are supportable, but that is marketing copy, not an approval.

## 9. NOT published / NOT found / unverified — say it plainly

| Item | Status 2026-11-28 |
|---|---|
| Public offers / prequalification endpoint | **Does not exist** in the Lending API (verified from the full index). |
| Lending-partner email | **None published.** Intake is the contact form only. |
| Public pricing / fee schedule | **None found** on column.com or docs.column.com. Third-party "$0.50/transaction" is unverified. |
| Minimums (loan size, volume, reserve $) | **None published.** |
| Programme timeline (contact → live) | **None published.** |
| API errors, rate limits, idempotency | **Partially resolved 2026-11-28 — see §10.** Idempotency + error body shape confirmed in Column's own OpenAPI spec (v1.4). Rate limits still **not documented** anywhere in Column's docs/spec; no 429 in the spec. |
| No-code / dashboard loan origination | **None.** Loans are API-only; the dashboard is for management, not origination. |
| column.com homepage (full text) | **Read in full 2026-11-28 18:11 UTC — see §10.** 429 cleared. |
| https://column.com/contact/ form fields (live) | **Verified live 2026-11-28** (see §3). Form not submitted. |
| https://column.com/debt-financing/ (full text) | **Read in full 2026-11-28 18:12 UTC — see §10.** 429 cleared. |
| https://docs.column.com/guides/kyc-kyb (full text) | **Read in full 2026-11-28 18:12 UTC — see §10.** 429 cleared. |
| https://docs.column.com/guides/card-programs (full text) | Direct open **rate-limited (429)**; full text already read in an earlier search result, summarised in §6.4. |
| Guides not opened individually: Sandbox and Testing, Reporting, Roles & Permissions, API Key Safety, Bank Statements, Intro to Card Issuing, Book Transfers and Holds, Overdrafts, Two-Legged Transactions | Listed on https://docs.column.com/guides/; contents not verified in this sweep. API Key Safety was partially covered via search (permissions, transfer approvals, dashboard-only actions). |
| Per-endpoint paths for list endpoints (loans, disbursements, payments, sales) and PATCH Update a loan | **VERIFIED against OpenAPI v1.4, 2026-11-28 — see §10.** PATCH `/loans/{loan_id}` exists (`LendingLoan_UpdateLoan`). |
| Documents API endpoints | Found via search only; not enumerated. |
| OCC charter no. / FDIC certificate no. | From Wikipedia/third-party sources, not from Column pages read. Verify against Column's legal pages / FDIC BankFind before citing. |
| OpenAPI spec contents | **Read 2026-11-28 18:07 UTC — see §10.** Live spec is OpenAPI 3.0.3, version **1.4**, server `https://api.column.com/`, BasicAuth. |
| 175 webhook event types; 306 docs pages | Third-party report card (peterlohmann.com, Nov 2026); not counted from Column directly. |
| Column asset size, headcount, volume claims ("trillions per year", "fifth-largest payments originator") | Homepage read 2026-11-28 states **$4.5T+ annual transaction volume** directly (Column-published marketing figure, see §10). Still marketing, not audited — but no longer third-party-only. |

## 10. Verification addendum — 2026-11-28 18:07–18:12 UTC (OpenAPI v1.4 + re-fetched pages)

Added after the first sweep, closing the two gaps flagged in the side-chat
delivery: the OpenAPI spec was never downloaded, and three pages were
snippet-only after Column rate-limited the sweep (429). Both are closed
below. Nothing here submits the contact form or creates an account.

### 10.1 OpenAPI spec — read live

Source: https://docs.column.com/openapi.json (linked from
https://docs.column.com/ as "OpenAPI spec" / JSON), read 2026-11-28
18:07 UTC. OpenAPI 3.0.3, `info.version` **1.4** (the third-party report
card cited v1.3, Aug 2026 — the live spec has moved on), server
`https://api.column.com/`, auth BasicAuth. 24,099 lines as fetched.

### 10.2 Lending endpoints — all verified against the spec

Base: `https://api.column.com`. Every endpoint below was read in the
spec itself (method + path + operationId), not inferred from the docs
index. This replaces the "paths not asserted" flag in §9.

| Method + path | Operation | Notes |
|---|---|---|
| `GET /loans` | `LendingLoan_ListLoans` | Filters: `created.gt/gte/lt/lte`, `ending_before`, `entity_id`, `limit` 1–100 (default 10), `loan_program_id`, `starting_after`, `status`, `type` (`unsecured` / `secured`) |
| `POST /loans` | `LendingLoan_CreateLoan` | `Idempotency-Key` header; body `CreateLoanRequest`; returns `Loan` |
| `GET /loans/{loan_id}` | `LendingLoan_GetLoan` | |
| `PATCH /loans/{loan_id}` | `LendingLoan_UpdateLoan` | Body `UpdateLoanRequest` — **this is the PATCH the first sweep could not assert; it exists** |
| `GET /loans/{loan_id}/history` | `LendingLoan_GetLoanHistory` | Daily summary history |
| `POST /loans/{loan_id}/apply_collateral` | `LendingPayments_ApplyLoanCollateral` | Applies locked collateral to principal of a secured loan; returns `LoanPayment` |
| `POST /loans/{loan_id}/sales` | `LendingSale_CreateSale` | Body `CreateLoanSaleRequest` (`amount` or `percentage`, not both) |
| `GET /loans/disbursements` | `LendingDisbursements_ListDisbursements` | Filters: `bank_account_id`, `created.*`, `ending_before`, `limit`, `loan_id`, `starting_after` |
| `POST /loans/disbursements` | `LendingDisbursements_CreateDisbursement` | `Idempotency-Key`; body `CreateDisbursementRequest` |
| `GET /loans/disbursements/{loan_disbursement_id}` | `LendingDisbursements_GetDisbursement` | |
| `POST /loans/disbursements/{id}/cancel` | — | Cancel a disbursement |
| `POST /loans/disbursements/{id}/clear` | — | Release a held (`hold`) disbursement |
| `GET /loans/payments` | `LendingPayments_ListLoanPayments` | Filters: `bank_account_id`, `created.*`, `ending_before`, `limit`, `loan_id`, `starting_after` |
| `POST /loans/payments` | `LendingPayments_CreateLoanPayment` | `Idempotency-Key`; body `CreateLoanPaymentRequest` |
| `GET /loans/payments/{loan_payment_id}` | `LendingPayments_GetLoanPayment` | |
| `POST /loans/payments/{loan_payment_id}/return` | `LendingPayments_ReturnLoanPayment` | |
| `GET /loans/programs` | `LendingLoan_ListLoanPrograms` | No query params — all platform programs returned |
| `GET /loans/programs/{loan_program_id}` | `LendingLoan_GetLoanProgram` | |
| `PATCH /loans/programs/{loan_program_id}` | `LendingLoan_UpdateLoanProgram` | Spec itself: "It's unlikely that you will need to update a loan program. Please work with your Column team / Solution Engineer to update a loan program." |
| `GET /loans/sales` | `LendingSale_ListSales` | Filters: `created.*`, `ending_before`, `limit`, `loan_id`, `starting_after` |
| `GET /loans/sales/{loan_sale_id}` | `LendingSale_GetSale` | |
| `GET /loans/sales/summaries/available` | `LendingSale_GetDailyLoansAvailableForSale` | `date` (YYYY-MM-DD, else latest report), `expand=loans`; data updated daily after `loan_daily_summary` reports |
| `GET /loans/sales/summaries/sold` | `LendingSale_GetDailySoldLoans` | Same params as available |

### 10.3 `CreateLoanRequest` — required fields (the $5k call, nailed down)

From `#/components/schemas/CreateLoanRequest` in the spec. **Required:
`entity_id`, `max_principal_balance`, `currency`, `is_revolving`.**
`maturity_date` is required if the loan is **not** revolving.
`type` defaults to `unsecured`. `interest_config_id` **or** inline
`interest_config` (one, not both); neither → the loan program's default
interest config. `loan_program_id` optional → platform default program.
`max_principal_balance` is in cents and acts as a credit limit —
disbursements fail if principal would exceed it. So the $5k loan is:

```
POST https://api.column.com/loans
{ "entity_id": "<borrower entity>", "max_principal_balance": 500000,
  "currency": "USD", "is_revolving": false, "maturity_date": "YYYY-MM-DD" }
POST https://api.column.com/loans/disbursements
{ "amount": 500000, "currency": "USD", "loan_id": "<loan_id>",
  "bank_account_id": "<borrower Column bank account>" }
```

Optional knobs worth knowing before coding: `allow_overpayment`
(blocks payments that would drive principal below $0 if false),
`auto_sell`, `retained_by_column` (retained loans can't be purchased by
your platform), `seasoning_days` / `is_business_seasoning_days`,
`collateral_bank_account_id` (secured loans only — see §10.5).

### 10.4 Idempotency + errors — what Column itself documents

- **Idempotency: confirmed in Column's own spec.** `Idempotency-Key`
  header on every lending POST (loans, disbursements, payments, sales,
  apply_collateral). Max 255 chars, case-sensitive, ASCII printable
  only (codes 32–126); "Column reserves the right to expire idempotency
  keys after 30 days." The spec marks it `required: false` — send one
  anyway on every money-moving call. This upgrades the third-party
  "double-send protection proven live" claim to Column-documented.
- **Errors: body shape confirmed.** Every lending endpoint lists only
  `200` / `400` / `401` / `404`, all errors `$ref`
  `#/components/responses/ErrorResponse` = `{code: integer, message:
  string, type: string}`. Your code reads the body's `code`, not just
  the HTTP status — consistent with, but now verified independently of,
  the third-party criticism.
- **Rate limits: still not documented.** Full-text search of the spec
  for "rate limit" returned nothing; no `429` appears in any endpoint's
  responses. Column's docs also have no rate-limit page (checked in the
  first sweep). Do not build retry/backoff logic assuming a documented
  429 — ask Column, or observe sandbox behaviour, before deciding.

### 10.5 Cross-check against the Notabank product plan (Loke, 2026-11-28)

Recorded in repo `SOURCE_OF_TRUTH.md` §2/§7 + `TODO.md`, commit
71d40ae, synced to vivo. Two plan points check out against the spec,
one needs a Column question:

- **Disbursement flow — matches the spec.** Plan: disbursement lands
  in the borrower's Column bank account, then the borrower pays JaD
  via ACH/wire. Spec: `POST /loans/disbursements` takes
  `bank_account_id` **or** `account_number_id`; ACH and wire are
  standard Column transfer endpoints. No contradiction.
- **Loans default unsecured — matches the spec.** Plan says loans
  default to unsecured; spec: `CreateLoanRequest.type` defaults to
  `unsecured`. Secured-against-hardware is undecided in the plan.
- **Flag — secured model may not fit hardware.** The spec's secured
  loan is collateralised by a **bank account**
  (`collateral_bank_account_id` — "The bank account that collateralizes
  a secured loan"), i.e. cash in an account, and `apply_collateral`
  applies *locked collateral* to principal. Nothing in the spec
  describes a physical device as collateral. If Notabank wants loans
  secured against the hardware itself, ask Column whether that maps to
  their secured-loan model at all — do not assume it does. Repossession
  process is still an open plan question either way.

### 10.6 Pages re-fetched in full (429 cleared)

- **https://column.com/** — full text read 2026-11-28 18:11 UTC.
  Title now "The platform bank built for scale". "Move, hold, and lend
  the dollar at scale." "The only nationally chartered bank designed to
  help you build and fund new financial products." Stats, Column's own
  words: **$4.5T+ annual transaction volume**, **99.999% uptime**,
  **No. 1 issuer of real-time payments in the US**, **$100B+
  international payments processed annually**. Lending section: "Expand
  your program nationally with credit origination, warehouse, and
  forward flow facilities. Grow originations faster with dedicated
  Column funding from day one." Live curl example confirms
  `POST /loans` form-encoded with `is_revolving=true`,
  `maturity_date`, `max_principal_balance=75000000`.
- **https://column.com/debt-financing/** — full text read 2026-11-28
  18:12 UTC. Matches the snippets, plus: "Fund same-day" (reduce
  working capital needs with integrations that can fund as frequently
  as same day). Day 1 Line: "We can support your very first loan. Get
  a commitment fast to launch your lending program." Warehouse:
  committed, typically non-recourse, competitive rates, custom terms —
  for established track record + meaningful outstanding balance. Page
  carries an "Announcing four new products" banner; the infrastructure
  list now also names stablecoins, global banking and multicurrency —
  outside this sweep's scope, noted only.
- **https://docs.column.com/guides/kyc-kyb** — full text read
  2026-11-28 18:12 UTC. "Column customers are responsible for
  conducting KYC/KYB processes for entity identity verification. You
  must verify every entity in your platform before any bank accounts,
  loans, or transfers are created for them. Column will conduct
  periodic due diligence on your KYC/KYB processes based on compliance
  policies agreed upon together." Minimums: BSA/AML, Customer
  Identification Program, OFAC checks (Column can help draft the
  policies); an overview of customer application/onboarding; KYB on
  your own business by Column.

### 10.7 What is still unverified after this addendum

- Rate limits / 429 behaviour (see §10.4) — not in Column's docs or
  spec; needs a Column answer or sandbox observation.
- `https://docs.column.com/guides/card-programs` full text — still
  only the earlier search-result text, summarised in §6.4.
- Documents API endpoints — found via search only, not enumerated
  against the spec (spec does contain a Documents section; not checked
  in this addendum).
- OCC charter / FDIC certificate numbers — still third-party only.
- The 175 webhook event types / 306 docs pages counts — still
  third-party counts, not re-counted from Column directly.

## 11. Sources — every page used, checked 2026-11-28

### column.com (marketing + legal)

- https://column.com/ (homepage — read in full 2026-11-28 18:11 UTC; see §10.6)
- https://column.com/loan-origination (read)
- https://column.com/debt-financing/ (read in full 2026-11-28 18:12 UTC; see §10.6)
- https://column.com/card-issuing/ (snippet only)
- https://column.com/card-programs/ (snippet only)
- https://column.com/blog/credit-at-column/ (snippet only; published 2025-10-03)
- https://column.com/legal/privacy-notice (snippet only; last updated 2025-05-02)
- https://column.com/legal/california-consumer-privacy-policy (snippet only; 2025-05-02)
- https://column.com/legal/api-terms-of-service (snippet only)
- https://column.com/legal/notice-to-recruiters-and-staffing-agencies (snippet only)
- https://column.com/contact/ (read live 2026-11-28 — full field list in §3; form not submitted)
- https://dashboard.column.com/register and https://dashboard.column.com/login (from third-party listing + docs; not visited)

### docs.column.com — guides (read unless noted)

- https://docs.column.com/ (docs home — read)
- https://docs.column.com/guides/ (guides index — read)
- https://docs.column.com/guides/loan-origination (read)
- https://docs.column.com/guides/going-live (read)
- https://docs.column.com/guides/getting-started (read)
- https://docs.column.com/guides/bank-accounts (read)
- https://docs.column.com/guides/payment-origination (read)
- https://docs.column.com/guides/card-programs (search text read; direct open rate-limited)
- https://docs.column.com/guides/kyc-kyb (read in full 2026-11-28 18:12 UTC; see §10.6)
- https://docs.column.com/guides/reporting (snippet only)
- https://docs.column.com/guides/statements (snippet only)
- https://docs.column.com/working-with-the-api/authentication/ (read)
- https://docs.column.com/guides/api-key-security/ (snippet only)
- https://docs.column.com/lending/ (loan concepts — read)
- https://docs.column.com/lending/payment/ (snippet only)
- https://docs.column.com/entities/ and https://docs.column.com/entities/managing-entities/ and https://docs.column.com/data-models/entity (snippets only)
- https://docs.column.com/data-models/events-and-webhooks/ (snippet only)
- https://docs.column.com/ach/notifications-and-states, https://docs.column.com/wire, https://docs.column.com/wire/wire-drawdown-requests/, https://docs.column.com/realtime/request-for-payment/ (snippets only)
- https://docs.column.com/card-issuing/card-real-time-decisioning/, https://docs.column.com/card-issuing/card-sandbox-simulation, https://docs.column.com/card-issuing/card-fees/ (snippets only)

### docs.column.com — API reference (section indexes read 2026-11-28)

- https://docs.column.com/api/ (index — read; 24 sections)
- https://docs.column.com/openapi.json — OpenAPI 3.0.3, version **1.4**, read 2026-11-28 18:07 UTC; all lending paths + `CreateLoanRequest` + error shape verified — see §10.
- https://docs.column.com/api/lending/ (read; all 31 entries opened individually — see §7.1 for per-endpoint URLs, all under https://docs.column.com/api/lending/<slug>/)
- https://docs.column.com/api/entity/ (read)
- https://docs.column.com/api/bank-account/ (read)
- https://docs.column.com/api/account-number/ (read)
- https://docs.column.com/api/counterparty/ (read)
- https://docs.column.com/api/ach-transfer/ (read; plus endpoint pages: create/list/get/clear/cancel/settle)
- https://docs.column.com/api/book-transfer/ (read)
- https://docs.column.com/api/check-transfer/ (read)
- https://docs.column.com/api/international-wire/ (read)
- https://docs.column.com/api/wire-transfer/ (read)
- https://docs.column.com/api/realtime-transfer/ (read)
- https://docs.column.com/api/transfer/ (read)
- https://docs.column.com/api/simulation/ (read)
- https://docs.column.com/api/events/ (read)
- https://docs.column.com/api/webhooks/ (read; plus verify endpoint page)
- https://docs.column.com/api/reporting/ (read)
- https://docs.column.com/api/card-program/ (read)
- https://docs.column.com/api/card-account/ (read)
- https://docs.column.com/api/card/ (read)
- https://docs.column.com/api/card-authorization-policy/ (read)
- https://docs.column.com/api/card-transaction/ (read)
- https://docs.column.com/api/card-dispute/ (read)
- https://docs.column.com/api/card-token/ (read)
- https://docs.column.com/api/card-real-time-decisioning/ (read)
- https://docs.column.com/api/documents/ (search only)
- https://docs.column.com/api/entity/create-a-person-entity/ (search text — params in §7.3)

### Third-party (not Column; used only where labelled)

- https://supergood.ai/api-report-card/column — "306 public pages, no signup wall"; sandbox keys instant; OpenAPI v1.3 Aug 2026 (live spec is now v1.4 — see §10.1).
- https://www.peterlohmann.com/api-grader/column — idempotency proven live; error-status and no-pinned-version criticisms; 175 event types.
- https://www.verticalfintech.com/listings/column — intake URLs, product surface list, homepage H1.
- https://wiki.private.law/en/column-bank — OCC 24626 / FDIC 58224; B2B-only; anchor programmes.
- https://en.wikipedia.org/wiki/Column_N.A. — charter, HQ, customers, launch history.
- https://www.stocktitan.net/sec-filings/RM/8-k-regional-management-corp-reports-material-event-95ea5fb3ec24.html — Regional Management PMA terms (2026-03-02).
- https://stablecoininsider.org/how-to-enable-column-na-stablecoin-rails-for-usdc-and-usdt/ — stablecoin rails (not relevant to Notabank lending; noted only that the surface exists).

### Prior JaD research (internal, not re-verified live in this sweep)

- Prosper vs Column comparison and partner-inquiry drafts, 2026-11-12/13:
  Column intake form fields; "no public offers/prequal endpoint (checked live
  2026-11-13 UTC)"; readiness gaps (no customers/audience yet; no diligence
  pack; no compliance programme). Consistent with everything found live
  2026-11-28.

---

*End of research + verification addendum (§10, 2026-11-28 18:07–18:12 UTC).
§10.7 items are now resolved in §12 below. Synced to vivo and the public
repo in commit cc38176. Do not submit the contact form or create accounts
until Loke says so.*

## 12. Verification addendum 2 — 2026-11-28

Added after §10, closing the remaining §10.7 gaps: rate limits, Documents
endpoints, card-programs full text. (Numbered §12 because §11 is already
Sources.) Sources: the live OpenAPI spec at
https://docs.column.com/openapi.json, re-fetched 2026-11-28, and
https://docs.column.com/guides/card-programs, read in full 2026-11-28
22:41 UTC. Nothing here submits the contact form, creates an account, or
calls the API. The bank is Column Bank (legal name Column National
Association, Column N.A.) — that name is used throughout this addendum.

### 12.1 OpenAPI spec — re-read

Spec re-fetched 2026-11-28: OpenAPI 3.0.3, `info.version` still **1.4**,
server `https://api.column.com/`, auth BasicAuth. **203 paths, 255
operations** as fetched (1,222,266 bytes). No version change since §10.

### 12.2 Rate limits — closed as confirmed-absent, not as documented

Full-text search of the re-fetched spec, 2026-11-28:

- Occurrences of `429`: **0**. No endpoint lists a 429 response.
- Occurrences of "rate limit" (case-insensitive): **0**.
- Occurrences of "throttl" (case-insensitive): **0**.
- Every endpoint lists only `200` / `400` / `401` / `404`, all errors
  `#/components/responses/ErrorResponse` = `{code: integer, message:
  string, type: string}` (see §10.4).

So Column Bank's own spec and docs document **no** rate limit and **no**
429 behaviour at all. This closes the §10.7 gap in the only way the
evidence allows: the limit is undocumented, not merely unverified.
Consequences for the build:

- Do not write retry/backoff logic that assumes a documented 429, a
  `Retry-After` header, or a published requests-per-second cap. None
  exists in Column Bank's own material.
- The 429s hit during the first sweep were on **docs.column.com** (the
  documentation website), not on `api.column.com`. Website rate-limiting
  says nothing about API rate-limiting.
- What the API actually does under load is still unknown. It needs a
  Column Bank answer, or sandbox observation — observe what happens in
  sandbox under burst traffic before deciding retry policy. Record the
  observation in the sandbox client notes when it exists; do not invent
  a limit.
- `Idempotency-Key` is present on 29 POST operations in the spec
  (counted 2026-11-28). It is the documented protection against
  double-sends; use it on every money-moving call.

### 12.3 Documents API — closed, verified against the spec

The spec contains a Documents section. Endpoints, read in the spec
2026-11-28:

| Method + path | Operation | Notes |
|---|---|---|
| `GET /documents` | `Documents_ListDocuments` | Filters: `created.gt/gte/lt/lte`, `description`, `ending_before`, `file_name`, `limit`, `starting_after`, `tag`, `type`. Responses 200/400/401/404. |
| `POST /documents` | `Documents_UploadRegularDocument` | `Idempotency-Key` header. `Content-Type: multipart/form-data` — file plus metadata. `type` cannot be `card_dispute_evidence` (that goes to the card-dispute endpoint below). Responses 200/400/401/404. |
| `GET /documents/{document_id}` | `Documents_GetDocument` | Retrieves details of an existing document. Responses 200/400/401/404. |
| `POST /issuing/card-disputes/documents` | `Cards_UploadCardDisputeDocument` | `Idempotency-Key`. Card dispute evidence only. |
| `GET /issuing/card-disputes/documents/{document_id}` | `Cards_GetCardDisputeDocument` | Optional `content_disposition` param. |

Document object (spec schema `Document`, required fields):
`id`, `created_at`, `updated_at`, `type`, `description`, `tag`, `size`,
`checksum`, `url`.

Docs page https://docs.column.com/api/documents/ (read 2026-11-28)
confirms the object in Column Bank's own words: "A pointer to documents
created or stored on Column Bank — either KYC/KYB uploads or Column
Bank-generated reports." (Wording adjusted to the project's naming
rule; the docs page says "Column" in both places.)

Relevance to Notabank: this is the endpoint family for KYC/KYB evidence
uploads (identity documents submitted as part of entity verification)
and for retrieving Column Bank-generated reports (statements, settlement
reports — see §6.4 Reporting). The borrower flow (docs/borrower-flow.md)
uses it at the ID-verification step; the diligence pack
(docs/diligence-pack-inventory.md) needs a document-retention answer
for it.

### 12.4 Card-programs guide — closed, read in full

Source: https://docs.column.com/guides/card-programs, read in full
2026-11-28 22:41 UTC (192 lines as fetched). What it says, in substance:

- Column Bank acts as BIN sponsor and optionally issuer processor, on
  Visa, Mastercard and Discover. Column Bank owns the BIN; the partner
  operates as an agent of the bank under a Program Management Agreement.
- For credit/charge cards, Column Bank originates the credit and the
  receivables sit on loans — one loan object per consumer/business
  entity, same lending objects as §7.1.
- Program manager responsibilities: integrate to approve/decline
  authorisations (Visa 10-second standard, some processors 2 seconds);
  bears programme losses including network fees and fraud.
- Compliance list mirrors the lending guides: KYB, Electronic
  Communications Agreement, Deposit Account Agreement, BSA/AML + CIP +
  OFAC (Column Bank can help draft the policies), customer
  application/onboarding overview, proposed Terms of Use, rewards terms,
  ACH risk validation, Data Safeguarding Checklist + Privacy Policy,
  governmental issues/litigation disclosure, marketing guidelines and
  reviews, vendor management policy + vendor list, fraud monitoring /
  complaints / disputes process, card production/fulfilment, customer
  support, consumer bank account policies (Truth in Savings, EFTA,
  Expedited Funds Availability, Error Resolution), periodic statements
  and dispute intake.
- Financial due diligence for a reduced programme reserve: company
  overview, compliance team overview, most recent financial statements,
  all on/off balance sheet liabilities.
- Timeline: custom cards typically **90–120 days** inclusive of card
  design, settlement structuring, BIN implementation and activations.
  This is a **card** timeline, not a lending timeline — do not quote it
  as the timeline for a lending programme. No lending-programme timeline
  is published anywhere.
- Implementation: root entity KYC/KYB, Program Reserve + Overdraft
  Reserve (automatic), settlement account, one entity + bank account per
  customer, one loan object per customer (credit only). Flow of funds
  differs debit vs credit; for credit, a loan payment is made by
  issuing an ACH debit from the user's bank account, then paying the
  loan from that account once the debit settles — the same pattern the
  borrower flow uses for instalment payments.

Relevance to Notabank: Notabank does not need a card programme. The
guide is useful as the parallel programme template — the same PMA,
the same compliance family, the same reserve mechanics — and as a
second source for the reserve and flow-of-funds rules. Nothing in it
changes the lending findings in §4–§5.

### 12.5 OCC charter / FDIC certificate — upgraded, still not directly queried

FDIC certificate **58224** and OCC charter **24626** are now corroborated
across multiple independent sources that cite FDIC BankFind Suite records
directly (checked 2026-11-28):

- Wikipedia, "Column N.A.", footnotes: "FDIC certificate 58224; OCC
  charter 24626", citing "Column National Association – Certificate
  #58224", FDIC BankFind Suite.
- wiki.private.law, quoting the FDIC BankFind Institutions API record
  verbatim: `58224, "CHRTAGNT":"OCC", "ID":"58224", "NAME":"Column
  National Association", "REGAGNT":"OCC"`, record checked 2026-11-13.
- bankregreports.com / visbanking.com call-report pages: FDIC
  certificate 58224, OCC-supervised, Fed member, District 12
  (San Francisco).

What is still not done: no direct query of the FDIC BankFind API was
made in this addendum, so this is corroboration, not a first-hand
regulator check. Before citing the numbers in any formal document,
query FDIC BankFind directly. One discrepancy to note and not smooth
over: several sources say the main office of record moved from Chico,
CA to Salt Lake City, UT in June 2026 (Chico remains a branch), while
Column Bank's public positioning still says HQ San Francisco. The
legal-entity numbers are unaffected; the "headquarters" wording is
not settled — use "Column Bank (Column N.A.)" without a city claim
until checked.

### 12.6 What is still open after this addendum

- What the API does under load (rate limits / 429) — undocumented in
  Column Bank's own spec and docs (§12.2). Needs a Column Bank answer
  or sandbox observation.
- The "175 webhook event types" and "306 docs pages" counts — still
  third-party counts (peterlohmann.com / supergood.ai, Nov 2026), not
  re-counted from Column Bank directly. The spec itself contains no
  webhook-event enum (checked 2026-11-28); the Events API
  ("List all webhook events") is the authoritative list — pull it
  before building webhook handling. For scale only: the spec as
  fetched has 203 paths / 255 operations, a different metric.
- Direct FDIC BankFind API query for certificate 58224 / charter
  24626 (§12.5).
- A live Column Bank contact — still none. Do not submit the contact
  form or create accounts until Loke says so.

---

*End of verification addendum 2 (§12, 2026-11-28). §10.7 items closed:
rate limits (confirmed undocumented in Column Bank's own spec),
Documents endpoints (enumerated from the spec), card-programs full
text (read in full). Still open: API behaviour under load, webhook
event count, direct FDIC query, live Column Bank contact.*
