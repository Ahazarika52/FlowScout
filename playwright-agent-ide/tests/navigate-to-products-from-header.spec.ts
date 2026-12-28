// spec: specs/automationexercise-homepage.plan.md
// seed: None (the page object navigates directly to the home page)
import { expect, test } from '@playwright/test';
import { AutomationExerciseHomePage } from './pages/automationexercise-home.page';

test.describe('Home page and navigation', () => {
  test('navigate-to-products-from-header', async ({ page }) => {
    const homePage = new AutomationExerciseHomePage(page);

    // 1. Open the home page and select Products from the header.
    await homePage.goto();
    await homePage.openProducts();

    // 2. Verify the product listing page.
    await expect(page).toHaveURL('https://automationexercise.com/products');
    await expect(page.getByRole('heading', { name: 'All Products', exact: true })).toBeVisible();
  });
});
