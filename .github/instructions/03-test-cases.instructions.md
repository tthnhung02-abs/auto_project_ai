---
applyTo: "qc/03-test-cases/**"
description: "Rules for writing test cases"
---
# Phase 3 – Write Test Cases

## Input
- Test design in `qc/02-test-design/`.
- Business rules in `qc/business-rules/`.
- Template `qc/templates/test-case.template.md` (if present, follow it exactly).

## Output
- File: `qc/03-test-cases/test-cases-<feature>.md`.
- Format: one markdown table with exactly these columns:

| TC ID | Title | Start date | End date | Expected duration | Rule covered |
|-------|-------|------------|----------|-------------------|--------------|

## Rules
1. **TC ID:** `TC-<FEATURE>-<nnn>` (e.g. `TC-AUTH-001`, `TC-ROUTE-001`), sequential, never reused.
2. **Title:** starts with a verb, states the condition being checked, ≤ 80 characters.
3. **Start date / End date:** planned execution window for the case, format `YYYY-MM-DD`. Use `Not provided` if the user has not given a schedule; do not invent dates.
4. **Expected duration:** estimated execution effort, in hours (e.g. `0.5h`, `2h`). Use `Not provided` if no estimate basis is given.
5. **Rule covered:** rule IDs from `qc/business-rules/` (e.g. `BR-02, BR-04`). Every case covers at least one rule.
6. Each test design condition (`TCD-…`) is covered by at least one test case.
7. One behaviour per test case. The Title must name the condition and the expected outcome from the business rule (e.g. `Reject request with missing API key – 401`). Never copy the current output of the system as the expected outcome.
8. Test data is synthetic. No real names, emails, phone numbers or employee IDs.
9. After the table, add (only if needed) `Assumptions` and `Rules not covered` with the reason.
