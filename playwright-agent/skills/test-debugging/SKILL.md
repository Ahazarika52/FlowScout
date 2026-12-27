---
name: test-debugging
description: Diagnose Playwright test failures with targeted evidence and repair tests or document product defects.
---

# Playwright test debugging

## Triage

1. Reproduce the smallest failing test with the project's existing command.
2. Classify the failure: locator mismatch, timing/state, setup or test data, environment/network, browser-specific behavior, or product defect.
3. Inspect the assertion, locator, current snapshot, URL, console, and relevant requests. Use the trace or screenshot if the project already produced one.
4. Reproduce in `playwright-cli` when live page inspection will distinguish causes. Use the same target and setup as the test; avoid accidentally testing a different environment or unauthenticated state.
5. Fix the root cause. Update the plan if observed product behavior differs from its expected outcome.
6. Rerun the failing test, then the smallest affected group. Confirm the failure is resolved and check for collateral failures.

## Diagnostic tools

- Prefer `playwright-cli snapshot` and `find` to confirm accessible structure.
- Use `playwright-cli console` and `requests` to check client errors and failed dependencies.
- Use Playwright traces for action timelines, DOM snapshots, and network details. Keep traces out of version control if they may contain private data.
- If a test is timing-sensitive, wait for the actual condition with a web-first assertion or explicit event/response wait. Do not add arbitrary timeouts.

## Report

State the cause, the change, and the commands and results. If the application appears defective, report reproducible steps and observed evidence separately from the test code. Flag environmental or access limits instead of converting them to passing tests.

See [`../playwright-cli/references/playwright-tests.md`](../playwright-cli/references/playwright-tests.md) and [`../playwright-cli/references/tracing.md`](../playwright-cli/references/tracing.md) for CLI-specific debugging.

When the user explicitly requests iterative automated repair, follow [`../self-healing-tests/SKILL.md`](../self-healing-tests/SKILL.md) and preserve the test's intended assertions.
