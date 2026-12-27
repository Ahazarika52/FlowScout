---
name: test-authoring
description: Implement reliable Playwright Test coverage from observed website behavior and a focused plan.
---

# Playwright test authoring

## Before editing

- Read the test plan and relevant app code, fixtures, config, and neighboring tests.
- Use existing package scripts and dependency versions. Do not bootstrap a new project when Playwright is already configured.
- If the project has no runner, report the gap and propose the minimum setup in the plan; install or scaffold dependencies only when the user has asked for implementation and the project context supports it.

## Authoring rules

- Use Playwright Test with the repository's established language and imports.
- If the repository uses Page Objects, follow [`pom-design`](../pom-design/SKILL.md); do not introduce a competing abstraction style for just one test.
- Prefer locators based on role and accessible name, labels, or stable test IDs. Use CSS only when semantic selectors are unavailable and the selector is stable.
- Assert user-visible outcomes with web-first assertions such as `toBeVisible`, `toHaveText`, `toHaveURL`, `toHaveValue`, and `toBeChecked`.
- Use auto-waiting assertions. Do not add fixed sleeps to hide race conditions.
- Make tests independent. Create data with fixtures or APIs when supported, use unique data when parallel workers can collide, and clean up where safe.
- Keep each test centered on one behavior. Add meaningful test titles, and avoid assertions on incidental styling, internal state, or generated IDs.
- Use request mocking only when the scenario is about UI behavior under controlled responses or a real backend is unavailable. Keep contract or integration coverage separate when useful.
- Avoid broad snapshots and excessive abstraction. Extract helpers only when reuse improves clarity.
- Never put credentials in source. Use the repo's secret mechanism and storage-state conventions; keep auth state ignored.

## CLI to test file

Explore with `playwright-cli`, then capture generated TypeScript actions as a locator hint. Check every locator and state against the actual plan. Add assertions by inspecting outcomes with snapshots, `find`, or targeted `eval`; generated actions do not prove expected behavior.

## Verification

Run the narrowest relevant test command using the existing script. If it fails, follow [`test-debugging`](../test-debugging/SKILL.md). Report the exact command and result. Do not claim coverage that the tests do not assert.
