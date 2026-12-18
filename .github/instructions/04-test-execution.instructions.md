---
applyTo: "qc/04-test-execution/**,e2e/**,tests/**"
description: "Rules for executing tests and recording results"
---
# Phase 4 – Execute Tests

## Input
- Test cases in `qc/03-test-cases/`.
- Template `qc/templates/test-execution.template.md` (if present, follow it exactly).

## Output
- File: `qc/04-test-execution/run-<YYYY-MM-DD>-<feature>.md`.

## How to run
- Commands, gateway base URL and test credentials: `Not provided` yet. Use only what the user or the repository provides.
- Never put real API keys or secrets in test files or reports; reference them by environment variable name (e.g. `GATEWAY_API_KEY`).

## Rules
1. Record: build/commit or version of the gateway, LiteLLM version (if known), environment and base URL, date of run.
2. Results table columns: `TC ID | Status | Actual result | Evidence | Defect ID`.
3. Status values only: `Pass`, `Fail`, `Blocked`, `Not run`. `Blocked` and `Not run` need a reason.
4. Evidence: automated test name, request/response log (secrets masked), report path, or screenshot path.
5. A `Fail` must link a defect ID from `qc/05-defects/` (create it with Phase 5 rules).
6. Never edit the expected result or an automated assertion to make a failing test pass. If the expected result seems wrong, raise it as a question against the business rule.
7. Automated tests: one test per TC where possible, with the TC ID at the start of the test title (e.g. `TC-AUTH-001 …`).
8. End with a summary: total, Pass, Fail, Blocked, Not run, and rule coverage (% of in-scope rules with ≥ 1 executed case).
