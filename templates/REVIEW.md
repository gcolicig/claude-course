# Review guidance

What to check, in this order:
1. Correctness of prices: discount before helmet, rounding to 0.05 CHF only at the end, daily cap per started day.
2. Tests: every behaviour change comes with a test; files in `test/acceptance/` were not changed.
3. Error handling for invalid input (unknown bike type, non-positive minutes).

Severity:
- Bug: wrong price, crash, or a changed acceptance test. Always report.
- Risk: missing test for new behaviour. Report.
- Nit: style and naming. Report five at most.

Skip: formatting (handled by tooling) and the wording of comments.
