---
name: test-planning
description: Turn browser reconnaissance and project context into a prioritized, executable Playwright test plan.
---

# Playwright test planning

Produce a plan that guides test implementation without duplicating the test suite.

## Inspect first

- Read existing Playwright config, fixtures, test files, package scripts, and CI conventions.
- Use the reconnaissance skill and `playwright-cli` to verify the target surface when the site is reachable.
- Note the browser, base URL, authentication, test data, and cleanup strategy already used by the project.

## Plan format

Save a requested or useful plan as `specs/<feature>.plan.md` (or the repo's existing planning location). Include:

- Feature and routes in scope.
- Preconditions and stable test data.
- Prioritized scenarios, each with a user goal, action, and observable expected result.
- Negative paths and boundary cases that matter for the feature.
- Setup/cleanup and environment requirements.
- Observed behavior versus assumptions, plus inaccessible or deferred coverage.

Keep each scenario independently understandable and avoid listing every possible input permutation. Prioritize critical journeys, validation, empty/error states, and behavior with high user or business impact.

## Scenario quality

- State an outcome that can be asserted from the user's perspective: URL, visible status, accessible control state, or persisted result.
- Include the setup that makes a scenario deterministic, but do not bake shared navigation into every scenario if a fixture already handles it.
- Separate unrelated outcomes into separate tests. Combine steps only when they make up one coherent user journey.
- Use concrete labels and expected outcomes observed in the app. Mark assumptions explicitly instead of silently turning guesses into requirements.
- Identify state-changing flows and require disposable data or a test environment.

## CLI-assisted generation

The official CLI reference includes a plan → generate → heal workflow in [`../playwright-cli/references/test-generation.md`](../playwright-cli/references/test-generation.md). Reuse action code it produces as a starting point, then add assertions and fit it to existing fixtures. A browser action recording is not a complete test plan.
