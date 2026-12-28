// spec: specs/automationexercise-homepage.plan.md
// seed: None (the page object navigates directly to the home page)
import { expect, test } from '@playwright/test';
import { AutomationExerciseHomePage } from './pages/automationexercise-home.page';
import { CartPage } from './pages/cart.page';

test.describe('Home page controls', () => {
  test('add-featured-product-to-cart', async ({ page }) => {
    const homePage = new AutomationExerciseHomePage(page);
    const cartPage = new CartPage(page);

    // 1. Open the home page and add Blue Top to the cart.
    await homePage.goto();
    await homePage.addBlueTopToCart();
    await expect(homePage.addedToCartHeading).toBeVisible();
    await expect(homePage.addedToCartMessage).toBeVisible();

    // 2. Open View Cart and verify the selected product.
    await homePage.viewCartLink.click();
    await expect(page).toHaveURL('https://automationexercise.com/view_cart');
    await expect(cartPage.blueTopRow).toBeVisible();
    await expect(cartPage.blueTopQuantity).toBeVisible();
    await expect(cartPage.blueTopRow).toContainText('Rs. 500');
  });
});
