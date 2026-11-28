# Diligence-pack inventory — Notabank vs Column Bank's checklist

What Column Bank (legal name Column National Association, Column N.A.;
"Column Bank" throughout below) asks for before a lending programme goes
live, item by item — what it is, what JaD already has, what is missing,
and the next action. Source: the Loan Origination guide checklist
(research §4.3, items L1–L12) plus the standard requirements from the
other guides (research §4.3, §6.4) and the Going Live guide (research
§6.3). Column Bank's own words: the list "is not an exhaustive or
detailed list. Certain situations may necessitate additional
requirements."

Status key: **Have** / **Partial** / **Missing**. Honest answer for
almost everything right now is Missing. That is the point of this file:
it is the list, not a claim of readiness.

## L1 — Organisational documents

- **What Column Bank asks for:** business structure, key legal
  entities, major owners (>20% equity), people who control the business.
- **What JaD has:** JaD LLC exists (formed 2026). Formation documents
  exist somewhere — they are not assembled in a pack, and the >20%
  owners / controllers list is not written down in this project.
- **Status:** Partial.
- **Next action:** assemble the pack — formation docs, operating
  agreement, EIN letter, cap table / ownership list with percentages,
  controllers named. Loke to provide; nothing here is filed yet.

## L2 — Financial & strategy information

- **What Column Bank asks for:** historical and forecasted financial
  position, business lines, other liabilities, capital-raising history.
- **What JaD has:** nothing prepared. No historical financials for the
  Notabank product (it has no revenue), no forecast, no liabilities
  schedule. JaD's own standing (no D-U-N-S / business credit file
  known, no revenue history known — assessed 2026-11-27) is itself a
  diligence fact.
- **Status:** Missing.
- **Next action:** Grok's business-plan side owns the forecast and
  strategy (see `docs/handoff-to-grok.md`). The diligence version of
  it — a dated financial pack, not a pitch — comes after the plan.

## L3 — Governance

- **What Column Bank asks for:** board, controls for strong governance.
- **What JaD has:** nothing written down. JaD is a single-owner LLC;
  there is no board and no governance document in this project.
- **Status:** Missing.
- **Next action:** write down how decisions are made and who makes
  them — even for a one-person company, Column Bank wants to see it.
  Loke + counsel decide the form.

## L4 — Internal controls

- **What Column Bank asks for:** role of compliance, auditing internal
  operations, controls by activity, training programme.
- **What JaD has:** nothing. No compliance role named, no audit
  routine, no training programme.
- **Status:** Missing.
- **Next action:** name a compliance owner (even if it is Loke to
  start, with a vendor behind him) and draft controls per activity.
  Feeds directly into `docs/compliance-programme-outline.md`.

## L5 — Loan lifecycle vendor management

- **What Column Bank asks for:** list of all third-party vendors in
  the loan lifecycle, what they do, how you choose them.
- **What JaD has:** no vendor list. The lifecycle needs, at minimum:
  KYC/identity verification, credit bureau, ACH/payments, servicing,
  collections, disclosures — none of them chosen, none named.
- **Status:** Missing.
- **Next action:** list the lifecycle (see `docs/borrower-flow.md`
  Steps 1–8), name a candidate vendor per step, record selection
  criteria. Do not sign anything yet — Column Bank reviews and
  approves JaD's processes and third-party providers (KYC/KYB guide).

## L6 — Audit

- **What Column Bank asks for:** third-party audits completed or
  planned: compliance, SSAE/SOC, BSA/AML, financial, any others.
- **What JaD has:** none completed, none planned, none scoped.
- **Status:** Missing.
- **Next action:** scope and schedule — what audits, by whom, by when.
  Realistic order: compliance + BSA/AML first (they gate the
  programme), SSAE/SOC and financial audit after, with counsel. No
  auditor engaged.

## L7 — Marketing

- **What Column Bank asks for:** marketing approval process, collateral
  types, platforms, lead-generation providers.
- **What JaD has:** nothing. No marketing materials for Notabank, no
  approval process, no lead-gen providers named. Column Bank provides
  its marketing guidelines and reviews JaD's process and materials.
- **Status:** Missing.
- **Next action:** draft the approval process (who approves what
  before it goes out) and list where customers will come from. This is
  also the distribution question Grok's plan must answer.

## L8 — Origination process

- **What Column Bank asks for:** map the entire process application →
  disbursement → ongoing monitoring; review of application,
  disclosures, UI/UX.
- **What JaD has:** the map, in draft — `docs/borrower-flow.md`
  (Steps 0–8). No application built, no disclosures drafted, no UI/UX
  reviewed by Column Bank.
- **Status:** Partial — the map exists; everything it maps is still to
  build and to be reviewed.
- **Next action:** build the application flow against the map, draft
  disclosures with counsel, submit all three to Column Bank for
  review. Do not take a real application before that review.

## L9 — Underwriting

- **What Column Bank asks for:** implement an underwriting model;
  review of model development and monitoring; variables, data sources,
  underwriting policies.
- **What JaD has:** nothing. No model, no variables chosen, no data
  sources, no policies. The only decision recorded is that criteria
  are jointly built with Column Bank — not decided unilaterally.
