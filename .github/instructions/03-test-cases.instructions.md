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
1. **TC ID:** `TC-<FEATURE>-<nnn>` (e.g. `TC-LEAVE-001`), sequential, never reused.
2. **Title:** starts with a verb, states the condition being checked, ≤ 80 characters.
3. **Start date / End date:** format `YYYY-MM-DD`. Use `—` when the case has no date input; write `(empty)` for a deliberately empty field.
4. **Expected duration:** the expected result calculated **only** from the business rules (e.g. `5 days`, `0.5 days`, or the expected error message). Never copy the current output of the application as the expected value.
5. **Rule covered:** rule IDs from `qc/business-rules/` (e.g. `BR-02, BR-04`). Every case covers at least one rule.
6. Each test design condition (`TCD-…`) is covered by at least one test case.
7. One behaviour per test case. Other inputs (e.g. Saturday option, holidays, half day) go in the Title when they differ from the default.
8. Test data is synthetic. No real names, emails, phone numbers or employee IDs.
9. After the table, add (only if needed) `Assumptions` and `Rules not covered` with the reason.
