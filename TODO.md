# Notabank — TODO

Working list. Checked items move to `docs/` notes or the source of truth; this
file stays the live list.

## Now

- [x] Column research: exhaustive website + API sweep — every requirement,
  expectation, API call. Done 2026-11-28. Output: `research/column-research.md`
  (737 lines, 125 sources). Gaps noted in its §9: homepage, Debt Financing,
  KYC/KYB, Card Programs full text are snippet-only (upstream 429 near the end);
  list-endpoint paths and PATCH loan path unverified against OpenAPI spec;
  errors/rate limits/idempotency only third-party claims.
- [x] Column research gaps closed 2026-11-28 18:07–18:12 UTC — new §10 in
  `research/column-research.md`: live OpenAPI spec is v1.4 (not v1.3); all
  lending paths verified incl. PATCH `/loans/{loan_id}`; `CreateLoanRequest`
  required fields nailed down; idempotency + error body confirmed from
  Column's own spec; rate limits still undocumented (no 429 in spec);
  homepage / debt-financing / KYC-KYB re-read in full. Secured-loan flag:
  spec's secured model is bank-account collateral, not physical hardware —
  ask Column before assuming hardware-secured works.
- [x] Sync the §10 addendum to vivo (`~/notabank`) + push to the public repo.
  Done: §10 went out in commit cc38176 (GitHub file size 75205 matches local
  exactly, verified 2026-11-28 14:39) and in the v5 vivo sync the same day.
  Vivo re-check timed out 14:39 (vivo flaky/asleep — retry next time it answers).
  The research file's closing line still says "local only" — stale, fix it when
  §11 lands.
- [x] FINANCING BUILD (done 2026-11-28, per Loke): borrower flow
  (`docs/borrower-flow.md`), diligence-pack inventory, compliance-programme
  outline, programme economics, sandbox client skeleton (`src/column-sandbox/`,
  dry-run only, no keys, no live calls — dry-run verified with Bun 1.4.4),
  handoff note for Grok (`docs/handoff-to-grok.md`), and §12 closing the
  remaining §10.7 gaps (rate limits confirmed undocumented in the spec,
  Documents endpoints enumerated, card-programs guide read in full). Still
  open: API behaviour under load, webhook event count, direct FDIC query,
  live Column Bank contact (none — no form submitted, no accounts created).
- [ ] HEARTH ALIGNMENT (2026-11-28): Hearth is the product/business side
  (`/home/loke/projects/hearth` on pushya, Grok's scaffold). Notabank
  financing follows Hearth `docs/BUSINESS.md` §4: hardware line only,
  15% down, 36-month closed-end, no fee/markup, servicing by Column Bank,
  care separate, California-only year one. Borrower flow + programme
  economics already carry alignment sections; handoff note corrected.
- [ ] GATES WARNING: Hearth `docs/GATES.md` marks every gate "Closed" with
  no date — including C1 (signed loan program). Treat as scaffold defaults,
  not evidence. C1 is NOT open. Flag to Loke/Grok: record real gate
  evidence with dates, or the table will mislead anyone who reads it.
- [ ] Reconcile Hearth's offer shape (Desk + Room + server + care) with
  Notabank's tier framing (high/mid/low/BYOB/open source). Loke/Grok call.
- [ ] Product: define the three packages + BYOB + open-source option — what's in
  each box, what JaD sets up, what support is included, all-in price per tier.
  Ultra tier is a placeholder only (made-up $15k / one-week numbers, 2026-11-28)
  — replace with real numbers when known.
- [ ] Product: Loke's own build as customer #1 — dogfood the high-end package
  he already owns, no purchase, no financing.
- [ ] First financed customer: UNDECIDED. (Sheila was a made-up placeholder.)
  Real customer + real price to be decided, with normal underwriting once a
  programme exists.
- [ ] Decide first financed customer segment (not Loke) and price range / term.
- [ ] Decide secured vs unsecured for the hardware loans.
- [x] Scaffold on vivo (`~/notabank`) and verify it on vivo itself.
- [x] Public repo created, MIT license, README live, first push verified.
  (https://github.com/loke-jad/notabank, commit daa67f0)

## Next — product

- [ ] Sketch the borrower flow end to end: apply → ID/KYC → credit → decision →
  disbursement → monthly payments → payoff. No code, just the flow.
  (In progress as `docs/borrower-flow.md` — see FINANCING BUILD above.)
- [ ] List every vendor the loan lifecycle needs: KYC, credit bureau, payments/ACH,
  servicing, collections, disclosures. (Column diligence asks for this list.)
- [ ] Draft underwriting principles: who qualifies, who doesn't, and why.
  (Final criteria are pre-agreed with Column, not decided unilaterally.)
- [ ] Pricing sketch: what monthly payment looks like at example amounts/terms.
  No rates promised to anyone.

## Next — business / legal

- [ ] Diligence pack inventory: what JaD already has vs what Column's list asks for.
  (In progress as `docs/diligence-pack-inventory.md`.)
- [ ] Compliance-programme answer: what JaD operates vs what Column covers.
  (In progress as `docs/compliance-programme-outline.md`.)
- [ ] State-specific legal advice before taking any application or negotiating terms.
- [ ] Programme economics: funding split, reserve, credit-risk split, who services.
  (In progress as `docs/programme-economics.md`.)
- [ ] Distribution: where do the first customers come from? (Column expects an audience.)

## Later — only after programme approval

- [ ] Sandbox integration (test_ keys, no real money, no real applicants).
  Skeleton code (`src/column-sandbox/`, dry-run only) is being built now; live
  keys and any account creation still need Loke's explicit say-so.
- [ ] Production go-live checklist from Column Bank's Going Live guide.
- [ ] Servicing + collections plan, complaints handling, credit reporting.

## Never

- [ ] Never take a real application, promise approval, or quote a rate before a
  programme + legal advice exist.
- [ ] Never put credentials, keys, or customer data in this repo.
- [ ] Never contact Column by phone. Email / contact form only.
