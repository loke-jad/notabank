# Compliance-programme outline — Notabank

What a compliance programme has to cover for this product, from Column
Bank's own docs (legal name Column National Association, Column N.A.;
"Column Bank" throughout below). Sources: the Loan Origination guide
checklist (research §4.3, L1–L12), the KYC/KYB guide (§6.4, §10.6),
the Bank Accounts and Card Programs guides (§6.4, §12.4), the Going
Live guide (§6.3), and the Regional Management PMA precedent
(research §5).

**This is not legal advice.** It is an outline of what Column Bank's
docs say a partner programme must have, so the real programme can be
built and reviewed. State-specific legal advice is still needed before
taking any application, negotiating terms, or accepting per-funded-loan
pay — on state/federal lending compliance, TILA/Reg Z disclosures,
FCRA (credit pulls), ECOA/adverse action, UDAAP, state rate caps,
debt-collection rules, and credit reporting. Nothing in this file is a
policy, a disclosure, or a substitute for counsel.

Status: outline only. Every section below is "to be written as a
policy, with an owner and a review date" — none of them exists yet as
a policy (see `docs/diligence-pack-inventory.md`, L11).

## 1. BSA/AML + CIP + OFAC

**What it is:** the Bank Secrecy Act / anti-money-laundering programme,
the Customer Identification Program, and OFAC/sanctions screening.
Column Bank's KYC/KYB guide minimums: BSA/AML, CIP, OFAC checks.
Column Bank can help draft the policies. Column Bank periodically
due-diligences JaD's KYC/KYB processes against jointly agreed
compliance policies, and reviews/approves JaD's processes and
third-party providers.

**Parts:**
- CIP: what identity is collected, what is verified, what counts as
  enough (ties to `docs/borrower-flow.md` Step 2 — entity
  verification, evidence, document uploads).
- BSA/AML: transaction monitoring (Column Bank requests information
  from the partner to perform monitoring — Card Programs guide), SAR
  handling, record-keeping, training.
- OFAC/sanctions screening: who is screened, when, against which
  lists, what happens on a hit.

**Owner:** JaD operates it (JaD performs KYC/KYB on its customers);
Column Bank reviews, approves, and due-diligences it. Vendor: the KYC
vendor, if any (unnamed — diligence L5).
**Undecided:** vendor or in-house; screening lists and cadence;
training owner.

## 2. KYB on JaD itself

**What it is:** Column Bank conducts KYB checks on JaD's own business
from information JaD provides (Card Programs guide; Loan Origination
guide L1–L2).

**Owner:** Column Bank performs; JaD supplies (org docs, owners
>20%, controllers, financials — diligence L1–L2).
**Undecided:** nothing structural — blocked only on assembling the
pack.

## 3. Marketing approval + UDAAP

**What it is:** a process that approves every piece of marketing
before it goes out, against Column Bank's marketing guidelines
(Column Bank provides the guidelines and reviews JaD's process and
materials), and against UDAAP — no unfair, deceptive or abusive acts
or practices in marketing or servicing.

**Parts:**
- Approval chain: who writes, who approves, what is kept on file.
- Collateral types, platforms, lead-generation providers (L7) —
  all named, all approved.
- Claims discipline: no promised approval, no promised rate, no
  "guaranteed" anything; every number shown is either the programme's
  actual terms or clearly labelled as an example.

