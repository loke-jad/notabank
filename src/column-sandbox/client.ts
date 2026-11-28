/**
 * Column Bank API client — Notabank sandbox skeleton.
 *
 * Bank: Column Bank (legal name Column National Association, Column N.A.).
 * Base URL: https://api.column.com
 * Auth: HTTP Basic Auth. The API key goes in the Basic Auth *password*;
 * the username is left blank (note the colon before the key).
 *
 * Paths, required fields and rules verified against Column Bank's own
 * OpenAPI spec v1.4 (https://docs.column.com/openapi.json), see
 * research/column-research.md §10 and §12. Do not guess paths.
 *
 * SAFETY:
 * - Dry-run is the default. Dry-run prints the request and sends
 *   nothing. No money moves, no account is touched.
 * - Live mode (real HTTP calls) refuses to run unless BOTH hold:
 *     1. env COLUMN_ALLOW_LIVE === "1", and
 *     2. the key starts with "test_" (sandbox).
 *   A "live_" key is refused always — this skeleton never touches
 *   production. There is no way to enable live_ calls from here.
 * - The key comes from env COLUMN_API_KEY. Never commit a key. Never
 *   print a key: dry-run output redacts the Authorization header.
 * - No real applicants. The example script uses clearly fake data.
 */

const BASE_URL = "https://api.column.com";

export type ClientMode = "dry-run" | "live";

export interface ColumnClientOptions {
  /** API key. Defaults to process.env.COLUMN_API_KEY. */
  apiKey?: string;
  /** "dry-run" (default) prints requests; "live" sends them (guarded). */
  mode?: ClientMode;
}

export interface BuiltRequest {
  method: string;
  url: string;
  /** Headers as they would be sent, with Authorization redacted. */
  headers: Record<string, string>;
  body?: unknown;
  dryRun: boolean;
}

export interface LiveResponse {
  status: number;
  body: unknown;
}

function assertIdempotencyKey(key: string): void {
  if (key.length === 0 || key.length > 255) {
    throw new Error("Idempotency-Key must be 1-255 characters");
  }
  for (const ch of key) {
    const code = ch.charCodeAt(0);
    if (code < 32 || code > 126) {
      throw new Error("Idempotency-Key must be ASCII printable (32-126)");
    }
  }
}

/** Generate an idempotency key. Column Bank may expire keys after 30 days. */
export function newIdempotencyKey(): string {
  return crypto.randomUUID();
}

// ---------------------------------------------------------------------------
// Input types — required fields per OpenAPI v1.4; optional fields per the
// spec. Anything the programme configures as mandatory on top of the spec
// (e.g. an ID field, an address) is the programme's rule, not the schema's.
// ---------------------------------------------------------------------------

export interface PersonAddress {
  city: string;
  country_code: string;
  line_1: string;
  line_2?: string;
  postal_code?: string;
  state?: string;
}

export interface CreatePersonEntityInput {
  first_name: string; // required by spec
  last_name: string; // required by spec
  date_of_birth: string; // required by spec, YYYY-MM-DD
  address?: PersonAddress;
  /** At least one ID is required by the programme config (not the schema):
   * ssn, passport, drivers_license, or national_id. */
  ssn?: string;
  passport?: string;
  drivers_license?: string;
  national_id?: string;
  email?: string;
  phone_number?: string; // E.164
  employment_status?: string;
  occupation?: string;
  income?: Array<{ amount?: number; frequency?: string }>;
  source_of_income?: string;
  country_of_citizenship?: string;
}

export interface InlineInterestConfig {
  accrual_method: "actual_360" | "actual_365" | "actual_actual";
  history: Array<{
    fixed_rate?: number; // e.g. 0.045 = 4.50%
    pivot_percentage?: number;
    pivot_relative?: string;
    effective_date?: string;
    effective_after_days?: number;
    effective_day_mode?: "business_day" | "next_business_day";
  }>;
}

