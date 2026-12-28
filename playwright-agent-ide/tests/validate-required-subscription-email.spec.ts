// spec: specs/automationexercise-homepage.plan.md
// seed: None (the page object navigates directly to the home page)
import { expect, test } from '@playwright/test';
import { AutomationExerciseHomePage } from './pages/automationexercise-home.page';

test.describe('Home page controls', () => {
  test('validate-required-subscription-email', async ({ page }) => {
    const homePage = new AutomationExerciseHomePage(page);

    // 1. Open the home page with an empty subscription email field.
    await homePage.goto();
    await expect(homePage.subscriptionEmail).toBeEmpty();

    // 2. Attempt to submit the empty subscription form.
    await homePage.submitEmptySubscription();

    // 3. Verify the browser blocks the submission.
    await expect(page).toHaveURL('https://automationexercise.com/');
    await expect(homePage.subscriptionEmail).toBeInvalid();
  });
});
