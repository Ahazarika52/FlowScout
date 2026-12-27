---
name: self-healing-tests
description: Repeatedly run failing Playwright tests, diagnose the cause, make evidence-based test repairs, and verify the repaired tests.
---

# Self-healing Playwright tests

Use this skill when the user asks the agent to make failing tests self-heal, repeatedly rerun tests, or fix test failures until they pass.

## Healing loop

1. Run the narrowest failing test with the repository's existing command and preserve the original output.
2. Classify the failure before editing: stale or ambiguous locator, incorrect expectation, timing/race, invalid test setup/data, app defect, environment/network issue, or unrelated infrastructure failure.
3. Gather evidence appropriate to the cause: current page snapshot and URL, trace, screenshot, console, failed request, app behavior, and nearby test/fixture code. Use `playwright-cli` when live page inspection helps.
4. Make the smallest correction that restores the test's intended behavior. Prefer fixing the test setup, locator, or wait condition when evidence shows the test is wrong. If the application itself is wrong and fixing application code is within the user's request, fix that root cause; otherwise report the product defect.
5. Rerun the same failing test. If it passes, rerun the directly affected test group to catch regressions.
6. If it still fails, repeat diagnosis from the new evidence instead of repeating the same edit. Continue while each iteration has a concrete, evidence-backed hypothesis.
7. Stop when the test passes or when the failure is blocked by a product issue, missing access/data, unavailable dependency, unstable external service, or other cause that cannot be safely repaired in scope. Report the blocker and evidence.

## Preserve test meaning

- Never make a test green by deleting the failing assertion, skipping the test, marking it as expected to fail, adding a broad timeout, adding a fixed sleep, or accepting any outcome without evidence that this matches the requirement.
- Do not weaken an assertion just because the app failed it. First verify the intended behavior in the plan, product code, and live UI. Update an expected result only when the requirement or observed supported behavior truly changed, and update the plan with the reason.
- Prefer robust built-in locators and accessible semantics. If a locator is stale, inspect the live page and replace it with a verified `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, or intentional test ID locator where suitable.
- Fix timing with Playwright's auto-waiting assertions or a wait tied to the actual event/response. Do not mask races with arbitrary delays.
- Keep test data deterministic and isolated. Do not introduce real credentials, production data, or irreversible side effects while healing a test.
- Do not conceal instability by retrying indefinitely or changing global retry settings. Retries can help gather evidence, but a flaky test remains a failure to diagnose.

## Verification and report

Every edit must be followed by a rerun. Report the initial failure, root cause, files changed, final command and result, and any remaining risk. If the test cannot be made to pass without changing product behavior or requirements outside the request, state that clearly rather than claiming success.
