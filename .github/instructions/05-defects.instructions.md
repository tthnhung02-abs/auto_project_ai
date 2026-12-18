---
applyTo: "qc/05-defects/**"
description: "Rules for writing defect (bug) reports"
---
# Phase 5 – Report Bugs

## Input
- Failed results in `qc/04-test-execution/`.
- Template `qc/templates/defect-report.template.md` (if present, follow it exactly).

## Output
- One file per defect: `qc/05-defects/BUG-<nnn>-<short-slug>.md`.
- Sections, in this order:

```
## Title
## Steps to reproduce
## Expected result
## Actual result
## Severity
```

## Rules
1. **Title:** `[Area] What is wrong + condition`, ≤ 100 characters (e.g. `[Auth] Request with expired API key is forwarded to LiteLLM`).
2. **Steps to reproduce:** numbered, one action per step, with the exact synthetic test data. First step states the start point (endpoint/environment). Include the request (method, path, headers with secrets masked, body). Include related TC ID.
3. **Expected result:** taken from the business rules; cite the rule ID (e.g. `per BR-03`).
4. **Actual result:** what actually happened, factual, including HTTP status, response body/error message, and whether the request reached LiteLLM (if known). Add evidence path if available.
5. **Severity:** one of the values below, with a one-line reason.
   - `Critical` – blocks the main flow or gives a wrong result with no workaround.
   - `High` – wrong result for a main business rule; workaround exists.
   - `Medium` – wrong result in an edge case or wrong validation/message.
   - `Low` – cosmetic or text issue with no effect on the result.
   (Default scale until a template from the team replaces it.)
6. One defect per report. Check existing files in `qc/05-defects/` for duplicates first.
7. No real personal data or real API keys/secrets in steps, data, logs, or screenshots.
