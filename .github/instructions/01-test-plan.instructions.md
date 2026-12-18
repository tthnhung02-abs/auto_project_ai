---
applyTo: "qc/01-test-plan/**"
description: "Rules for writing the test plan"
---
# Phase 1 – Test Plan

## Input
- Business rules in `qc/business-rules/`.
- Template `qc/templates/test-plan.template.md` (if present, follow it exactly).

## Output
- File: `qc/01-test-plan/test-plan-<feature>.md`.

## Rules
1. Default sections (when no template is given): Objective, Scope (In scope / Out of scope), Business rules covered, Test levels & types, Test approach, Entry criteria, Exit criteria, Test environment, Test data (synthetic only), Risks & mitigations, Deliverables, Assumptions.
2. "Business rules covered" lists every rule ID from `qc/business-rules/` that is in scope. A rule that is out of scope must be listed under Out of scope with a reason.
3. Do not state schedules, people, tools, or environments that the user or the repository has not provided. Write `Not provided` instead.
4. Test environment and tools may be taken from the repository (config files, CI workflows) or from the user. Otherwise write `Not provided`.
7. Scope must state the boundary: what the gateway itself is responsible for vs. what belongs to LiteLLM or the upstream model providers. Behaviour owned by LiteLLM/providers is out of scope unless a business rule says the gateway must handle it.
5. Exit criteria must be measurable (e.g. "100% of in-scope rules have at least one executed test case").
6. Keep the plan short: bullet points, no long prose.
