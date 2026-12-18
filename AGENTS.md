# AGENTS.md

This repository uses an AI-assisted QC process. All AI agents (GitHub Copilot, Claude Code, Cursor, etc.) must follow:

- Global rules: `.github/copilot-instructions.md`
- Phase rules: `.github/instructions/*.instructions.md`
- Business rules (only source of expected behaviour): `qc/business-rules/`
- Templates: `qc/templates/`
