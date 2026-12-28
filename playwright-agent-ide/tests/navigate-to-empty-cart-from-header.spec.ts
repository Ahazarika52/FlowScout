// spec: specs/automationexercise-homepage.plan.md
// seed: None (the page object navigates directly to the home page)
import { expect, test } from '@playwright/test';
import { AutomationExerciseHomePage } from './pages/automationexercise-home.page';
import { CartPage } from './pages/cart.page';

test.describe('Home page and navigation', () => {
  test('navigate-to-empty-cart-from-header', async ({ page }) => {
    const homePage = new AutomationExerciseHomePage(page);
    const cartPage = new CartPage(page);

    // 1. Open the home page in a fresh browser context and select Cart.
    await homePage.goto();
    await homePage.openCart();

    // 2. Verify the empty cart state.
    await expect(page).toHaveURL('https://automationexercise.com/view_cart');
    await expect(cartPage.emptyCartMessage).toBeVisible();
  });
});