export interface CreateLoanInput {
  entity_id: string; // required
  max_principal_balance: number; // required, cents. $5,000 = 500000.
  currency: string; // required; only "USD" for loans
  is_revolving: boolean; // required
  /** Required if is_revolving is false. */
  maturity_date?: string; // YYYY-MM-DD
  loan_program_id?: string;
  /** interest_config_id OR inline interest_config, not both; neither means
   *  the programme default interest config. */
  interest_config_id?: string;
  interest_config?: InlineInterestConfig;
  type?: "unsecured" | "secured"; // defaults to "unsecured"
  retained_by_column?: boolean;
  auto_sell?: boolean;
  seasoning_days?: number;
  is_business_seasoning_days?: boolean;
  allow_overpayment?: boolean;
  collateral_bank_account_id?: string; // secured loans only
  description?: string;
}

export interface CreateDisbursementInput {
  loan_id: string; // required
  amount: number; // required, cents
  currency: string; // required; only "USD"
  /** Either bank_account_id or account_number_id must be specified. */
  bank_account_id?: string;
  account_number_id?: string;
  description?: string; // max 127 chars
  hold?: boolean; // true = hold state until cleared
  is_offline?: boolean;
  details?: Record<string, unknown>;
}

export interface CreateLoanPaymentInput {
  loan_id: string; // required
  currency: string; // required; only "USD"
  /** At least one of amount / principal_amount is required. */
  amount?: number; // cents; pays interest first, then principal
  principal_amount?: number; // cents; principal only
  /** Source account, required unless offline or the loan is 100%
   *  platform-owned. */
  bank_account_id?: string;
  account_number_id?: string;
  description?: string; // max 127 chars
  ignore_retained_balances?: boolean;
  is_offline?: boolean;
}

export interface CreateLoanSaleInput {
  currency_code: string; // required; must match the loan
  /** amount OR percentage, not both. Percentage max 1.00, e.g. "0.80". */
  amount?: number; // cents
  percentage?: string;
  description?: string; // max 255 chars
  purchase_funding_account_number_id?: string;
}

export class ColumnClient {
  private readonly apiKey: string;
  private readonly mode: ClientMode;

  constructor(options: ColumnClientOptions = {}) {
    const key = options.apiKey ?? process.env.COLUMN_API_KEY ?? "";
    if (!key) {
      throw new Error(
        "No API key: set COLUMN_API_KEY in the environment. " +
          "Do not put a key in source code. In dry-run mode the key is " +
          "only used to build (redacted) headers, never sent.",
      );
    }
    this.apiKey = key;
    this.mode = options.mode ?? "dry-run";
    if (this.mode === "live") {
      this.assertLiveAllowed();
    }
  }

  private assertLiveAllowed(): void {
    if (process.env.COLUMN_ALLOW_LIVE !== "1") {
      throw new Error(
        "Live mode refused: set COLUMN_ALLOW_LIVE=1 explicitly to send " +
          "real requests. Dry-run is the default.",
      );
    }
    if (!this.apiKey.startsWith("test_")) {
      throw new Error(
        "Live mode refused: only sandbox keys (test_...) are allowed. " +
          "live_ keys are never used by this skeleton.",
      );
    }
  }

  private authHeader(): string {
    // Basic Auth: blank username, key as password — ":<key>" base64'd.
    return `Basic ${btoa(`:${this.apiKey}`)}`;
  }

  /** Build the request object. In dry-run mode this is also the result:
   *  it is printed, never sent. */
  private build(
    method: string,
    path: string,
    body?: unknown,
    idempotencyKey?: string,
  ): BuiltRequest {
    const headers: Record<string, string> = {
      Authorization: "Basic <redacted>",
      "Content-Type": "application/json",
    };
    if (idempotencyKey !== undefined) {
      assertIdempotencyKey(idempotencyKey);
      headers["Idempotency-Key"] = idempotencyKey;
    }
    return {
      method,
      url: `${BASE_URL}${path}`,
      headers,
      body,
      dryRun: this.mode === "dry-run",
    };
  }

  private async send<T>(req: BuiltRequest): Promise<T | BuiltRequest> {
    if (this.mode === "dry-run") {
      console.log(JSON.stringify(req, null, 2));
      return req;
    }
    const res = await fetch(req.url, {
      method: req.method,
      headers: {
        Authorization: this.authHeader(),
        "Content-Type": "application/json",
        ...(req.headers["Idempotency-Key"]
          ? { "Idempotency-Key": req.headers["Idempotency-Key"] }
          : {}),
      },
      body: req.body === undefined ? undefined : JSON.stringify(req.body),
    });
    const body: unknown = await res.json().catch(() => null);
    if (!res.ok) {
      // Column Bank errors: { code: integer, message: string, type: string }
      throw new Error(
        `Column Bank ${res.status}: ${JSON.stringify(body)}`,
      );
    }
    return body as T;
  }

