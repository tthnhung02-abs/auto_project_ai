---
applyTo: "qc/02-test-design/**"
description: "Rules for test design (test conditions and techniques)"
---
# Phase 2 – Test Design

## Input
- Approved test plan in `qc/01-test-plan/`.
- Business rules in `qc/business-rules/`.
- Template `qc/templates/test-design.template.md` (if present, follow it exactly).

## Output
- File: `qc/02-test-design/test-design-<feature>.md`.

## Rules
1. For each in-scope rule, derive test conditions. Table columns: `Condition ID | Rule covered | Condition | Technique | Data / partitions`.
2. Condition ID format: `TCD-<rule number>-<nn>` (e.g. `TCD-01-02`).
3. Choose techniques per rule and name them:
   - Equivalence partitioning – every input with valid/invalid classes.
   - Boundary value analysis – every numeric or date limit (min-1, min, max, max+1).
   - Decision table – rules that combine two or more conditions.
   - State transition – flows with states (e.g. before/after calculation, reset).
   - Error guessing – invalid formats, empty input, reversed dates.
4. Every in-scope rule has at least one positive and one negative condition, unless the rule has no invalid input (state why).
5. Partitions and boundaries come only from the business rules. If a limit is not defined, write it under `Assumptions` or `Open questions`; do not invent a value.
6. End with a coverage summary: `Rule ID | Number of conditions | Techniques used`.
