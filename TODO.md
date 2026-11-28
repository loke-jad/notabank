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
- [ ] Decide first financed thing: device / subscription / setup / all three.
- [ ] Decide first customer segment and price range / term.
- [ ] Scaffold on vivo (`~/notabank`) and verify it on vivo itself.
- [ ] Public repo created, MIT license, README live, first push verified.

## Next — product

- [ ] Sketch the borrower flow end to end: apply → ID/KYC → credit → decision →
  disbursement → monthly payments → payoff. No code, just the flow.
- [ ] List every vendor the loan lifecycle needs: KYC, credit bureau, payments/ACH,
  servicing, collections, disclosures. (Column diligence asks for this list.)
- [ ] Draft underwriting principles: who qualifies, who doesn't, and why.
  (Final criteria are pre-agreed with Column, not decided unilaterally.)
- [ ] Pricing sketch: what monthly payment looks like at example amounts/terms.
  No rates promised to anyone.

## Next — business / legal

- [ ] Diligence pack inventory: what JaD already has vs what Column's list asks for.
- [ ] Compliance-programme answer: what JaD operates vs what Column covers.
- [ ] State-specific legal advice before taking any application or negotiating terms.
- [ ] Programme economics: funding split, reserve, credit-risk split, who services.
- [ ] Distribution: where do the first customers come from? (Column expects an audience.)

## Later — only after programme approval

- [ ] Sandbox integration (test_ keys, no real money, no real applicants).
- [ ] Production go-live checklist from Column's Going Live guide.
- [ ] Servicing + collections plan, complaints handling, credit reporting.

## Never

- [ ] Never take a real application, promise approval, or quote a rate before a
  programme + legal advice exist.
- [ ] Never put credentials, keys, or customer data in this repo.
- [ ] Never contact Column by phone. Email / contact form only.