  /** POST /entities/person — create a borrower (person) entity.
   *  Spec-required: first_name, last_name, date_of_birth. ID/address
   *  requirements beyond that are programme-configured. */
  createPersonEntity(
    input: CreatePersonEntityInput,
    idempotencyKey: string = newIdempotencyKey(),
  ): Promise<unknown> {
    const req = this.build(
      "POST",
      "/entities/person",
      input,
      idempotencyKey,
    );
    return this.send(req);
  }

  /** GET /loans/{loan_id} — read a loan (status, balances). */
  getLoan(loanId: string): Promise<unknown> {
    const req = this.build("GET", `/loans/${encodeURIComponent(loanId)}`);
    return this.send(req);
  }

  /** POST /loans — create a loan.
   *  Spec-required: entity_id, max_principal_balance, currency,
   *  is_revolving. maturity_date is required when not revolving.
   *  interest_config_id and inline interest_config are mutually exclusive. */
  createLoan(
    input: CreateLoanInput,
    idempotencyKey: string = newIdempotencyKey(),
  ): Promise<unknown> {
    if (!input.is_revolving && !input.maturity_date) {
      throw new Error(
        "maturity_date is required when is_revolving is false " +
          "(OpenAPI v1.4, CreateLoanRequest).",
      );
    }
    if (input.interest_config_id && input.interest_config) {
      throw new Error(
        "interest_config_id and inline interest_config are mutually " +
          "exclusive — pass one or neither (programme default).",
      );
    }
    const req = this.build("POST", "/loans", input, idempotencyKey);
    return this.send(req);
  }

  /** POST /loans/disbursements — release loan funds to a borrower.
   *  Spec-required: loan_id, amount, currency. Either bank_account_id
   *  or account_number_id must be specified. */
  createDisbursement(
    input: CreateDisbursementInput,
    idempotencyKey: string = newIdempotencyKey(),
  ): Promise<unknown> {
    if (!input.bank_account_id && !input.account_number_id) {
      throw new Error(
        "Either bank_account_id or account_number_id must be specified " +
          "(CreateDisbursementRequest).",
      );
    }
    const req = this.build(
      "POST",
      "/loans/disbursements",
      input,
      idempotencyKey,
    );
    return this.send(req);
  }

  /** POST /loans/payments — repay a loan.
   *  Spec-required: loan_id, currency. At least one of amount /
   *  principal_amount is required. */
  createLoanPayment(
    input: CreateLoanPaymentInput,
    idempotencyKey: string = newIdempotencyKey(),
  ): Promise<unknown> {
    if (input.amount === undefined && input.principal_amount === undefined) {
      throw new Error(
        "At least one of amount / principal_amount is required " +
          "(CreateLoanPaymentRequest).",
      );
    }
    const req = this.build("POST", "/loans/payments", input, idempotencyKey);
    return this.send(req);
  }

  /** POST /loans/{loan_id}/sales — sell a loan (or part of it) to the
   *  platform. Spec-required: currency_code. amount OR percentage,
   *  not both; percentage max 1.00. */
  createLoanSale(
    loanId: string,
    input: CreateLoanSaleInput,
    idempotencyKey: string = newIdempotencyKey(),
  ): Promise<unknown> {
    if (input.amount !== undefined && input.percentage !== undefined) {
      throw new Error(
        "amount and percentage are mutually exclusive — pass one " +
          "(CreateLoanSaleRequest).",
      );
    }
    if (
      input.percentage !== undefined &&
      Number(input.percentage) > 1.0
    ) {
      throw new Error("percentage must be at most 1.00");
    }
    const req = this.build(
      "POST",
      `/loans/${encodeURIComponent(loanId)}/sales`,
      input,
      idempotencyKey,
    );
    return this.send(req);
  }
}