**Owner:** JaD operates; Column Bank provides guidelines and reviews.
**Undecided:** who approves inside JaD; which channels are used at
launch (depends on Grok's distribution answer).

## 4. Origination + disclosures

**What it is:** the application, the disclosures and the UI/UX, mapped
end to end and reviewed by Column Bank (L8). Covers TILA/Reg Z loan
disclosures, ECOA/adverse-action notices, FCRA consent and furnishing,
and the consumer account disclosures (Truth in Savings, EFTA,
Expedited Funds Availability, Error Resolution).

**Parts:**
- Application content and consent capture (credit-pull consent,
  electronic-communications consent).
- Disclosure timing: what the borrower sees at application vs at
  consummation, as counsel directs.
- Adverse action: whose letterhead, whose process — **open question**
  (research §8). Do not build the decline flow until this is settled
  with Column Bank and counsel.
- UI/UX review: Column Bank reviews the actual screens, not just a
  description of them.

**Owner:** JaD builds and drafts; counsel reviews; Column Bank
reviews and approves.
**Undecided:** disclosure text (counsel), adverse-action owner,
credit-bureau furnisher (open question, research §8).

## 5. Underwriting model — development, review, monitoring

**What it is:** the model itself (variables, data sources, policies)
plus how it is developed, reviewed and monitored after launch (L9).
Column Bank keeps full control over credit terms, underwriting and
programme oversight (Regional Management precedent, research §5).

**Parts:**
- Model development: variables chosen, data sources named, policies
  written — jointly built with Column Bank.
- Monitoring: how the model is watched once live (approval rates,
  early defaults, drift), who watches it, how often, what triggers a
  review.
- Fair-lending review: ECOA compliance of variables and outcomes —
  counsel item.

**Owner:** JaD + Column Bank jointly (Column Bank controls);
counsel reviews fair-lending aspects.
**Undecided:** everything substantive — no variables, no data sources,
no model yet.

## 6. Servicing + collections

**What it is:** how customer service and delinquent accounts are
managed, including third parties (L10). Includes the customer-service
phone number, dispute intake/resolution, periodic statements, and the
collections process through delinquency to charge-off.

**Parts:**
- Servicing: payments, statements, borrower contact, payment changes,
  payoff handling.
- Delinquency: what happens at each stage (late → delinquent →
  charged-off), contact rules, forbearance (if any — undecided).
- Collections: in-house or third party; debt-collection rules are a
  legal-advice item.
- Complaints: intake, tracking, resolution, escalation to Column Bank.

**Owner:** JaD or a named third party (undecided); Column Bank has
oversight through the PMA.
**Undecided:** in-house vs third party for servicing and for
collections separately; forbearance policy; complaints tooling.

## 7. IT / infosec + data safeguarding

**What it is:** IT infrastructure, data safeguarding, redundancy
planning, controls, third-party cybersecurity audits/testing (L12),
plus the Data Safeguarding Checklist + Privacy Policy from the
standard requirements.

**Parts:**
- Infrastructure for the lending system specifically (not the fleet
  in general): where application data lives, where it moves, who can
  see it.
- Data safeguarding: encryption, access control, retention, deletion
  — including KYC documents held via the Documents API
  (research §12.3) and evidence held by vendors.
- Redundancy: what happens if a system is down mid-application or
  mid-payment.
- Third-party security audits/testing: scoped, scheduled (see L6).
- Privacy Policy: what JaD collects, what Column Bank collects, what
  vendors collect; borrower-facing and accurate.

**Owner:** JaD operates; third-party auditor tests.
**Undecided:** hosting/retention specifics; audit scope and timing.

## 8. Vendor management

**What it is:** the Vendor Management Policy + vendor list (standard
requirements; L5). Every third party in the loan lifecycle, what they
do, how they were chosen, how they are monitored.

**Parts:** KYC vendor, credit bureau, ACH/payments, servicing,
collections, disclosures — each with selection criteria, contract
terms, oversight cadence, and exit plan.

**Owner:** JaD operates; Column Bank reviews and approves processes
and providers (KYC/KYB guide).
**Undecided:** all vendors unnamed.

## 9. Fraud monitoring + complaints + disputes

**What it is:** monitoring customer activity for fraud, and a process
for ingesting complaints and actioning disputes (Card Programs guide;
standard requirements). Borrower disputes under FCRA/Reg Z and
account-error disputes under EFTA/Error Resolution.

**Parts:**
- Fraud monitoring: what is watched, what triggers review, who acts.
- Complaints: intake channel, tracking, resolution time, escalation.
- Disputes: intake, investigation, provisional credit (where
  applicable), resolution, record-keeping. Who furnishes to credit
  bureaus and who handles bureau disputes is an **open question**
  (research §8).

**Owner:** JaD operates; Column Bank oversees via PMA; processor /
vendor may help.
**Undecided:** tooling, furnisher, dispute owner.

## 10. Audits

**What it is:** third-party audits completed or planned — compliance,
SSAE/SOC, BSA/AML, financial, any others (L6). Plus Column Bank's own
periodic due diligence on JaD's processes.

**Parts:** audit calendar, auditor selection, scope per audit,
remediation tracking (findings → fixes → re-test).

**Owner:** third-party auditors perform; JaD owns remediation;
Column Bank performs its own due diligence.
**Undecided:** scope, auditor, timing. No auditor engaged.

## 11. Governance, training, record-keeping

**What it is:** the internal-controls layer (L4, L3): role of
compliance, auditing internal operations, controls by activity,
training programme; board/governance controls.

**Parts:**
- Named compliance owner and escalation path.
- Training: who is trained, on what, how often (BSA/AML, fair
  lending, complaints, data handling).
- Records: what is kept, where, for how long — applications,
  decisions and their reasons, disclosures given, payments, complaints,
  audit findings.

**Owner:** JaD.
**Undecided:** compliance owner (Loke to start, vendor behind him,
or a hire); training content and cadence.

## 12. Programme Management Agreement (PMA)

**What it is:** the agreement governing the relationship. The partner
acts as a third-party service provider / agent of the bank. Column
Bank keeps full control over credit terms, underwriting and programme
oversight (Regional Management 8-K precedent, research §5). The PMA
is where the compliance programme, the reserve, the servicing split,
the fees and the termination terms actually live.

**Owner:** Column Bank drafts / JaD negotiates, with counsel.
**Undecided:** everything — no PMA exists, no terms negotiated.

## What is still needed before any of this is real

- Counsel engaged, state-specific advice obtained.
- Vendors named (L5).
- Policies written from this outline (L11), each with owner + review
  date.
- Column Bank review of the application, disclosures and UI/UX (L8).
- Underwriting model built with Column Bank (L9).
- Audits scoped (L6).

Until then this file is a map of the work, not the work itself.
