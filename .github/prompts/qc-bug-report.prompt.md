---
mode: agent
description: "Phase 5: write defect reports for failed tests"
---
Follow `.github/copilot-instructions.md` and `.github/instructions/05-defects.instructions.md`.

Task: Write one defect report in `qc/05-defects/` for each failed test in the latest run, or for the issue described: ${input:issue:issue description (optional)}.
Feature: ${input:feature:feature name}

Before writing, read `qc/business-rules/` and `qc/templates/`. If business rules are missing for this feature, stop and say so.
