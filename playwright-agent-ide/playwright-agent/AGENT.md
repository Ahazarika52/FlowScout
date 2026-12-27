
# FlowScout agent instructions

## Playwright website testing agent

Use the local Playwright website testing workflow in [`playwright-agent/AGENT.md`](playwright-agent/AGENT.md) whenever the task is to inspect a website, plan browser tests, write Playwright tests, or debug them. It uses the `playwright-cli` command for live browser discovery and the project's existing Playwright Test setup for executable tests.

Read the relevant skill under `playwright-agent/skills/` before doing that part of the work. For Page Object Model requests or page abstraction work, use `pom-design`. When asked to repair failing tests, use `self-healing-tests`. The official CLI reference skill is vendored in the same directory so the workflow remains available without a global agent-skill install.

### Mandatory preflight before writing tests

Before creating or editing any Playwright test, fixture, or Page Object file, first read the full contents of all of these instruction files:

1. `playwright-agent/AGENT.md`
2. `playwright-agent/skills/site-recon/SKILL.md`
3. `playwright-agent/skills/test-planning/SKILL.md`
4. `playwright-agent/skills/test-authoring/SKILL.md`
5. `playwright-agent/skills/pom-design/SKILL.md`
6. `playwright-agent/skills/self-healing-tests/SKILL.md`
7. `playwright-agent/skills/test-debugging/SKILL.md`
8. `playwright-agent/skills/playwright-cli/SKILL.md`
9. `playwright-agent/skills/playwright-cli/references/test-generation.md`
10. `playwright-agent/skills/playwright-cli/references/playwright-tests.md`

Do not begin test or Page Object edits until this read is complete. Then inspect the repository's test conventions and write a short preflight checklist in the work update, naming the required skills and conventions that apply. Keep that checklist accurate: do not claim a file was read if it was not. Follow the reviewed instructions throughout the task. If instructions conflict, follow this root `AGENTS.md`, then the agent workflow, then the task-specific skill, and preserve existing repository conventions unless the user directs otherwise.

### Required test-authoring workflow

For every new Playwright scenario, follow this order:

1. Inspect the current test files, fixtures, config, scripts, and nearby page abstractions. Record the language, import style, test directory, and available run command.
2. Write or update a concise plan in `specs/<feature>.plan.md` before authoring scenario code. Use the test-generation reference's scenario format and make the expected outcomes user-visible and observable.
3. Reuse or create a seed test that navigates to the target. Explore from that seed with `npx playwright test <seed> --debug=cli`, attach with `playwright-cli`, and capture the generated actions and observed outcomes. Do not substitute a direct CLI-only visit for this seed-backed exploration.
4. Before authoring, inspect whether the same page interactions already appear in tests or abstractions. Use the existing Page Object when one exists. Create or extend a Page Object before authoring scenario tests when the user requests one or when two or more scenarios reuse the same page interactions. Verify its locators in the live CLI session. Keep reusable page locators and actions in the Page Object; keep scenario-specific data, assertions, and console output in the test.
5. Implement one planned scenario per test file, using the project's language and conventions. Include the `// spec:` and `// seed:` headers and numbered step comments required by the test-generation reference. Prefer verified semantic locators, web-first assertions, and waits tied to the actual URL or UI state. Do not use guessed selectors, fixed sleeps, `networkidle`, or broad timeouts to hide races.
6. Run the narrowest relevant test after authoring and after every test or Page Object fix. If it fails, use `test-debugging`; when the user asks for iterative repair, follow the `self-healing-tests` loop and preserve the test's intended assertions. Rerun the directly affected test group after a fix. If a higher-priority instruction prevents execution, say the test is unverified and explain the constraint.
7. Report changed files, the exact commands and outcomes, and remaining live-site or access limitations. Never claim a test passed unless it ran and passed.

## General project rules

- Inspect the repository's existing scripts, test conventions, and configuration before editing.
- Keep browser exploration and generated artifacts out of source control unless they are intentional deliverables.
- Do not submit forms, make purchases, send messages, or alter real user data on a website unless the user explicitly requested that action. Prefer read-only exploration and safe test accounts or fixtures.
- Never put credentials, cookies, storage state, or other secrets in test source, plans, logs, or committed files. Use the project's established secret mechanism.
- Report which commands were run and whether they passed. Do not claim tests passed unless they were run.
