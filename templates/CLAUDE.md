# Veloverleih

Only what Claude cannot see in the code. Keep it short; delete lines that no longer help.

## Commands
- Test: `npm test` (Node built-in test runner, no dependencies to install)
- Try a price: `node src/cli.js <minutes> <city|ebike|cargo> [--member] [--helmet]`

## Rules
- Round cash prices to 0.05 CHF only at the very end, because intermediate rounding makes the member discount drift by 5 Rappen.
- Apply the member discount before adding the helmet, because the helmet is a deposit-like fee that members pay in full.
- Do not edit files in `test/acceptance/`, because they describe what "done" means and are reviewed by a person.
