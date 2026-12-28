// spec: specs/automationexercise-homepage.plan.md
// seed: None (the page object navigates directly to the home page)
import { expect, test } from '@playwright/test';
import { AutomationExerciseHomePage } from './pages/automationexercise-home.page';

test.describe('Home page and navigation', () => {
  test('homepage-renders-main-sections', async ({ page }) => {
    const homePage = new AutomationExerciseHomePage(page);

    // 1. Open the public home page.
    await homePage.goto();
    await expect(page).toHaveTitle('Automation Exercise');
    await expect(homePage.heroHeading).toBeVisible();
    await expect(homePage.heroDescriptionHeading).toBeVisible();

    // 2. Inspect the main home page sections and featured products.
    await expect(homePage.categoryHeading).toBeVisible();
    await expect(homePage.brandsHeading).toBeVisible();
    await expect(homePage.featuredItemsHeading).toBeVisible();
    await expect(homePage.recommendedItemsHeading).toBeVisible();
    await expect(homePage.subscriptionHeading).toBeVisible();
    await expect(homePage.featuredProductCards.first()).toBeVisible();
    await expect(homePage.blueTopCard).toHaveCount(1);
    await expect(homePage.blueTopViewProductLink).toBeVisible();
  });
});
