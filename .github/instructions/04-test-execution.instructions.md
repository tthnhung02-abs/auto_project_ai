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
- Unit tests: `npm test`
- End-to-end (Playwright): `npm run test:e2e` (deployed site: `BASE_URL=<url> npm run test:e2e`)
- All: `npm run test:all`

## Rules
1. Record: build/commit, environment (browser, OS, base URL), date of run.
2. Results table columns: `TC ID | Status | Actual result | Evidence | Defect ID`.
3. Status values only: `Pass`, `Fail`, `Blocked`, `Not run`. `Blocked` and `Not run` need a reason.
4. Evidence: test name in `e2e/`/`tests/`, report path, or screenshot path.
5. A `Fail` must link a defect ID from `qc/05-defects/` (create it with Phase 5 rules).
6. Never edit the expected result or an automated assertion to make a failing test pass. If the expected result seems wrong, raise it as a question against the business rule.
7. Automated tests: one Playwright `test()` per TC where possible, with the TC ID at the start of the test title (e.g. `TC-LEAVE-001 …`). Use `data-testid` locators and the Page Object in `e2e/leave-page.js`.
8. End with a summary: total, Pass, Fail, Blocked, Not run, and rule coverage (% of in-scope rules with ≥ 1 executed case).
