---
name: release-notes
description: Use when the user asks for release notes, a changelog entry or "what changed" for the current branch.
---
Recent commits:
!`git log --oneline -20`

Goal: a short changelog for bike rental staff, grouped into Fixes and Features, one line per change, in the language the user writes in.

## Gotchas
- Skip merge commits and commits that only touch tests.
- Never invent issue numbers; reference ISSUES.md numbers only if the commit names them.
- Prices in examples use CHF with two decimals.