- **Status:** Missing.
- **Next action:** draft underwriting principles (who qualifies, who
  doesn't, and why) as a Grok/JaD product decision, then build the
  model with Column Bank. Model monitoring (how it is watched after
  launch) is part of the deliverable, not an afterthought.

## L10 — Servicing & collections

- **What Column Bank asks for:** how you manage customer service and
  delinquent accounts, including third parties.
- **What JaD has:** nothing written. No servicing plan, no collections
  plan, no third party named. Column Bank's guide notes companies
  often use a third party for servicing/collections.
- **Status:** Missing.
- **Next action:** decide in-house vs third party for servicing and
  for collections separately — they are different jobs. Name the
  provider(s) or the hire. Include the customer-service phone number
  and dispute intake process (consumer account duties, research §6.4).

## L11 — Policies

- **What Column Bank asks for:** existing policies/procedures
  documenting management of each programme aspect.
- **What JaD has:** none. The outline exists —
  `docs/compliance-programme-outline.md` — but an outline is not a
  policy.
- **Status:** Missing.
- **Next action:** turn the outline into written policies, one per
  programme aspect, with an owner and a review date each. Counsel
  reviews before Column Bank sees them.

## L12 — IT & infosec

- **What Column Bank asks for:** IT infrastructure, data safeguarding,
  redundancy planning, controls, third-party cybersecurity
  audits/testing.
- **What JaD has:** the fleet exists (NixOS machines, Nebula overlay),
  but nothing in this project documents infrastructure, data
  safeguarding, redundancy, or controls for a lending product — and no
  third-party security audit or test has been done for it.
- **Status:** Missing.
- **Next action:** write the infrastructure + data-safeguarding +
  redundancy picture for the lending system specifically (not the
  fleet in general), and scope a third-party security audit/test.

## Standard requirements (non-lending guides — also apply)

From research §4.3 / §6.4. Each is Missing unless noted.

| Requirement | Status | Next action |
|---|---|---|
| KYB on JaD's own business (by Column Bank) | Missing | Part of intake; needs L1–L2 pack first |
| Electronic Communications Agreement | Missing | Counsel draft; Column Bank reviews |
| Deposit Account Agreement | Missing | Counsel draft; Column Bank reviews |
| BSA/AML + CIP + OFAC policies | Missing | See compliance outline; Column Bank can help draft |
| Customer application/onboarding overview | Partial | Borrower flow map exists; overview doc still to write |
| Proposed Terms & Conditions (borrowers) | Missing | Counsel draft |
| ACH risk validation | Missing | Document how ACH risk is assessed + authorisations obtained |
| Data Safeguarding Checklist + Privacy Policy | Missing | Write both; privacy policy is also a borrower-facing doc |
| Governmental issues / litigation disclosure (inquiries, investigations, CIDs, enforcement since inception; all litigation since inception) | Missing | Loke to confirm the answer (even if the answer is "none") — an empty disclosure still has to be made |
| Marketing guidelines & reviews | Missing | See L7 |
| Vendor Management Policy + vendor list | Missing | See L5 |
| Fraud monitoring + complaints process | Missing | Name the monitoring and the complaints intake |
| Consumer account policies: Truth in Savings, EFTA, Expedited Funds Availability, Error Resolution | Missing | Counsel draft; Column Bank can help |
| Periodic statements, customer-service phone, dispute intake/resolution | Missing | See L10 |
| Programme Management Agreement (PMA) | Missing | Signed at programme approval; governs the relationship; partner acts as third-party service provider / agent of the bank |

## Going Live requirements (research §6.3)

Separate from the checklist above — these are the steps that switch a
sandbox into a live environment that moves real money:

- **Root Entity:** created after switching the account to Live
  (personal or business info; also possible via API). KYC/KYB-verified.
  Status: Missing — no live account exists.
- **Program Reserve + Overdraft Reserve accounts:** created
  automatically, belonging to the root entity. Status: Missing — no
  live account exists.
- **Fund the Program Reserve before originating ACH debits.** Funds
  moved there are locked and cannot be moved during evaluation;
  returned on request only if no outstanding ACH debits need
  collateralising. Purpose: cover returned ACH debits originated by
  JaD as ODFI (often a fraud indicator). Amount: negotiated, none
  published. Status: Missing — no amount agreed, no funds.
- **Reserve balance must exceed rolling 60-day ACH debit volume.**
  The volume limit correlates directly to the reserve balance;
  exceeding it makes outgoing ACH debits fail until funds are added
  or volume drops. This is a live operational constraint, not a
  one-time funding event: as debit volume grows, the reserve has to
  grow with it. Status: Missing — no volume forecast yet (needs
  Grok's plan).
- **Switch to live mode** per the Going Live guide, only after the
  above. Status: not applicable yet.

## What JaD does have (the honest short list)

- JaD LLC, formed 2026.
- Loke's own high-end unit (AMD Strix Halo 128GB) — the dogfood build.
- This repo: exhaustive Column Bank research (§§1–12), the borrower
  flow map, the compliance outline, the economics sketch, the sandbox
  client skeleton.
- No customers, no revenue history, no D-U-N-S / business credit file
  known, no diligence pack, no compliance programme, no vendors, no
  audits, no policies, no reserve, no programme, no timeline.

## Order of work

The checklist is not a flat list — some items unblock others:

1. Business plan + forecast (Grok) → L2, and the volume forecast the
   reserve needs.
2. Ownership + org docs (Loke) → L1.
3. Vendor list (L5) → everything that depends on a vendor: KYC (L4),
   credit (L9), servicing/collections (L10).
4. Compliance outline → written policies (L11, L4) → counsel review.
5. Application + disclosures + UI/UX (L8) → Column Bank review.
6. Underwriting model (L9) → built with Column Bank.
7. Audits scoped (L6) + IT/infosec written (L12).
8. PMA + programme created by Column Bank → Root Entity → reserve
   funded → live mode.

Nothing moves real money before step 8, and no real application is
taken before step 5's review.
