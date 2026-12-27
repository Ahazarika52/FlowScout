---
name: pom-design
description: Convert observed Playwright CLI page locators into maintainable Page Object Model classes using robust built-in Playwright locators.
---

# Page Object Model design

Use this skill when a test task asks for POM, when the repository already uses page classes, or when multiple tests reuse the same page interactions. Preserve the project's language, module style, naming conventions, and existing POM structure.

## Discover locators with the CLI

1. Explore the target page with `playwright-cli snapshot` and inspect the relevant controls and outcomes.
2. For a target ref, run `playwright-cli generate-locator <ref>` to see the locator Playwright can derive. Prefer a semantic locator based on role and accessible name or a form label.
3. If the snapshot does not expose enough information, inspect only the target's relevant attributes with `eval` (for example, `id`, `name`, `type`, or `data-testid`). Do not guess selectors.
4. Use a stable project test ID when the UI has no meaningful accessible name and the app provides a deliberate test contract. Use a CSS locator only as a last resort, and explain why the page cannot be targeted semantically.
5. Recheck locator uniqueness and behavior in the actual page. A locator that happens to work today is not robust when it depends on a changing class, position, or generated ID.

## Locator preference

Choose the first suitable locator from this list:

1. `page.getByRole(role, { name, exact })` for buttons, links, headings, checkboxes, and other accessible controls.
2. `page.getByLabel(name, { exact })` for labeled form controls.
3. `page.getByPlaceholder(text, { exact })` when the placeholder is the only stable user-facing identifier.
4. `page.getByText(text, { exact })` for visible non-control text when it is unambiguous.
5. `page.getByTestId(id)` for an intentional test ID where semantic identification is unavailable.
6. `page.locator(selector)` for a stable, inspected selector only when the options above do not fit.

Avoid positional selectors, long CSS or XPath chains, and `nth()` unless repeated elements are intentionally ordered and the test asserts that order. Scope repeated controls to a meaningful parent locator, such as a named dialog or row.

## Page class shape

- Keep one class per meaningful page or component, with a `page` reference and locator properties initialized from that page.
- Use clear camelCase property names such as `emailInput`, `passwordInput`, and `loginButton`.
- Add a `goto()` method using a path resolved by the existing `baseURL` configuration when that is how the project is configured.
- Add focused action methods for reusable user operations (`login`, `search`, `submitForm`). Accept values as parameters; do not hard-code credentials or mutable test data in the page class.
- Add validation methods only for meaningful reusable page states. Use Playwright's `expect` web-first assertions and page methods should assert outcomes, not return booleans.
- Keep scenario-specific expectations and test data in the test. Avoid turning every locator into a wrapper method or making the page class responsible for test setup, global fixtures, or unrelated pages.
- Export in the repository's existing style. If there is no convention, match the requested/default module system consistently.

## Reference pattern

Follow this structure and naming style, adapting locator choices to what reconnaissance verified:

```js
import { expect } from '@playwright/test';

class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.errorMessage = page.getByRole('alert');
  }

  async goto() {
    await this.page.goto('/login'); // resolved against the configured baseURL
  }

  async validateLoginPage() {
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
    await expect(this.page).toHaveURL(/\/login(?:[?#].*)?$/);
  }

  async login(userEmail, password) {
    await this.emailInput.fill(userEmail);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async validateLoginError() {
    await expect(this.errorMessage).toHaveText('Your email or password is incorrect!');
  }
}

export default LoginPage;
```

This is a shape, not a license to invent labels or roles. If discovery shows stable `data-qa` hooks and no accessible label, use the inspected hooks (such as `page.locator('[data-qa="login-email"]')`) and note that semantic targeting is unavailable. Prefer an alert role for a real alert region; otherwise use a verified text or test ID locator.

Use a URL regular expression or construct the expected absolute URL when `toHaveURL` compares a full URL. Do not assume a relative string is resolved against `baseURL` by every assertion API/version.

## Test usage

Instantiate the page object in the test (or via an existing fixture), then assert the outcome relevant to that scenario:

```js
test('shows an error for invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('invalid@example.test', 'incorrect-password');
  await loginPage.validateLoginError();
});
```

Do not place real credentials in the test. Use an existing fixture, secret store, or deliberately invalid synthetic values.
