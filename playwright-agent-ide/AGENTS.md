# FlowScout agent instructions

## Playwright website testing agent

Use the local Playwright testing workflow in [`playwright-agent/AGENT.md`](playwright-agent/AGENT.md) whenever the task is to inspect a website, plan browser or API tests, write Playwright tests, or debug them. It uses `playwright-cli` for live browser discovery and the project's existing Playwright Test setup for executable tests.

Read the relevant skill under `playwright-agent/skills/` before doing that part of the work. For Page Object Model requests or page abstraction work, use `pom-design`. When asked to repair failing tests, use `self-healing-tests`. The official CLI reference skill is vendored in the same directory so the workflow remains available without a global agent-skill install.

### Mandatory preflight before writing tests

Before creating or editing any Playwright test, fixture, or Page Object file, first read the full contents of all of these instruction files:

1. `playwright-agent/AGENT.md`
2. `playwright-agent/skills/site-recon/SKILL.md`
3. `playwright-agent/skills/test-planning/SKILL.md`
4. `playwright-agent/skills/test-authoring/SKILL.md`
5. `playwright-agent/skills/api-testing/SKILL.md`
6. `playwright-agent/skills/pom-design/SKILL.md`
7. `playwright-agent/skills/self-healing-tests/SKILL.md`
8. `playwright-agent/skills/test-debugging/SKILL.md`
9. `playwright-agent/skills/playwright-cli/SKILL.md`
10. `playwright-agent/skills/playwright-cli/references/test-generation.md`
11. `playwright-agent/skills/playwright-cli/references/playwright-tests.md`

Do not begin test or Page Object edits until this read is complete. Then inspect the repository's test conventions and write a short preflight checklist in the work update, naming the required skills and conventions that apply. Keep that checklist accurate: do not claim a file was read if it was not. Follow the reviewed instructions throughout the task. If instructions conflict, follow this root `AGENTS.md`, then the agent workflow, then the task-specific skill, and preserve existing repository conventions unless the user directs otherwise.

## General project rules

- Inspect the repository's existing scripts, test conventions, and configuration before editing.
- Keep browser exploration and generated artifacts out of source control unless they are intentional deliverables.
- Do not submit forms, make purchases, send messages, or alter real user data on a website unless the user explicitly requested that action. Prefer read-only exploration and safe test accounts or fixtures.
- Never put credentials, cookies, storage state, or other secrets in test source, plans, logs, or committed files. Use the project's established secret mechanism.
- Report which commands were run and whether they passed. Do not claim tests passed unless they were run.
