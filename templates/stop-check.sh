#!/usr/bin/env bash
# Stop hook: runs the tests when Claude wants to finish.
# Exit 0 = checks passed, Claude may stop.
# Exit 2 = checks failed, Claude reads stderr and keeps working.
# Any other exit code means "the hook itself is broken" and lets Claude stop,
# so every failure is converted to exit 2 below.
# Save as .claude/hooks/stop-check.sh and make it executable (chmod +x).

input=$(cat)
# Avoid endless loops: if Claude is already continuing because of this hook, give up after this round.
if printf '%s' "$input" | grep -q '"stop_hook_active": *true'; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 2
if ! output=$(npm test 2>&1); then
  printf 'Tests are failing. Fix them before you finish:\n%s\n' "$output" | tail -n 40 >&2
  exit 2
fi
exit 0
