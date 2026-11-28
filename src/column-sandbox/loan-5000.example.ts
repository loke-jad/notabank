/**
 * The $5,000 example loan — dry-run script.
 *
 * Flow (research §4.5, §10.3):
 *   1. Create the borrower as a verified person entity
 *      (POST /entities/person)
 *   2. Create the loan, $5,000 = 500000 cents
 *      (POST /loans)
 *   3. Disburse $5,000 to the borrower's Column Bank account
 *      (POST /loans/disbursements)
 *   4. Make an example payment
 *      (POST /loans/payments)
 *
 * This runs in DRY-RUN mode by default: it prints each request and
 * sends nothing. No money moves, no account is touched, no key is
 * printed.
 *
 * To send real sandbox requests (test_ key only, never live_):
 *   COLUMN_API_KEY=test_... COLUMN_ALLOW_LIVE=1 bun run loan-5000.example.ts
 * Do not register for keys or run live mode until Loke says so.
 *
 * The borrower data below is CLEARLY FAKE. A real borrower needs a
 * verified entity first, and the ID/address fields the programme
 * configures as mandatory (the spec only requires first_name,
 * last_name, date_of_birth — the programme requires more).
 *
 * The payment amount ($150) is an example only — it is not a schedule.
 * A real monthly payment needs a rate and a term, both of which are
 * negotiated per programme with Column Bank and are unpublished.
 */

import { ColumnClient } from "./client";

const DRY_RUN = process.env.COLUMN_ALLOW_LIVE !== "1";
const client = new ColumnClient({ mode: DRY_RUN ? "dry-run" : "live" });

console.log(
  `Mode: ${DRY_RUN ? "dry-run (printing requests, sending nothing)" : "LIVE sandbox (test_ key only)"}`,
);

// Placeholder IDs. In a real run these come back from the previous
// call: the entity ID from step 1, the loan ID from step 2, the
// borrower's Column Bank account ID from account creation.
const EXAMPLE_ENTITY_ID = "entity_EXAMPLE";
const EXAMPLE_LOAN_ID = "loan_EXAMPLE";
const EXAMPLE_BANK_ACCOUNT_ID = "bank_account_EXAMPLE";

console.log("\n--- 1. Create borrower entity ---");
await client.createPersonEntity({
  first_name: "Test",
  last_name: "Borrower",
  date_of_birth: "1990-01-01",
  address: {
    city: "Santa Rosa",
    country_code: "US",
    line_1: "1 Example Street",
    postal_code: "95401",
    state: "CA",
  },
  email: "test.borrower@example.invalid",
  phone_number: "+15550000000",
  // NOTE: a real borrower also needs an ID the programme requires
  // (ssn, passport, drivers_license, or national_id) plus whatever
  // else the programme configures. Fake data on purpose here.
});

console.log("\n--- 2. Create the $5,000 loan ---");
await client.createLoan({
  entity_id: EXAMPLE_ENTITY_ID,
  max_principal_balance: 500000, // $5,000 in cents
  currency: "USD",
  is_revolving: false,
  maturity_date: "2029-11-28", // example only — term is negotiated
  type: "unsecured", // default; secured-against-hardware is undecided
  // No interest_config_id and no inline interest_config here:
  // that means the programme default interest config. The rate is
  // negotiated per programme and unpublished.
});

console.log("\n--- 3. Disburse $5,000 to the borrower's account ---");
await client.createDisbursement({
  loan_id: EXAMPLE_LOAN_ID,
  amount: 500000, // $5,000 in cents
  currency: "USD",
  bank_account_id: EXAMPLE_BANK_ACCOUNT_ID,
  description: "Notabank example disbursement — $5,000",
  // hold: true would hold the disbursement for review first.
  // The money lands in the borrower's Column Bank account; the
  // borrower then pays JaD via ACH or wire.
});

console.log("\n--- 4. Example payment ($150) ---");
await client.createLoanPayment({
  loan_id: EXAMPLE_LOAN_ID,
  currency: "USD",
  amount: 15000, // $150 in cents — example only, not a schedule
  bank_account_id: EXAMPLE_BANK_ACCOUNT_ID,
  description: "Notabank example payment",
  // amount pays interest first, then principal.
});

console.log("\nDone. Dry-run: nothing was sent.");
