// spec: specs/automationexercise-homepage.plan.md
// seed: None (the page object navigates directly to the home page)
import { expect, test } from '@playwright/test';
import { AutomationExerciseHomePage } from './pages/automationexercise-home.page';
import { ProductDetailsPage } from './pages/product-details.page';

test.describe('Home page and navigation', () => {
  test('open-blue-top-from-featured-items', async ({ page }) => {
    const homePage = new AutomationExerciseHomePage(page);
    const productPage = new ProductDetailsPage(page);

    // 1. Open the home page and activate View Product for Blue Top.
    await homePage.goto();
    await homePage.openBlueTop();

    // 2. Verify the product details page.
    await expect(page).toHaveURL('https://automationexercise.com/product_details/1');
    await expect(productPage.productHeading).toBeVisible();
  });
});
